import React from 'react';
import { BookOpen, Clock, Target, TrendingUp, Calendar } from 'lucide-react';
import { useLearnStore } from '../store/learnStore';
import { mockArticles, getAvailableYears } from '../data/mockData';

export const HomePage: React.FC = () => {
  const { getTodayReviewCount, getTotalLearned, getCurrentStreak, learnedVocabulary } = useLearnStore();
  const years = getAvailableYears();
  
  const todayReviewCount = getTodayReviewCount();
  const totalLearned = getTotalLearned();
  const streak = getCurrentStreak();

  const getArticleProgress = (articleId: string) => {
    const article = mockArticles.find(a => a.id === articleId);
    if (!article) return { learned: 0, total: 0 };
    
    const learned = article.vocabulary.filter(v => 
      learnedVocabulary.some(lv => lv.vocabularyId === v.id)
    ).length;
    
    return { learned, total: article.vocabulary.length };
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-200/50 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/20">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-800">四级真题通</h1>
                <p className="text-xs text-slate-500">高效备考 · 科学记忆</p>
              </div>
            </div>
            
            {/* Stats */}
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-amber-50 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-amber-600" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">连续学习</p>
                  <p className="text-sm font-semibold text-slate-800">{streak} 天</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-emerald-50 rounded-lg flex items-center justify-center">
                  <Target className="w-4 h-4 text-emerald-600" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">已学词汇</p>
                  <p className="text-sm font-semibold text-slate-800">{totalLearned} 个</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 py-8">
        {/* Welcome Banner */}
        <div className="bg-gradient-to-br from-primary-600 via-primary-500 to-primary-400 rounded-2xl p-8 mb-8 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl" />
          
          <div className="relative z-10">
            <h2 className="text-2xl font-bold mb-2">备考冲刺，从真题开始</h2>
            <p className="text-primary-100 mb-6 max-w-xl">
              历年真题精选高频词汇，配合 AI 视频辅助记忆，根据艾宾浩斯遗忘曲线科学安排复习，让你的备考更加高效。
            </p>
            
            {todayReviewCount > 0 ? (
              <a
                href="/review"
                className="inline-flex items-center gap-3 bg-white/20 backdrop-blur-sm rounded-xl px-5 py-3 hover:bg-white/25 transition-colors"
              >
                <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-medium">今日待复习</p>
                  <p className="text-lg font-bold">{todayReviewCount} 个词汇</p>
                </div>
                <span className="ml-4 bg-white text-primary-600 px-4 py-2 rounded-lg font-medium hover:bg-primary-50 transition-colors">
                  开始复习
                </span>
              </a>
            ) : (
              <div className="inline-flex items-center gap-2 text-primary-100">
                <Calendar className="w-5 h-5" />
                <span>今日复习已完成，继续学习新内容吧！</span>
              </div>
            )}
          </div>
        </div>

        {/* Exam Papers Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-slate-800">历年真题</h2>
            <div className="flex gap-2">
              {years.map(year => (
                <button
                  key={year}
                  className="px-4 py-2 text-sm font-medium text-slate-600 bg-white rounded-lg border border-slate-200 hover:border-primary-300 hover:text-primary-600 transition-all"
                >
                  {year}
                </button>
              ))}
            </div>
          </div>

          {/* Article Cards */}
          <div className="grid gap-4">
            {mockArticles.map((article, index) => {
              const progress = getArticleProgress(article.id);
              const progressPercent = progress.total > 0 ? (progress.learned / progress.total) * 100 : 0;
              
              return (
                <a
                  key={article.id}
                  href={`/article/${article.id}`}
                  className="group bg-white rounded-xl p-6 border border-slate-200 hover:border-primary-300 hover:shadow-lg hover:shadow-primary-500/5 transition-all duration-300 animate-fade-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="px-3 py-1 bg-primary-50 text-primary-600 text-xs font-medium rounded-full">
                          {article.year}年{article.month}月
                        </span>
                        <span className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-medium rounded-full">
                          {article.type}
                        </span>
                        <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                          article.difficulty === 'easy' ? 'bg-emerald-50 text-emerald-600' :
                          article.difficulty === 'medium' ? 'bg-amber-50 text-amber-600' :
                          'bg-red-50 text-red-600'
                        }`}>
                          {article.difficulty === 'easy' ? '简单' : article.difficulty === 'medium' ? '中等' : '困难'}
                        </span>
                      </div>
                      
                      <h3 className="text-lg font-semibold text-slate-800 mb-2 group-hover:text-primary-600 transition-colors">
                        {article.title}
                      </h3>
                      
                      <p className="text-slate-500 text-sm mb-4 line-clamp-2">
                        {article.content.substring(0, 150)}...
                      </p>
                      
                      {/* Progress Bar */}
                      <div className="flex items-center gap-4">
                        <div className="flex-1 max-w-xs">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs text-slate-500">学习进度</span>
                            <span className="text-xs font-medium text-slate-700">
                              {progress.learned}/{progress.total} 词汇
                            </span>
                          </div>
                          <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-gradient-to-r from-primary-500 to-primary-400 rounded-full transition-all duration-500"
                              style={{ width: `${progressPercent}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="ml-6 flex flex-col items-center">
                      <div className="w-14 h-14 bg-primary-50 rounded-xl flex items-center justify-center mb-2 group-hover:bg-primary-100 transition-colors">
                        <span className="text-lg font-bold text-primary-600">
                          {article.vocabulary.length}
                        </span>
                      </div>
                      <span className="text-xs text-slate-500">核心词汇</span>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>

        {/* Quick Tips */}
        <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl p-6 border border-slate-200">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">备考小贴士</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white rounded-xl p-4 border border-slate-200">
              <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center mb-3">
                <Clock className="w-5 h-5 text-primary-600" />
              </div>
              <h4 className="font-medium text-slate-800 mb-1">碎片化学习</h4>
              <p className="text-sm text-slate-500">每天学习20-30个词汇，坚持是关键</p>
            </div>
            
            <div className="bg-white rounded-xl p-4 border border-slate-200">
              <div className="w-10 h-10 bg-amber-50 rounded-lg flex items-center justify-center mb-3">
                <Target className="w-5 h-5 text-amber-600" />
              </div>
              <h4 className="font-medium text-slate-800 mb-1">先词后文</h4>
              <p className="text-sm text-slate-500">先掌握高频词汇，再阅读文章事半功倍</p>
            </div>
            
            <div className="bg-white rounded-xl p-4 border border-slate-200">
              <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center mb-3">
                <TrendingUp className="w-5 h-5 text-emerald-600" />
              </div>
              <h4 className="font-medium text-slate-800 mb-1">及时复习</h4>
              <p className="text-sm text-slate-500">按照遗忘曲线复习，加深长期记忆</p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 mt-12 py-8">
        <div className="max-w-6xl mx-auto px-6 text-center text-sm text-slate-500">
          <p>四级真题通 · 让备考更高效</p>
        </div>
      </footer>
    </div>
  );
};
