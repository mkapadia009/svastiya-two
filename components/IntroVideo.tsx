import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Loader2 } from 'lucide-react';

interface IntroVideoProps {
  onComplete: () => void;
}

export const IntroVideo: React.FC<IntroVideoProps> = ({ onComplete }) => {
  const [isExiting, setIsExiting] = useState(false);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Cast motion components to any to handle potential type definition mismatches
  const MotionDiv = motion.div as any;
  const MotionButton = motion.button as any;

  // Handle video completion or skip
  const handleComplete = () => {
    setIsExiting(true);
    // Allow the exit animation to play out before unmounting
    setTimeout(() => {
      onComplete();
    }, 800);
  };

  // Called when video metadata is loaded and it can play
  const handleCanPlay = () => {
    setIsVideoLoaded(true);
    // Attempt to play immediately once ready
    if (videoRef.current) {
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch((error) => {
          // Only log the message to avoid cyclic object errors with the full error object
          console.warn("Autoplay prevented:", error instanceof Error ? error.message : "Unknown error");
        });
      }
    }
  };

  const handleError = () => {
    // Log a helpful warning instead of an error to avoid alarming the user if the file is just missing
    if (videoRef.current?.error) {
      console.warn(`Intro video skipped: ${videoRef.current.error.message || "File not found or unsupported format"}`);
    } else {
      console.warn("Intro video skipped: Failed to load (check if /intro.mp4 exists in public folder)");
    }
    // Skip directly to completion without animation delay if video failed
    onComplete();
  };

  return (
    <MotionDiv
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black"
      initial={{ opacity: 1 }}
      animate={{ opacity: isExiting ? 0 : 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      {/* Loader while waiting for video - only show if we haven't errored yet */}
      {!isVideoLoaded && (
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <Loader2 className="w-10 h-10 text-white animate-spin" />
        </div>
      )}

      <video
        ref={videoRef}
        className={`w-full h-full object-cover transition-opacity duration-500 ${isVideoLoaded ? 'opacity-100' : 'opacity-0'}`}
        muted
        playsInline
        preload="auto"
        onCanPlayThrough={handleCanPlay}
        onEnded={handleComplete}
        onError={handleError}
      >
        {/* Using a reliable public sample video for testing purposes */}
        <source src="https://investor-icon.s3.ap-south-1.amazonaws.com/intro.mp4" type="video/mp4" />
      </video>

      {/* Skip Button - Only show when video is actually playing/loaded */}
      {isVideoLoaded && (
        <MotionButton
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          onClick={handleComplete}
          className="absolute bottom-8 right-8 text-white/70 hover:text-white flex items-center gap-1 text-sm uppercase tracking-widest transition-colors z-20"
        >
          Skip <ChevronRight size={16} />
        </MotionButton>
      )}
    </MotionDiv>
  );
};