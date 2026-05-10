import React, { useState } from 'react';
import { Play, Check, ChevronDown, ChevronUp } from 'lucide-react';
import { Vocabulary } from '../types';

interface VocabularyCardProps {
  vocabulary: Vocabulary;
  index: number;
  isLearned: boolean;
  onMarkLearned: () => void;
  onPlayVideo: () => void;
}

export const VocabularyCard: React.FC<VocabularyCardProps> = ({
  vocabulary,
  index,
  isLearned,
  onMarkLearned,
  onPlayVideo,
}) => {
  const [showExample, setShowExample] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlay = () => {
    setIsPlaying(true);
    onPlayVideo();
    setTimeout(() => setIsPlaying(false), 1000);
  };

  const highlightExample = (sentence: string, word: string) => {
    const parts = sentence.split(new RegExp(`(${word})`, 'gi'));
    return parts.map((part, idx) => 
      part.toLowerCase() === word.toLowerCase() ? (
        <span key={idx} className="bg-primary-100 text-primary-700 px-1 rounded font-medium">
          {part}
        </span>
      ) : (
        <span key={idx}>{part}</span>
      )
    );
  };

  return (
    <div 
      className={`bg-white rounded-xl border transition-all duration-300 hover:shadow-md ${
        isLearned 
          ? 'border-emerald-200 bg-emerald-50/30' 
          : 'border-slate-200 hover:border-primary-200'
      }`}
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <div className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h3 className="text-xl font-bold text-slate-800">{vocabulary.word}</h3>
              <span className="text-sm text-slate-400 font-mono">{vocabulary.phonetic}</span>
            </div>
            
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2 py-0.5 bg-slate-100 text-slate-600 text-xs rounded">
                {vocabulary.pos}
              </span>
              <span className="px-2 py-0.5 bg-primary-50 text-primary-600 text-xs rounded">
                出现 {vocabulary.frequency} 次
              </span>
            </div>
          </div>

          {isLearned && (
            <div className="flex items-center gap-1 text-emerald-600">
              <Check className="w-5 h-5" />
              <span className="text-sm font-medium">已学</span>
            </div>
          )}
        </div>

        {/* Definition */}
        <p className="text-slate-700 mb-4 leading-relaxed">{vocabulary.definition}</p>

        {/* Example Sentence */}
        <div className="mb-4">
          <button
            onClick={() => setShowExample(!showExample)}
            className="flex items-center gap-2 text-primary-600 hover:text-primary-700 text-sm font-medium"
          >
            {showExample ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            查看例句
          </button>
          
          {showExample && (
            <div className="mt-3 p-4 bg-slate-50 rounded-lg animate-fade-in">
              <p className="text-slate-700 leading-relaxed mb-2">
                {highlightExample(vocabulary.example.sentence, vocabulary.word)}
              </p>
              <p className="text-xs text-slate-400">— {vocabulary.example.source}</p>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={handlePlay}
            disabled={isLearned}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-medium transition-all ${
              isPlaying
                ? 'bg-primary-100 text-primary-600'
                : isLearned
                ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-primary-500 to-primary-600 text-white hover:shadow-lg hover:shadow-primary-500/30'
            }`}
          >
            <Play className={`w-4 h-4 ${isPlaying ? 'animate-pulse' : ''}`} />
            {isPlaying ? '播放中...' : '播放视频'}
          </button>
          
          <button
            onClick={onMarkLearned}
            disabled={isLearned}
            className={`px-6 py-3 rounded-xl font-medium transition-all ${
              isLearned
                ? 'bg-emerald-100 text-emerald-600 cursor-not-allowed'
                : 'bg-slate-100 text-slate-700 hover:bg-emerald-50 hover:text-emerald-600'
            }`}
          >
            {isLearned ? (
              <>
                <Check className="w-4 h-4 inline mr-1" />
                已标记
              </>
            ) : (
              '标记已学'
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
