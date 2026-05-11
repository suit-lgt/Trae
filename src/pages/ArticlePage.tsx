import React, { useState, useMemo, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, BookOpen, Play, Check, ChevronDown, ChevronUp, X, Volume2 } from 'lucide-react';
import { getArticleById } from '../data/mockData';
import { useLearnStore } from '../store/learnStore';
import { VocabularyCard } from '../components/VocabularyCard';
import { VideoPlayer } from '../components/VideoPlayer';
import { Vocabulary } from '../types';

export const ArticlePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const article = useMemo(() => id ? getArticleById(id) : undefined, [id]);
  
  const { 
    learningPhase, 
    setLearningPhase, 
    markVocabularyAsLearned, 
    isVocabularyLearned,
    learnedVocabulary 
  } = useLearnStore();
  
  const [showTranslation, setShowTranslation] = useState(false);
  const [showQuestions, setShowQuestions] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState<string | null>(null);
  const [learnedWords, setLearnedWords] = useState<Set<string>>(new Set());
  const [selectedVocab, setSelectedVocab] = useState<Vocabulary | null>(null);
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 });
  const tooltipRef = useRef<HTMLDivElement>(null);

  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-slate-800 mb-4">文章未找到</h2>
          <button 
            onClick={() => navigate('/')}
            className="px-6 py-3 bg-primary-500 text-white rounded-xl hover:bg-primary-600 transition-colors"
          >
            返回首页
          </button>
        </div>
      </div>
    );
  }

  const handleMarkLearned = (vocabulary: Vocabulary) => {
    markVocabularyAsLearned(vocabulary, article.id);
    setLearnedWords(prev => new Set([...prev, vocabulary.id]));
  };

  const handleVideoPlay = (vocabularyId: string) => {
    setVideoPlaying(vocabularyId);
  };

  const handleCloseVideo = () => {
    setVideoPlaying(null);
  };

  const handleVocabClick = (vocabId: string | undefined, event: React.MouseEvent) => {
    if (!vocabId) return;
    const vocab = article.vocabulary.find(v => v.id === vocabId);
    if (vocab) {
      const rect = event.currentTarget.getBoundingClientRect();
      setTooltipPosition({
        x: rect.left + rect.width / 2,
        y: rect.bottom + 8
      });
      setSelectedVocab(vocab);
    }
  };

  const handleCloseTooltip = () => {
    setSelectedVocab(null);
  };

  const isAllVocabularyLearned = article.vocabulary.every(v => 
    learnedWords.has(v.id) || isVocabularyLearned(v.id)
  );

  const learnedCount = article.vocabulary.filter(v => 
    learnedWords.has(v.id) || isVocabularyLearned(v.id)
  ).length;

  const handleStartArticle = () => {
    setLearningPhase('article');
  };

  const highlightText = (text: string) => {
    const vocabMap = new Map(article.vocabulary.map(v => [v.word.toLowerCase(), v.id]));
    const result: { text: string; isHighlight: boolean; vocabId?: string }[] = [];
    let lastEnd = 0;
    
    const sortedVocabs = [...article.vocabulary].sort((a, b) => b.word.length - a.word.length);
    
    for (const vocab of sortedVocabs) {
      const regex = new RegExp(`\\b${vocab.word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'gi');
      let match;
      const tempText = text.slice(lastEnd);
      
      while ((match = regex.exec(tempText)) !== null) {
        const matchIndex = lastEnd + match.index;
        if (matchIndex > lastEnd) {
          result.push({ text: text.slice(lastEnd, matchIndex), isHighlight: false });
        }
        result.push({ text: match[0], isHighlight: true, vocabId: vocab.id });
        lastEnd = matchIndex + match[0].length;
      }
    }
    
    if (lastEnd < text.length) {
      result.push({ text: text.slice(lastEnd), isHighlight: false });
    }
    
    if (result.length === 0) {
      return [{ text, isHighlight: false }];
    }
    
    return result;
  };

  const highlightedParagraphs = article.content.split('\n\n').map((para, idx) => (
    <p key={idx} className="mb-6 leading-relaxed text-slate-700">
      {highlightText(para).map((part, partIdx) => (
        part.isHighlight ? (
          <span 
            key={partIdx}
            className="bg-primary-100 text-primary-700 px-1 rounded cursor-pointer hover:bg-primary-200 transition-colors relative z-10"
            onClick={(e) => handleVocabClick(part.vocabId, e)}
          >
            {part.text}
          </span>
        ) : (
          <span key={partIdx}>{part.text}</span>
        )
      ))}
    </p>
  ));

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Vocabulary Tooltip */}
      {selectedVocab && (
        <>
          <div 
            className="fixed inset-0 z-40" 
            onClick={handleCloseTooltip}
          />
          <div
            ref={tooltipRef}
            className="fixed z-50 bg-white rounded-xl shadow-2xl border border-slate-200 p-4 min-w-[280px] max-w-[340px] animate-fade-in"
            style={{
              left: Math.min(tooltipPosition.x - 140, window.innerWidth - 360),
              top: Math.min(tooltipPosition.y, window.innerHeight - 300)
            }}
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="text-xl font-bold text-slate-800">{selectedVocab.word}</h3>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-slate-500 font-mono">{selectedVocab.phonetic}</span>
                  <span className="px-2 py-0.5 bg-primary-50 text-primary-600 text-xs rounded">
                    {selectedVocab.pos}
                  </span>
                </div>
              </div>
              <button
                onClick={handleCloseTooltip}
                className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4 text-slate-500" />
              </button>
            </div>
            
            <p className="text-slate-700 mb-3 leading-relaxed">{selectedVocab.definition}</p>
            
            {selectedVocab.example && (
              <div className="p-3 bg-slate-50 rounded-lg">
                <p className="text-slate-600 text-sm italic">"{selectedVocab.example.sentence}"</p>
                <p className="text-xs text-slate-400 mt-1">— {selectedVocab.example.source}</p>
              </div>
            )}
            
            <div className="flex items-center gap-2 mt-4 pt-3 border-t border-slate-100">
              <button
                onClick={() => handleVideoPlay(selectedVocab.id)}
                className="flex-1 flex items-center justify-center gap-2 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
              >
                <Play className="w-4 h-4" />
                播放视频
              </button>
              <button
                onClick={() => {
                  handleMarkLearned(selectedVocab);
                  handleCloseTooltip();
                }}
                disabled={isVocabularyLearned(selectedVocab.id)}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  isVocabularyLearned(selectedVocab.id)
                    ? 'bg-emerald-100 text-emerald-600 cursor-not-allowed'
                    : 'bg-slate-100 text-slate-700 hover:bg-emerald-50 hover:text-emerald-600'
                }`}
              >
                <Check className="w-4 h-4" />
              </button>
            </div>
          </div>
        </>
      )}

      {/* Video Player Modal */}
      {videoPlaying && (
        <VideoPlayer 
          vocabulary={article.vocabulary.find(v => v.id === videoPlaying)!}
          onClose={handleCloseVideo}
        />
      )}

      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-200/50 sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => navigate('/')}
                className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-slate-600" />
              </button>
              <div>
                <h1 className="text-lg font-semibold text-slate-800 line-clamp-1">
                  {article.title}
                </h1>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-slate-500">
                    {article.year}年{article.month}月 · {article.type}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="px-4 py-2 bg-slate-100 rounded-lg">
                <span className="text-sm font-medium text-slate-700">
                  {learnedCount}/{article.vocabulary.length} 已学
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Tab Navigation */}
      <div className="bg-white border-b border-slate-200 sticky top-[73px] z-30">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex gap-8">
            <button
              onClick={() => setLearningPhase('vocabulary')}
              className={`py-4 px-2 border-b-2 font-medium transition-colors ${
                learningPhase === 'vocabulary'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-slate-500 hover:text-slate-700'
              }`}
            >
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                词汇学习
              </div>
            </button>
            <button
              onClick={() => setLearningPhase('article')}
              className={`py-4 px-2 border-b-2 font-medium transition-colors ${
                learningPhase === 'article'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-slate-500 hover:text-slate-700'
              }`}
            >
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                文章阅读
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-8">
        {learningPhase === 'vocabulary' ? (
          <>
            {/* Vocabulary Section */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold text-slate-800">本篇高频词汇</h2>
                  <p className="text-sm text-slate-500 mt-1">
                    共 {article.vocabulary.length} 个核心词汇，点击卡片查看详情并播放视频
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-primary-600">{learnedCount}</p>
                  <p className="text-xs text-slate-500">已学习</p>
                </div>
              </div>

              {/* Progress */}
              <div className="mb-6">
                <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-primary-500 to-primary-400 rounded-full transition-all duration-500"
                    style={{ width: `${(learnedCount / article.vocabulary.length) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Vocabulary Cards */}
            <div className="grid gap-4 mb-8">
              {article.vocabulary.map((vocab, index) => (
                <VocabularyCard
                  key={vocab.id}
                  vocabulary={vocab}
                  index={index}
                  isLearned={learnedWords.has(vocab.id) || isVocabularyLearned(vocab.id)}
                  onMarkLearned={() => handleMarkLearned(vocab)}
                  onPlayVideo={() => handleVideoPlay(vocab.id)}
                />
              ))}
            </div>

            {/* Start Reading Button */}
            <div className="sticky bottom-6 bg-gradient-to-t from-slate-50 via-slate-50 to-transparent pt-8 pb-4">
              <button
                onClick={handleStartArticle}
                disabled={!isAllVocabularyLearned}
                className={`w-full py-4 rounded-xl font-semibold text-lg transition-all ${
                  isAllVocabularyLearned
                    ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white hover:shadow-lg hover:shadow-primary-500/30 hover:-translate-y-0.5'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                {isAllVocabularyLearned ? (
                  '开始阅读文章'
                ) : (
                  `再学习 ${article.vocabulary.length - learnedCount} 个词汇即可阅读`
                )}
              </button>
            </div>
          </>
        ) : (
          <>
            {/* Article Section */}
            <article className="bg-white rounded-2xl border border-slate-200 overflow-hidden mb-8">
              <div className="p-8">
                <h2 className="text-2xl font-bold text-slate-800 mb-6">{article.title}</h2>
                
                <div className="prose prose-slate max-w-none">
                  {highlightedParagraphs}
                </div>

                {/* Translation Toggle */}
                <div className="mt-8 pt-6 border-t border-slate-200">
                  <button
                    onClick={() => setShowTranslation(!showTranslation)}
                    className="flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium"
                  >
                    {showTranslation ? (
                      <>
                        <ChevronUp className="w-4 h-4" />
                        隐藏译文
                      </>
                    ) : (
                      <>
                        <ChevronDown className="w-4 h-4" />
                        显示译文
                      </>
                    )}
                  </button>
                  
                  {showTranslation && (
                    <div className="mt-4 space-y-4">
                      {article.translation.split('\n\n').map((para, idx) => (
                        <div key={idx} className="p-4 bg-slate-50 rounded-xl text-slate-600 leading-relaxed animate-fade-in">
                          {para}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </article>

            {/* Questions Section */}
            {article.questions.length > 0 && (
              <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
                <button
                  onClick={() => setShowQuestions(!showQuestions)}
                  className="w-full p-6 flex items-center justify-between hover:bg-slate-50 transition-colors"
                >
                  <h3 className="text-lg font-semibold text-slate-800">真题题目</h3>
                  {showQuestions ? (
                    <ChevronUp className="w-5 h-5 text-slate-400" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400" />
                  )}
                </button>
                
                {showQuestions && (
                  <div className="px-6 pb-6 space-y-6 animate-fade-in">
                    {article.questions.map((q, idx) => (
                      <div key={q.id} className="p-4 bg-slate-50 rounded-xl">
                        <p className="font-medium text-slate-800 mb-3">
                          {idx + 1}. {q.question}
                        </p>
                        {q.options && (
                          <div className="space-y-2">
                            {q.options.map((opt, optIdx) => (
                              <div 
                                key={optIdx}
                                className="flex items-center gap-2 text-slate-600 text-sm"
                              >
                                <span className="w-6 h-6 rounded-full bg-white border border-slate-300 flex items-center justify-center text-xs">
                                  {String.fromCharCode(65 + optIdx)}
                                </span>
                                {opt}
                              </div>
                            ))}
                          </div>
                        )}
                        <div className="mt-4 pt-4 border-t border-slate-200">
                          <p className="text-sm text-slate-500">
                            <span className="font-medium text-primary-600">答案：</span>
                            {q.answer}
                          </p>
                          {q.explanation && (
                            <p className="text-sm text-slate-600 mt-2">
                              <span className="font-medium">解析：</span>
                              {q.explanation}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Navigation */}
            <div className="flex gap-4 mt-8">
              <button
                onClick={() => setLearningPhase('vocabulary')}
                className="flex-1 py-4 bg-white border border-slate-200 rounded-xl text-slate-700 font-medium hover:bg-slate-50 transition-colors"
              >
                返回词汇学习
              </button>
              <button
                onClick={() => navigate('/')}
                className="flex-1 py-4 bg-primary-500 text-white rounded-xl font-medium hover:bg-primary-600 transition-colors"
              >
                选择其他真题
              </button>
            </div>
          </>
        )}
      </main>
    </div>
  );
};
