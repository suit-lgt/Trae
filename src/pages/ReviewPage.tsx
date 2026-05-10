import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Check, X, RefreshCw, Brain, Clock, Trophy } from 'lucide-react';
import { useLearnStore } from '../store/learnStore';

type ReviewFeedback = 'mastered' | 'fuzzy' | 'forgot';

export const ReviewPage: React.FC = () => {
  const navigate = useNavigate();
  const { getReviewItems, submitReviewFeedback, learnedVocabulary } = useLearnStore();
  
  const reviewItems = useMemo(() => getReviewItems(), [learnedVocabulary]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [completedCount, setCompletedCount] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);

  if (reviewItems.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50">
        <header className="bg-white border-b border-slate-200">
          <div className="max-w-2xl mx-auto px-6 py-4">
            <button 
              onClick={() => navigate('/')}
              className="flex items-center gap-2 text-slate-600 hover:text-slate-800"
            >
              <ArrowLeft className="w-5 h-5" />
              返回首页
            </button>
          </div>
        </header>

        <main className="max-w-2xl mx-auto px-6 py-16 text-center">
          <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Trophy className="w-12 h-12 text-emerald-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">太棒了！</h2>
          <p className="text-slate-500 mb-8">今日复习任务已全部完成</p>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-3 bg-primary-500 text-white rounded-xl font-medium hover:bg-primary-600 transition-colors"
          >
            开始学习新内容
          </button>
        </main>
      </div>
    );
  }

  const currentItem = reviewItems[currentIndex];

  const handleShowAnswer = () => {
    setIsFlipping(true);
    setTimeout(() => {
      setShowAnswer(true);
      setIsFlipping(false);
    }, 150);
  };

  const handleFeedback = (feedback: ReviewFeedback) => {
    submitReviewFeedback(currentItem.vocabularyId, feedback);
    setCompletedCount(prev => prev + 1);
    
    if (currentIndex < reviewItems.length - 1) {
      setShowAnswer(false);
      setCurrentIndex(prev => prev + 1);
    } else {
      setCurrentIndex(reviewItems.length);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-2xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button 
              onClick={() => navigate('/')}
              className="flex items-center gap-2 text-slate-600 hover:text-slate-800"
            >
              <ArrowLeft className="w-5 h-5" />
              返回首页
            </button>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-slate-600">
                <Brain className="w-5 h-5" />
                <span className="font-medium">
                  {completedCount}/{reviewItems.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Progress */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-2xl mx-auto px-6 py-4">
          <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-primary-500 to-primary-400 rounded-full transition-all duration-300"
              style={{ width: `${(completedCount / reviewItems.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-2xl mx-auto px-6 py-12">
        {currentIndex < reviewItems.length ? (
          <>
            {/* Question Card */}
            <div 
              className={`bg-white rounded-2xl border border-slate-200 p-8 mb-8 transition-all duration-300 ${
                isFlipping ? 'scale-95 opacity-50' : 'scale-100 opacity-100'
              }`}
            >
              <div className="text-center">
                <div className="w-16 h-16 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl font-bold text-primary-600">
                    {currentIndex + 1}
                  </span>
                </div>

                <h2 className="text-4xl font-bold text-slate-800 mb-4">
                  {currentItem.vocabulary.word}
                </h2>
                
                <p className="text-slate-400 font-mono text-lg mb-8">
                  {currentItem.vocabulary.phonetic}
                </p>

                {showAnswer ? (
                  <div className="animate-fade-in">
                    <span className="inline-block px-3 py-1 bg-slate-100 text-slate-600 text-sm rounded-full mb-4">
                      {currentItem.vocabulary.pos}
                    </span>
                    <p className="text-xl text-slate-700 leading-relaxed mb-6">
                      {currentItem.vocabulary.definition}
                    </p>
                    
                    {currentItem.vocabulary.example && (
                      <div className="p-4 bg-slate-50 rounded-xl text-left">
                        <p className="text-slate-600 mb-2">
                          {currentItem.vocabulary.example.sentence}
                        </p>
                        <p className="text-xs text-slate-400">
                          — {currentItem.vocabulary.example.source}
                        </p>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="py-8">
                    <p className="text-slate-500 mb-6">你能想起这个词的意思吗？</p>
                    <button
                      onClick={handleShowAnswer}
                      className="px-8 py-3 bg-primary-500 text-white rounded-xl font-medium hover:bg-primary-600 transition-colors"
                    >
                      显示答案
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Feedback Buttons */}
            {showAnswer && (
              <div className="grid grid-cols-3 gap-4 animate-slide-up">
                <button
                  onClick={() => handleFeedback('forgot')}
                  className="p-4 bg-red-50 border-2 border-red-200 rounded-xl hover:bg-red-100 hover:border-red-300 transition-all group"
                >
                  <X className="w-8 h-8 text-red-500 mx-auto mb-2 group-hover:scale-110 transition-transform" />
                  <p className="font-medium text-red-700">不认识</p>
                  <p className="text-xs text-red-500 mt-1">需要重新学习</p>
                </button>

                <button
                  onClick={() => handleFeedback('fuzzy')}
                  className="p-4 bg-amber-50 border-2 border-amber-200 rounded-xl hover:bg-amber-100 hover:border-amber-300 transition-all group"
                >
                  <RefreshCw className="w-8 h-8 text-amber-500 mx-auto mb-2 group-hover:scale-110 transition-transform" />
                  <p className="font-medium text-amber-700">模糊</p>
                  <p className="text-xs text-amber-500 mt-1">明天再复习</p>
                </button>

                <button
                  onClick={() => handleFeedback('mastered')}
                  className="p-4 bg-emerald-50 border-2 border-emerald-200 rounded-xl hover:bg-emerald-100 hover:border-emerald-300 transition-all group"
                >
                  <Check className="w-8 h-8 text-emerald-500 mx-auto mb-2 group-hover:scale-110 transition-transform" />
                  <p className="font-medium text-emerald-700">掌握</p>
                  <p className="text-xs text-emerald-500 mt-1">记得很清楚</p>
                </button>
              </div>
            )}

            {/* Memory Status */}
            <div className="mt-8 text-center text-sm text-slate-500">
              <div className="flex items-center justify-center gap-2">
                <Clock className="w-4 h-4" />
                <span>
                  已学习 {currentItem.reviewCount} 次 · 
                  掌握程度：{
                    currentItem.mastery === 'new' ? '新词' :
                    currentItem.mastery === 'learning' ? '学习中' :
                    currentItem.mastery === 'reviewing' ? '复习中' : '已掌握'
                  }
                </span>
              </div>
            </div>
          </>
        ) : (
          /* Completion Screen */
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gradient-to-br from-emerald-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-emerald-500/30">
              <Trophy className="w-12 h-12 text-white" />
            </div>
            
            <h2 className="text-3xl font-bold text-slate-800 mb-4">复习完成！</h2>
            <p className="text-slate-500 mb-8">
              你已完成今日的 {reviewItems.length} 个词汇复习
            </p>

            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="bg-white rounded-xl p-4 border border-slate-200">
                <p className="text-2xl font-bold text-emerald-600 mb-1">
                  {reviewItems.filter(item => item.mastery === 'mastered').length}
                </p>
                <p className="text-xs text-slate-500">掌握</p>
              </div>
              <div className="bg-white rounded-xl p-4 border border-slate-200">
                <p className="text-2xl font-bold text-amber-600 mb-1">
                  {reviewItems.filter(item => item.mastery === 'reviewing').length}
                </p>
                <p className="text-xs text-slate-500">复习中</p>
              </div>
              <div className="bg-white rounded-xl p-4 border border-slate-200">
                <p className="text-2xl font-bold text-primary-600 mb-1">
                  {learnedVocabulary.length}
                </p>
                <p className="text-xs text-slate-500">累计已学</p>
              </div>
            </div>

            <button
              onClick={() => navigate('/')}
              className="px-8 py-3 bg-primary-500 text-white rounded-xl font-medium hover:bg-primary-600 transition-colors"
            >
              返回首页
            </button>
          </div>
        )}
      </main>
    </div>
  );
};
