import React, { useEffect, useRef, useState } from 'react';
import { X, Play, Pause, Volume2, VolumeX, Maximize } from 'lucide-react';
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
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const startTimeRef = useRef<number>(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsGenerating(false);
      startAnimation();
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const startAnimation = () => {
    setIsPlaying(true);
    startTimeRef.current = Date.now();
    animate();
  };

  const animate = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const elapsed = Date.now() - startTimeRef.current;
    const duration = 15000;
    const progress = Math.min(elapsed / duration, 1);
    setProgress(progress * 100);

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawBackground(ctx, canvas.width, canvas.height, progress);
    drawWord(ctx, canvas.width, canvas.height, vocabulary.word, progress);
    drawPhonetic(ctx, canvas.width, canvas.height, vocabulary.phonetic, progress);
    drawDefinition(ctx, canvas.width, canvas.height, vocabulary.definition, progress);
    drawWaveform(ctx, canvas.width, canvas.height, elapsed, progress);

    if (progress < 1 && isPlaying) {
      animationRef.current = requestAnimationFrame(animate);
    } else if (progress >= 1) {
      setIsPlaying(false);
    }
  };

  const drawBackground = (ctx: CanvasRenderingContext2D, w: number, h: number, progress: number) => {
    const gradient = ctx.createLinearGradient(0, 0, w, h);
    gradient.addColorStop(0, '#0ea5e9');
    gradient.addColorStop(0.5, '#6366f1');
    gradient.addColorStop(1, '#8b5cf6');
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, w, h);

    ctx.globalAlpha = 0.1;
    for (let i = 0; i < 20; i++) {
      const x = (Math.sin(i * 0.5 + progress * 2) + 1) * w * 0.5;
      const y = (Math.cos(i * 0.7 + progress * 2) + 1) * h * 0.5;
      const radius = 50 + Math.sin(i + progress * 3) * 30;
      
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  };

  const drawWord = (ctx: CanvasRenderingContext2D, w: number, h: number, word: string, progress: number) => {
    const scale = 0.5 + progress * 0.5;
    const y = h * 0.35;
    
    ctx.save();
    ctx.translate(w / 2, y);
    ctx.scale(scale, scale);
    
    ctx.font = 'bold 64px Inter, system-ui';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
    ctx.shadowBlur = 20;
    ctx.shadowOffsetY = 5;
    ctx.fillText(word, 0, 0);
    
    ctx.restore();
  };

  const drawPhonetic = (ctx: CanvasRenderingContext2D, w: number, h: number, phonetic: string, progress: number) => {
    if (progress < 0.2) return;
    
    const opacity = (progress - 0.2) / 0.3;
    const y = h * 0.5;
    
    ctx.save();
    ctx.globalAlpha = opacity;
    ctx.font = '28px Inter, system-ui';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.textAlign = 'center';
    ctx.fillText(phonetic, w / 2, y);
    ctx.restore();
  };

  const drawDefinition = (ctx: CanvasRenderingContext2D, w: number, h: number, definition: string, progress: number) => {
    if (progress < 0.4) return;
    
    const opacity = Math.min((progress - 0.4) / 0.3, 1);
    const y = h * 0.65;
    
    ctx.save();
    ctx.globalAlpha = opacity * 0.9;
    
    ctx.font = '24px Inter, system-ui';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    
    const maxWidth = w * 0.8;
    const words = definition.split('');
    let line = '';
    const lines: string[] = [];
    
    for (const char of words) {
      const testLine = line + char;
      const metrics = ctx.measureText(testLine);
      if (metrics.width > maxWidth && line.length > 0) {
        lines.push(line);
        line = char;
      } else {
        line = testLine;
      }
    }
    if (line) lines.push(line);
    
    const lineHeight = 36;
    const startY = y - ((lines.length - 1) * lineHeight) / 2;
    
    lines.forEach((l, i) => {
      ctx.fillText(l, w / 2, startY + i * lineHeight);
    });
    
    ctx.restore();
  };

  const drawWaveform = (ctx: CanvasRenderingContext2D, w: number, h: number, elapsed: number, progress: number) => {
    if (progress < 0.6) return;
    
    const opacity = (progress - 0.6) / 0.4;
    const y = h * 0.85;
    
    ctx.save();
    ctx.globalAlpha = opacity * 0.6;
    
    const bars = 40;
    const barWidth = 4;
    const gap = 8;
    
    for (let i = 0; i < bars; i++) {
      const x = w / 2 - (bars * (barWidth + gap)) / 2 + i * (barWidth + gap);
      const barHeight = 10 + Math.sin(i * 0.3 + elapsed * 0.01) * 20 + Math.random() * 10;
      
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.roundRect(x, y - barHeight / 2, barWidth, barHeight, 2);
      ctx.fill();
    }
    
    ctx.restore();
  };

  const togglePlay = () => {
    if (isPlaying) {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      setIsPlaying(false);
    } else {
      startAnimation();
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const handleFullscreen = () => {
    const canvas = canvasRef.current;
    if (canvas && document.fullscreenEnabled) {
      if (!document.fullscreenElement) {
        canvas.requestFullscreen();
      } else {
        document.exitFullscreen();
      }
    }
  };

  const handleReplay = () => {
    setProgress(0);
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

        {/* Video Canvas */}
        <div className="relative bg-slate-900 rounded-2xl overflow-hidden aspect-video">
          {isGenerating ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mb-4" />
              <p className="text-white/80 font-medium">AI 正在生成视频...</p>
              <p className="text-white/50 text-sm mt-2">请稍候片刻</p>
            </div>
          ) : (
            <>
              <canvas
                ref={canvasRef}
                width={1280}
                height={720}
                className="w-full h-full"
              />
              
              {/* Progress Bar */}
              <div className="absolute bottom-20 left-0 right-0 px-6">
                <div className="h-1 bg-white/20 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary-400 rounded-full transition-all duration-100"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            </>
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
                <Play className="w-6 h-6 text-white" onClick={handleReplay} />
              ) : (
                <Play className="w-6 h-6 text-white" />
              )}
            </button>
            
            <button
              onClick={toggleMute}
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
            onClick={handleFullscreen}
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
