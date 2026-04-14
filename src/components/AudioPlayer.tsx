import React, { useRef, useState, useEffect } from 'react';
import type { Track } from '../types/index';
import { Play, Pause, SkipBack, SkipForward, Volume2 } from 'lucide-react';

interface AudioPlayerProps {
  track: Track;
  onNext: () => void;
  onPrev: () => void;
}

const AudioPlayer: React.FC<AudioPlayerProps> = ({ track, onNext, onPrev }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Định dạng thời gian giây -> mm:ss
  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.load();
      if (isPlaying) audioRef.current.play();
    }
  }, [track.audioUrl]);

  const togglePlay = () => {
    if (isPlaying) audioRef.current?.pause();
    else audioRef.current?.play();
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const total = audioRef.current.duration;
      setCurrentTime(current);
      setProgress((current / total) * 100);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (audioRef.current) {
      const seekTime = (Number(e.target.value) / 100) * audioRef.current.duration;
      audioRef.current.currentTime = seekTime;
      setProgress(Number(e.target.value));
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-slate-900 text-white border-t border-slate-800 shadow-[0_-10px_30px_rgba(0,0,0,0.3)] p-4 z-[100]">
      {/* Thanh Progress Bar nằm sát cạnh trên của Player (giống SoundCloud) */}
      <div className="absolute top-0 left-0 w-full h-1 bg-slate-700 cursor-pointer group">
        <input
          type="range"
          value={progress || 0}
          onChange={handleSeek}
          className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer z-10"
        />
        <div 
          className="h-full bg-orange-500 transition-all duration-100 relative"
          style={{ width: `${progress}%` }}
        >
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-orange-500 rounded-full scale-0 group-hover:scale-100 transition-transform"></div>
        </div>
      </div>

      <div className="container mx-auto flex flex-col md:flex-row items-center gap-4 mt-2">
        
        {/* Story Info */}
        {/* <div className="flex items-center gap-3 w-full md:w-1/3">
          <img src={story.image} alt="" className="w-14 h-14 rounded-lg object-cover border border-slate-700 shadow-lg" />
          <div className="overflow-hidden">
            <h4 className="font-bold text-sm truncate">{story.title}</h4>
            <p className="text-orange-400 text-xs font-semibold truncate">
               Chương {chapter.chapterNumber}: {chapter.title}
            </p>
          </div>
        </div> */}

        {/* Player Controls & Time */}
        <div className="flex flex-col items-center gap-1 w-full md:w-1/3">
          <div className="flex items-center gap-8">
            <button onClick={onPrev} className="text-slate-400 hover:text-white transition"><SkipBack size={24} /></button>
            <button 
              onClick={togglePlay} 
              className="bg-orange-500 p-3 rounded-full hover:bg-orange-600 hover:scale-110 transition shadow-lg shadow-orange-500/20"
            >
              {isPlaying ? <Pause size={28} fill="white" /> : <Play size={28} fill="white" />}
            </button>
            <button onClick={onNext} className="text-slate-400 hover:text-white transition"><SkipForward size={24} /></button>
          </div>
          <div className="text-[10px] text-slate-500 font-mono">
            {formatTime(currentTime)} / {formatTime(duration)}
          </div>
        </div>

        {/* Volume & Misc */}
        <div className="hidden md:flex items-center justify-end gap-3 w-1/3">
          <Volume2 size={20} className="text-slate-400" />
          <input 
            type="range" 
            className="w-24 h-1 accent-orange-500 bg-slate-700 rounded-lg appearance-none cursor-pointer" 
            onChange={(e) => {
               if (audioRef.current) audioRef.current.volume = Number(e.target.value) / 100;
            }}
          />
        </div>

        <audio 
          ref={audioRef} 
          src={track.audioUrl} 
          onEnded={onNext}
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={() => setDuration(audioRef.current?.duration || 0)}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        />
      </div>
    </div>
  );
};

export default AudioPlayer;