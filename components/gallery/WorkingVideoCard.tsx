"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { Play, Pause, Volume2, VolumeX, Maximize2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface WorkingVideoCardProps {
  title: string;
  duration: string;
  videoSrc: string;
  poster: string;
  category?: string;
  onOpenModal: () => void;
  aspectRatio?: "video" | "wide";
  isFeatured?: boolean;
}

export function WorkingVideoCard({
  title,
  duration,
  videoSrc,
  poster,
  category,
  onOpenModal,
  aspectRatio = "video",
  isFeatured = false,
}: WorkingVideoCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [hasError, setHasError] = useState(false);
  const [liveDuration, setLiveDuration] = useState(duration);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Attempt autoplay
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          // Autoplay was prevented by browser policy if unmuted; ensure muted and retry
          video.muted = true;
          setIsMuted(true);
          video.play().catch(() => setIsPlaying(false));
        });
    }

    const handleTimeUpdate = () => {
      if (video.duration) {
        setProgress((video.currentTime / video.duration) * 100);
      }
    };

    video.addEventListener("timeupdate", handleTimeUpdate);
    return () => {
      video.removeEventListener("timeupdate", handleTimeUpdate);
    };
  }, [videoSrc]);

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play().then(() => setIsPlaying(true));
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;

    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  return (
    <div
      onClick={onOpenModal}
      className={cn(
        "group relative rounded-xl overflow-hidden bg-[#0A222D] border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col",
        isFeatured ? "h-full" : ""
      )}
    >
      {/* Video Viewport Container */}
      <div
        className={cn(
          "relative w-full overflow-hidden bg-black",
          aspectRatio === "video" ? "aspect-video" : "aspect-[16/10] sm:aspect-[16/9.5]"
        )}
      >
        {/* Real Moving HTML5 Video */}
        {!hasError ? (
          <video
            ref={videoRef}
            src={videoSrc}
            poster={poster}
            autoPlay
            loop
            muted={isMuted}
            playsInline
            preload="metadata"
            onLoadedMetadata={(e) => {
              const d = e.currentTarget.duration;
              if (d && Number.isFinite(d)) {
                const mins = Math.floor(d / 60);
                const secs = Math.round(d % 60);
                setLiveDuration(`${mins}:${secs.toString().padStart(2, "0")}`);
              }
            }}
            onError={() => setHasError(true)}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <Image
            src={poster}
            alt={title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}

        {/* Ambient Overlay Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/30 pointer-events-none" />

        {/* Center Glowing Play Button */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="relative flex items-center justify-center">
            {/* Pulsing ring */}
            <span className="absolute -inset-2 rounded-full bg-[#FD6200]/30 animate-ping pointer-events-none opacity-75" />
            <div
              className={cn(
                "rounded-full bg-[#FD6200] text-white flex items-center justify-center shadow-lg shadow-[#FD6200]/40 transition-all duration-300 group-hover:scale-110",
                isFeatured ? "w-14 h-14 sm:w-16 sm:h-16" : "w-11 h-11"
              )}
            >
              <Play
                size={isFeatured ? 24 : 18}
                fill="currentColor"
                className="ml-0.5 text-white"
              />
            </div>
          </div>
        </div>

        {/* Top Controls Bar */}
        <div className="absolute top-2.5 inset-x-2.5 flex items-center justify-between gap-2 z-10 pointer-events-auto">
          {category ? (
            <span className="px-2 py-0.5 rounded bg-[#0A222D]/90 backdrop-blur-xs text-[10px] font-bold text-[#FD6200] uppercase tracking-wider border border-white/10">
              {category}
            </span>
          ) : (
            <span className="px-2 py-0.5 rounded bg-emerald-500/90 text-white text-[9px] font-bold uppercase tracking-wider flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
              Live Moving
            </span>
          )}

          {/* Sound Mute/Unmute Quick Toggle */}
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? "Unmute audio" : "Mute audio"}
            className="w-7 h-7 rounded-full bg-black/70 hover:bg-[#FD6200] text-white flex items-center justify-center transition-colors backdrop-blur-xs shadow cursor-pointer"
            title={isMuted ? "Click to unmute" : "Click to mute"}
          >
            {isMuted ? <VolumeX size={13} /> : <Volume2 size={13} className="text-white" />}
          </button>
        </div>

        {/* Bottom Metadata & Controls */}
        <div className="absolute bottom-2 inset-x-2.5 flex items-center justify-between z-10 pointer-events-auto">
          {/* Pause / Play Mini Toggle */}
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause preview" : "Play preview"}
            className="w-6 h-6 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center transition-colors backdrop-blur-xs opacity-0 group-hover:opacity-100"
          >
            {isPlaying ? <Pause size={11} /> : <Play size={11} fill="currentColor" />}
          </button>

          {/* Duration Badge */}
          <div className="flex items-center gap-1.5 ml-auto">
            <span className="px-2 py-0.5 rounded bg-black/85 text-[10px] font-mono font-bold text-white tracking-wide border border-white/10">
              {liveDuration}
            </span>
            <span
              onClick={onOpenModal}
              title="Expand video modal"
              className="w-6 h-6 rounded bg-black/60 hover:bg-[#FD6200] text-white flex items-center justify-center transition-colors opacity-0 group-hover:opacity-100 cursor-pointer"
            >
              <Maximize2 size={11} />
            </span>
          </div>
        </div>

        {/* Subtle Video Progress Bar at bottom of frame */}
        <div className="absolute bottom-0 inset-x-0 h-0.5 bg-white/20">
          <div
            className="h-full bg-[#FD6200] transition-all duration-200"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Card Info Below Video */}
      <div className="p-3 sm:p-3.5 bg-white flex-1 flex flex-col justify-between border-t border-slate-100">
        <div>
          <h3 className="text-xs sm:text-sm font-bold text-[#0A222D] group-hover:text-[#FD6200] transition-colors leading-snug line-clamp-1">
            {title}
          </h3>
          {isFeatured && (
            <p className="text-[11px] text-slate-500 mt-1 line-clamp-2">
              A complete tour of our plant, facilities, machinery and operations.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
