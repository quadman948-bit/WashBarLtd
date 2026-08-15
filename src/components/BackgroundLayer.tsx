import React, { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export const BackgroundLayer: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  // High-definition hero video
  const heroVideoUrl = "https://cdn.prod.website-files.com/6867b01ca8af977e396cba7e%2F6932b9afd1bf4e0f01a128f0_2c3c182d-c3d7-4cab-7ef2-dfb835b0c123_mp4.mp4";
  
  // High-resolution sharp fallback poster
  const fallbackImageUrl = "https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?auto=format&fit=crop&w=1920&q=85";

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const toggleSound = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    const newMuteState = !isMuted;
    videoRef.current.muted = newMuteState;
    setIsMuted(newMuteState);
    if (!newMuteState) {
      videoRef.current.play().catch(() => {
        // Handle playback permissions gracefully
      });
    }
  };

  return (
    <div className="absolute inset-0 z-0 overflow-hidden select-none">
      {/* Base dark canvas */}
      <div className="absolute inset-0 bg-zinc-950" />

      {/* Hero background video - Clean, sharp, high contrast, zero blur */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted={isMuted}
        playsInline
        preload="auto"
        onCanPlay={() => setVideoLoaded(true)}
        className={`w-full h-full object-cover object-center transition-opacity duration-700 ${
          videoLoaded ? 'opacity-95' : 'opacity-0'
        }`}
      >
        <source src={heroVideoUrl} type="video/mp4" />
      </video>

      {/* Crisp fallback image displayed seamlessly while video initializes */}
      {!videoLoaded && (
        <img
          src={fallbackImageUrl}
          alt="WashBar Premium Garment Care"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-90"
        />
      )}

      {/* Subtle, non-intrusive contrast overlays to preserve video sharpness */}
      {/* 1. Subtle top header protection */}
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/65 via-black/25 to-transparent pointer-events-none" />

      {/* 2. Soft localized left-side shade for hero text readability without washing out the video */}
      <div className="absolute inset-y-0 left-0 w-full sm:w-3/4 md:w-3/5 bg-gradient-to-r from-black/55 via-black/25 to-transparent pointer-events-none" />

      {/* 3. Subtle brand blue ambient highlight */}
      <div className="absolute inset-0 bg-radial-[at_20%_50%] from-[#094BC4]/12 via-transparent to-transparent pointer-events-none" />

      {/* 4. Soft bottom gradient into next section */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-zinc-950/80 to-transparent pointer-events-none" />

      {/* Audio Toggle Control (Browser-safe muted default with one-click sound enablement) */}
      <div className="absolute bottom-4 left-5 sm:left-8 lg:left-12 z-20 pointer-events-auto">
        <button
          id="hero-video-audio-toggle"
          type="button"
          onClick={toggleSound}
          aria-label={isMuted ? "Unmute background video" : "Mute background video"}
          className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/50 hover:bg-black/75 border border-white/20 hover:border-[#094BC4]/60 text-white text-xs font-medium backdrop-blur-md shadow-lg transition-all duration-200 cursor-pointer active:scale-95 group"
        >
          {isMuted ? (
            <>
              <VolumeX size={14} className="text-white/80 group-hover:text-white" />
              <span className="hidden sm:inline text-[11px] text-white/80 group-hover:text-white font-medium">
                Sound Off
              </span>
            </>
          ) : (
            <>
              <Volume2 size={14} className="text-[#3884FF] group-hover:text-white" />
              <span className="hidden sm:inline text-[11px] text-white/90 group-hover:text-white font-medium">
                Sound On
              </span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};


