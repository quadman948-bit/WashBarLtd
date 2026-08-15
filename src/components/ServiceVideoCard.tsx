import React, { useState, useRef } from 'react';
import { ArrowRight, Pause } from 'lucide-react';
import { motion } from 'motion/react';

interface ServiceVideoCardProps {
  onOpenServices: () => void;
}

export const ServiceVideoCard: React.FC<ServiceVideoCardProps> = ({
  onOpenServices,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!videoRef.current) return;

    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.muted = true;
      videoRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(() => {
        setIsPlaying(true);
      });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="w-[185px] sm:w-[215px] md:w-[235px] bg-white rounded-[20px] sm:rounded-[24px] p-2.5 sm:p-3 shadow-[0_16px_40px_rgba(0,0,0,0.35)] select-none text-zinc-900 transition-transform duration-300 hover:-translate-y-1"
    >
      {/* Video thumbnail / Inline Video container */}
      <div 
        id="hero-inline-video-container"
        onClick={togglePlay}
        className="relative w-full aspect-[4/3] rounded-xl sm:rounded-2xl overflow-hidden cursor-pointer group bg-zinc-950"
      >
        {/* Strictly silent washing machine in action video */}
        <video
          ref={videoRef}
          src="https://assets.mixkit.co/videos/preview/mixkit-clothes-rotating-in-a-washing-machine-42407-large.mp4"
          poster="https://images.unsplash.com/photo-1545173168-9f1947eebb7f?auto=format&fit=crop&w=500&q=80"
          loop
          muted
          playsInline
          className={`w-full h-full object-cover transition-opacity duration-300 ${isPlaying ? 'opacity-100' : 'opacity-90'}`}
        />
        
        {/* Soft overlay */}
        <div className="absolute inset-0 bg-black/15 group-hover:bg-black/25 transition-colors pointer-events-none" />

        {/* Centered Play Button when paused */}
        {!isPlaying && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/85 backdrop-blur-md flex items-center justify-center shadow-md group-hover:scale-110 group-active:scale-95 transition-all duration-300">
              {/* Brand Blue play triangle */}
              <div className="w-0 h-0 border-y-[5px] border-y-transparent border-l-[9px] border-l-[#094BC4] ml-0.5"></div>
            </div>
          </div>
        )}

        {/* Pause indicator on hover when playing */}
        {isPlaying && (
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/25">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/90 text-zinc-900 flex items-center justify-center shadow-md transform active:scale-90 transition-transform">
              <Pause size={15} />
            </div>
          </div>
        )}
      </div>

      {/* Action CTA below image */}
      <button
        id="hero-cta-services-btn"
        onClick={onOpenServices}
        className="w-full mt-2 sm:mt-2.5 pt-0.5 pb-0.5 flex items-center justify-between text-left group cursor-pointer hover:opacity-90 transition-opacity"
      >
        <span className="text-[11px] sm:text-[12px] md:text-[13px] font-semibold text-zinc-900 tracking-tight whitespace-nowrap">
          Check out our services
        </span>
        <div className="w-5 h-5 rounded-full flex items-center justify-center text-zinc-800 group-hover:translate-x-1 transition-transform duration-200 flex-shrink-0">
          <ArrowRight size={14} strokeWidth={2.2} />
        </div>
      </button>
    </motion.div>
  );
};
