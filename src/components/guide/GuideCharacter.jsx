import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GuideSpeechBubble from './GuideSpeechBubble';
import { GUIDE_DISPLAY_DURATION, SECTION_GUIDE_CONFIG } from '@/lib/guideConfig';

export default function GuideCharacter({
  sectionId,
  overrideConfig = {},
  isForceVisible = false,
  onDismiss = null,
}) {
  const config = { ...(SECTION_GUIDE_CONFIG[sectionId] || {}), ...overrideConfig };
  const [isVisible, setIsVisible] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const timerRef = useRef(null);
  const containerRef = useRef(null);

  // Trigger guide appearance when the section enters the viewport
  useEffect(() => {
    if (isForceVisible) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            clearTimeout(timerRef.current);

            // Automatically hide after the centrally configured duration
            timerRef.current = setTimeout(() => {
              setIsVisible(false);
              if (onDismiss) onDismiss();
            }, GUIDE_DISPLAY_DURATION);
          }
        });
      },
      {
        threshold: 0.35, // Trigger when 35% of section is visible
      }
    );

    // Look for parent section element or observation target
    const targetElement = document.getElementById(sectionId);
    if (targetElement) {
      observer.observe(targetElement);
    }

    return () => {
      observer.disconnect();
      clearTimeout(timerRef.current);
    };
  }, [sectionId, isForceVisible, onDismiss]);

  const handleMouseEnter = () => {
    // Keep character visible while user interacts
    clearTimeout(timerRef.current);
    setIsVisible(true);
    setHasInteracted(true);
  };

  const handleMouseLeave = () => {
    // Resume hiding countdown after mouse leaves
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setIsVisible(false);
      if (onDismiss) onDismiss();
    }, 3000);
  };

  const handleCharacterClick = () => {
    // Tap / click triggers a cute little reaction & refreshes timer
    clearTimeout(timerRef.current);
    setIsVisible(true);
    timerRef.current = setTimeout(() => {
      setIsVisible(false);
    }, GUIDE_DISPLAY_DURATION);
  };

  if (!config.image) return null;

  return (
    <div
      ref={containerRef}
      className={`absolute z-30 pointer-events-none ${config.position || 'bottom-4 right-4'} flex flex-col items-${
        config.bubblePosition === 'top-right' ? 'start' : 'end'
      }`}
    >
      <AnimatePresence>
        {isVisible && (
          <div
            className="pointer-events-auto flex flex-col items-center cursor-pointer group"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onClick={handleCharacterClick}
            title="Click to talk with your guide!"
          >
            {/* Dynamic Speech Bubble */}
            <GuideSpeechBubble
              text={config.dialogue}
              position={config.bubblePosition || 'top-left'}
              accentColor={config.accentColor || '#AFC4D8'}
            />

            {/* Guide Character Artwork */}
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 25, scale: 0.9 }}
              transition={{
                duration: 0.45,
                ease: [0.16, 1, 0.3, 1], // Custom smooth cubic-bezier
              }}
              whileHover={{ scale: 1.04, y: -4 }}
              whileTap={{ scale: 0.96 }}
              className={`relative ${config.size || 'w-40 sm:w-48'} select-none drop-shadow-md`}
            >
              {/* Image asset */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={config.image}
                alt={`Portfolio Guide - ${config.name || sectionId}`}
                className="w-full h-auto object-contain filter drop-shadow-[0_4px_8px_rgba(45,41,38,0.12)] transition-transform duration-200"
                draggable={false}
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
