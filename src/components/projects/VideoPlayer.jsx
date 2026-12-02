import React, { useState, useRef } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize } from 'lucide-react';

export default function VideoPlayer({ src, poster = null, title = "Project Demo Video" }) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const current = videoRef.current.currentTime;
    const duration = videoRef.current.duration || 1;
    setProgress((current / duration) * 100);
  };

  const handleSeek = (e) => {
    if (!videoRef.current) return;
    const newTime = (Number(e.target.value) / 100) * (videoRef.current.duration || 1);
    videoRef.current.currentTime = newTime;
    setProgress(Number(e.target.value));
  };

  const toggleFullScreen = () => {
    if (!videoRef.current) return;
    if (videoRef.current.requestFullscreen) {
      videoRef.current.requestFullscreen();
    }
  };

  return (
    <div className="rounded-3xl border-2 border-borderSolid dark:border-darkBorderSolid bg-surface dark:bg-darkSurface p-4 sm:p-6 shadow-solid">
      <div className="flex items-center justify-between pb-3 mb-3 border-b-2 border-borderSubtle dark:border-darkBorderSubtle">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-pastelPeach dark:bg-darkTerracotta border border-borderSolid dark:border-darkBorderSolid" />
          <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-ink dark:text-darkInk">
            {title}
          </h4>
        </div>
        <span className="text-[10px] font-mono text-inkMuted dark:text-darkInkMuted">
          HD PREVIEW // SOLID CONTROLS
        </span>
      </div>

      <div className="relative rounded-2xl overflow-hidden border-2 border-borderSolid dark:border-darkBorderSolid bg-canvas dark:bg-darkCanvas">
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          onTimeUpdate={handleTimeUpdate}
          onEnded={() => setIsPlaying(false)}
          className="w-full aspect-video object-cover cursor-pointer"
          onClick={togglePlay}
          playsInline
        />

        {/* Big Center Play Overlay when paused */}
        {!isPlaying && (
          <button
            onClick={togglePlay}
            className="absolute inset-0 flex items-center justify-center bg-ink/20 dark:bg-darkCanvas/40 transition-colors"
            aria-label="Play video"
          >
            <div className="w-16 h-16 rounded-full bg-pastelButter dark:bg-darkGold border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid flex items-center justify-center tactile-btn">
              <Play className="w-6 h-6 text-ink fill-current ml-1" />
            </div>
          </button>
        )}
      </div>

      {/* Solid Control Bar */}
      <div className="mt-4 flex items-center gap-3">
        <button
          onClick={togglePlay}
          className="p-2 rounded-xl bg-canvas dark:bg-darkCanvas border-2 border-borderSolid dark:border-darkBorderSolid text-ink dark:text-darkInk hover:bg-pastelButter dark:hover:bg-darkGold tactile-btn"
          aria-label={isPlaying ? "Pause" : "Play"}
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
        </button>

        {/* Progress Bar (Solid color fill, zero gradients) */}
        <input
          type="range"
          min="0"
          max="100"
          value={progress}
          onChange={handleSeek}
          className="flex-1 accent-ink dark:accent-darkInk cursor-pointer"
        />

        <button
          onClick={toggleMute}
          className="p-2 rounded-xl bg-canvas dark:bg-darkCanvas border-2 border-borderSolid dark:border-darkBorderSolid text-ink dark:text-darkInk hover:bg-pastelSage dark:hover:bg-darkSage tactile-btn"
          aria-label={isMuted ? "Unmute" : "Mute"}
        >
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>

        <button
          onClick={toggleFullScreen}
          className="p-2 rounded-xl bg-canvas dark:bg-darkCanvas border-2 border-borderSolid dark:border-darkBorderSolid text-ink dark:text-darkInk hover:bg-pastelBlue dark:hover:bg-darkBlue tactile-btn"
          aria-label="Full screen"
        >
          <Maximize className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
