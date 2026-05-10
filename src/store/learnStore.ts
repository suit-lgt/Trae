import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Vocabulary, VocabularyHistory, ReviewItem, Article } from '../types';
import { mockArticles } from '../data/mockData';

interface LearnStore {
  learnedVocabulary: VocabularyHistory[];
  currentArticleId: string | null;
  learningPhase: 'vocabulary' | 'article';
  
  markVocabularyAsLearned: (vocabulary: Vocabulary, articleId: string) => void;
  setCurrentArticle: (articleId: string | null) => void;
  setLearningPhase: (phase: 'vocabulary' | 'article') => void;
  getReviewItems: () => ReviewItem[];
  getTodayReviewCount: () => number;
  submitReviewFeedback: (vocabularyId: string, feedback: 'mastered' | 'fuzzy' | 'forgot') => void;
  getLearnedVocabularyByArticle: (articleId: string) => VocabularyHistory[];
  isVocabularyLearned: (vocabularyId: string) => boolean;
  getTotalLearned: () => number;
  getCurrentStreak: () => number;
}

const REVIEW_INTERVALS = {
  new: 1,
  fuzzy: 1,
  forgot: 0,
  mastered: [1, 3, 7, 15, 30],
};

export const useLearnStore = create<LearnStore>()(
  persist(
    (set, get) => ({
      learnedVocabulary: [],
      currentArticleId: null,
      learningPhase: 'vocabulary',

      markVocabularyAsLearned: (vocabulary: Vocabulary, articleId: string) => {
        const existing = get().learnedVocabulary.find(
          v => v.vocabularyId === vocabulary.id && v.articleId === articleId
        );
        
        if (existing) return;

        const now = new Date();
        const nextReview = new Date(now);
        nextReview.setDate(nextReview.getDate() + REVIEW_INTERVALS.new);

        set(state => ({
          learnedVocabulary: [
            ...state.learnedVocabulary,
            {
              vocabularyId: vocabulary.id,
              vocabulary,
              articleId,
              learnedAt: now,
              nextReviewAt: nextReview,
              reviewCount: 0,
              mastery: 'new' as const,
            },
          ],
        }));
      },

      setCurrentArticle: (articleId: string | null) => {
        set({ currentArticleId: articleId, learningPhase: 'vocabulary' });
      },

      setLearningPhase: (phase: 'vocabulary' | 'article') => {
        set({ learningPhase: phase });
      },

      getReviewItems: (): ReviewItem[] => {
        const now = new Date();
        return get().learnedVocabulary
          .filter(v => new Date(v.nextReviewAt) <= now)
          .map(v => ({
            ...v,
            vocabulary: mockArticles
              .flatMap(a => a.vocabulary)
              .find(vo => vo.id === v.vocabularyId) || v.vocabulary,
          }));
      },

      getTodayReviewCount: (): number => {
        return get().getReviewItems().length;
      },

      submitReviewFeedback: (vocabularyId: string, feedback: 'mastered' | 'fuzzy' | 'forgot') => {
        const item = get().learnedVocabulary.find(v => v.vocabularyId === vocabularyId);
        if (!item) return;

        const now = new Date();
        let nextReview: Date;
        let newMastery: VocabularyHistory['mastery'];
        let newReviewCount = item.reviewCount + 1;

        switch (feedback) {
          case 'mastered':
            const intervalIndex = Math.min(item.reviewCount, REVIEW_INTERVALS.mastered.length - 1);
            nextReview = new Date(now);
            nextReview.setDate(nextReview.getDate() + REVIEW_INTERVALS.mastered[intervalIndex]);
            newMastery = newReviewCount >= 5 ? 'mastered' : 'reviewing';
            break;
          case 'fuzzy':
            nextReview = new Date(now);
            nextReview.setDate(nextReview.getDate() + REVIEW_INTERVALS.fuzzy);
            newMastery = 'learning';
            break;
          case 'forgot':
            nextReview = new Date(now);
            nextReview.setDate(nextReview.getDate() + REVIEW_INTERVALS.forgot);
            newMastery = 'new';
            break;
        }

        set(state => ({
          learnedVocabulary: state.learnedVocabulary.map(v =>
            v.vocabularyId === vocabularyId
              ? { ...v, nextReviewAt: nextReview!, mastery: newMastery!, reviewCount: newReviewCount }
              : v
          ),
        }));
      },

      getLearnedVocabularyByArticle: (articleId: string): VocabularyHistory[] => {
        return get().learnedVocabulary.filter(v => v.articleId === articleId);
      },

      isVocabularyLearned: (vocabularyId: string): boolean => {
        return get().learnedVocabulary.some(v => v.vocabularyId === vocabularyId);
      },

      getTotalLearned: (): number => {
        return get().learnedVocabulary.length;
      },

      getCurrentStreak: (): number => {
        const learned = get().learnedVocabulary;
        if (learned.length === 0) return 0;
        
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        let streak = 0;
        let checkDate = new Date(today);
        
        while (true) {
          const dayStart = new Date(checkDate);
          const dayEnd = new Date(checkDate);
          dayEnd.setDate(dayEnd.getDate() + 1);
          
          const hasLearned = learned.some(v => {
            const learnedDate = new Date(v.learnedAt);
            return learnedDate >= dayStart && learnedDate < dayEnd;
          });
          
          if (hasLearned) {
            streak++;
            checkDate.setDate(checkDate.getDate() - 1);
          } else if (streak === 0) {
            checkDate.setDate(checkDate.getDate() - 1);
            const yesterdayStart = new Date(checkDate);
            const yesterdayEnd = new Date(checkDate);
            yesterdayEnd.setDate(yesterdayEnd.getDate() + 1);
            
            const hasLearnedYesterday = learned.some(v => {
              const learnedDate = new Date(v.learnedAt);
              return learnedDate >= yesterdayStart && learnedDate < yesterdayEnd;
            });
            
            if (hasLearnedYesterday) {
              streak++;
              checkDate.setDate(checkDate.getDate() - 1);
            } else {
              break;
            }
          } else {
            break;
          }
        }
        
        return streak;
      },
    }),
    {
      name: 'cet4-learn-storage',
      partialize: (state) => ({
        learnedVocabulary: state.learnedVocabulary,
      }),
    }
  )
);
