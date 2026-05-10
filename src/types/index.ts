export interface Vocabulary {
  id: string;
  word: string;
  phonetic: string;
  pos: 'n.' | 'v.' | 'adj.' | 'adv.' | 'conj.' | 'prep.' | 'pron.' | 'aux.' | 'phrase';
  definition: string;
  example: {
    sentence: string;
    source: string;
  };
  frequency: number;
  videoUrl?: string;
}

export interface Article {
  id: string;
  year: number;
  month: '6' | '12';
  type: '仔细阅读' | '选词填空' | '段落匹配';
  title: string;
  content: string;
  translation: string;
  vocabulary: Vocabulary[];
  questions: Question[];
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface Question {
  id: string;
  question: string;
  options?: string[];
  answer: string;
  explanation: string;
}

export interface UserProgress {
  learnedVocabulary: Set<string>;
  vocabularyHistory: VocabularyHistory[];
  currentStreak: number;
  totalLearned: number;
}

export interface VocabularyHistory {
  vocabularyId: string;
  vocabulary?: Vocabulary;
  articleId?: string;
  learnedAt: Date;
  nextReviewAt: Date;
  reviewCount: number;
  mastery: 'new' | 'learning' | 'reviewing' | 'mastered';
}

export interface ReviewItem extends VocabularyHistory {
  vocabulary: Vocabulary;
}
