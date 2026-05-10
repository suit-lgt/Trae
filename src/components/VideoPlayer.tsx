import React, { useEffect, useState } from 'react';
import { X, Play, Pause, Volume2, VolumeX, Maximize, RotateCcw } from 'lucide-react';
import { Vocabulary } from '../types';

interface VideoPlayerProps {
  vocabulary: Vocabulary;
  onClose: () => void;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({ vocabulary, onClose }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isGenerating, setIsGenerating] = useState(true);
  const [currentPhase, setCurrentPhase] = useState<'word' | 'phonetic' | 'definition' | 'complete'>('word');

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsGenerating(false);
      startAnimation();
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const startAnimation = () => {
    setIsPlaying(true);
    setProgress(0);
    setCurrentPhase('word');

    const phases = [
      { phase: 'word' as const, duration: 3000 },
      { phase: 'phonetic' as const, duration: 3000 },
      { phase: 'definition' as const, duration: 6000 },
      { phase: 'complete' as const, duration: 3000 },
    ];

    let currentPhaseIndex = 0;

    const runPhase = () => {
      if (currentPhaseIndex >= phases.length) {
        setIsPlaying(false);
        setProgress(100);
        return;
      }

      const current = phases[currentPhaseIndex];
      setCurrentPhase(current.phase);
      setProgress(((currentPhaseIndex + 1) / phases.length) * 100);

      setTimeout(() => {
        currentPhaseIndex++;
        runPhase();
      }, current.duration);
    };

    runPhase();
  };

  const togglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
    } else {
      startAnimation();
    }
  };

  const handleReplay = () => {
    startAnimation();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm">
      <div className="relative w-full max-w-4xl mx-4 animate-scale-in">
        {/* Header */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
          <div className="bg-white/10 backdrop-blur-md rounded-lg px-4 py-2">
            <h3 className="text-white font-semibold">{vocabulary.word}</h3>
            <p className="text-white/70 text-sm">{vocabulary.phonetic}</p>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Video Content Area */}
        <div className="relative bg-gradient-to-br from-primary-600 via-indigo-600 to-purple-600 rounded-2xl overflow-hidden aspect-video">
          {/* Animated Background */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-0 left-1/4 w-64 h-64 bg-white/5 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/3 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
          </div>

          {isGenerating ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="w-16 h-16 border-4 border-white/30 border-t-white rounded-full animate-spin mb-4" />
              <p className="text-white/80 font-medium">AI 正在生成视频...</p>
              <p className="text-white/50 text-sm mt-2">请稍候片刻</p>
            </div>
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
              {/* Word */}
              <div 
                className={`transition-all duration-1000 ${
                  currentPhase === 'word' || currentPhase === 'phonetic' || currentPhase === 'definition'
                    ? 'opacity-100 scale-100'
                    : 'opacity-0 scale-90'
                }`}
              >
                <h2 
                  className="text-5xl md:text-7xl font-bold text-white text-center drop-shadow-lg"
                  style={{ 
                    textShadow: '0 4px 20px rgba(0, 0, 0, 0.3), 0 0 60px rgba(255, 255, 255, 0.1)'
                  }}
                >
                  {vocabulary.word}
                </h2>
              </div>

              {/* Phonetic */}
              <div 
                className={`transition-all duration-1000 mt-4 ${
                  currentPhase === 'phonetic' || currentPhase === 'definition'
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-4'
                }`}
              >
                <p className="text-xl md:text-2xl text-white/80 font-mono tracking-wide">
                  {vocabulary.phonetic}
                </p>
              </div>

              {/* Part of Speech */}
              <div 
                className={`transition-all duration-1000 mt-2 ${
                  currentPhase === 'phonetic' || currentPhase === 'definition'
                    ? 'opacity-100'
                    : 'opacity-0'
                }`}
              >
                <span className="px-4 py-1 bg-white/20 rounded-full text-white/90 text-sm">
                  {vocabulary.pos}
                </span>
              </div>

              {/* Definition */}
              <div 
                className={`transition-all duration-1000 mt-8 max-w-2xl text-center ${
                  currentPhase === 'definition'
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-4'
                }`}
              >
                <p className="text-lg md:text-xl text-white/90 leading-relaxed">
                  {vocabulary.definition}
                </p>
              </div>

              {/* Example */}
              {vocabulary.example && (
                <div 
                  className={`transition-all duration-1000 mt-6 max-w-xl text-center ${
                    currentPhase === 'definition'
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-4'
                  }`}
                >
                  <div className="p-4 bg-white/10 backdrop-blur-sm rounded-xl">
                    <p className="text-white/80 text-sm italic">
                      "{vocabulary.example.sentence}"
                    </p>
                    <p className="text-white/50 text-xs mt-2">— {vocabulary.example.source}</p>
                  </div>
                </div>
              )}

              {/* Complete State */}
              <div 
                className={`transition-all duration-1000 flex items-center gap-4 ${
                  currentPhase === 'complete'
                    ? 'opacity-100 scale-100'
                    : 'opacity-0 scale-90'
                }`}
              >
                <RotateCcw className="w-8 h-8 text-white/60 animate-spin" />
                <span className="text-white/80 text-lg">视频播放完成</span>
              </div>
            </div>
          )}

          {/* Progress Bar */}
          {!isGenerating && (
            <div className="absolute bottom-20 left-0 right-0 px-6">
              <div className="h-1 bg-white/20 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-white rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              onClick={togglePlay}
              disabled={isGenerating}
              className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white/20 transition-colors disabled:opacity-50"
            >
              {isPlaying ? (
                <Pause className="w-6 h-6 text-white" />
              ) : progress >= 100 ? (
                <RotateCcw className="w-6 h-6 text-white" onClick={handleReplay} />
              ) : (
                <Play className="w-6 h-6 text-white" />
              )}
            </button>
            
            <button
              onClick={() => setIsMuted(!isMuted)}
              className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
            >
              {isMuted ? (
                <VolumeX className="w-5 h-5 text-white" />
              ) : (
                <Volume2 className="w-5 h-5 text-white" />
              )}
            </button>
          </div>

          <button
            onClick={() => {
              const container = document.querySelector('.max-w-4xl');
              if (container && document.fullscreenEnabled) {
                if (!document.fullscreenElement) {
                  container.requestFullscreen();
                } else {
                  document.exitFullscreen();
                }
              }
            }}
            className="w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
          >
            <Maximize className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>

      {/* Click outside to close */}
      <div 
        className="absolute inset-0 -z-10" 
        onClick={onClose}
      />
    </div>
  );
};
