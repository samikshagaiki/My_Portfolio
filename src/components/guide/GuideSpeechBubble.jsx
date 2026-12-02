import React from 'react';
import { motion } from 'framer-motion';

export default function GuideSpeechBubble({ text, position = 'top-left', accentColor = '#AFC4D8' }) {
  // Arrow / pointer placement based on bubblePosition relative to the character
  const isTopLeft = position === 'top-left';
  const isTopRight = position === 'top-right';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.85, y: 10 }}
      transition={{ type: 'spring', damping: 20, stiffness: 300 }}
      className={`relative z-20 max-w-[240px] sm:max-w-[280px] p-3.5 sm:p-4 rounded-2xl bg-surface dark:bg-darkSurface border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid-sm dark:shadow-solid-dark-sm mb-2 select-none`}
    >
      {/* Dynamic speech text */}
      <p className="text-xs sm:text-sm font-medium text-ink dark:text-darkInk leading-snug">
        {text}
      </p>

      {/* Decorative solid heart or accent dot */}
      <div className="flex items-center gap-1 mt-2 pt-1 border-t border-borderSubtle dark:border-darkBorderSubtle">
        <span
          className="inline-block w-2 h-2 rounded-full border border-borderSolid dark:border-darkBorderSolid"
          style={{ backgroundColor: accentColor }}
        />
        <span className="text-[10px] uppercase font-mono tracking-wider font-semibold text-inkMuted dark:text-darkInkMuted">
          Guide Companion
        </span>
      </div>

      {/* SVG Speech Bubble Pointer Tail (Solid color, solid stroke, zero gradient) */}
      {isTopLeft && (
        <svg
          className="absolute -bottom-2.5 right-6 w-5 h-3 text-surface dark:text-darkSurface fill-current"
          viewBox="0 0 20 10"
        >
          <path
            d="M 0 0 L 12 10 L 18 0 Z"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Border overlay */}
          <line x1="0" y1="0" x2="12" y2="10" stroke="#2D2926" strokeWidth="2" className="dark:stroke-[#4A4540]" />
          <line x1="12" y1="10" x2="18" y2="0" stroke="#2D2926" strokeWidth="2" className="dark:stroke-[#4A4540]" />
        </svg>
      )}

      {isTopRight && (
        <svg
          className="absolute -bottom-2.5 left-6 w-5 h-3 text-surface dark:text-darkSurface fill-current"
          viewBox="0 0 20 10"
        >
          <path
            d="M 2 0 L 8 10 L 20 0 Z"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <line x1="2" y1="0" x2="8" y2="10" stroke="#2D2926" strokeWidth="2" className="dark:stroke-[#4A4540]" />
          <line x1="8" y1="10" x2="20" y2="0" stroke="#2D2926" strokeWidth="2" className="dark:stroke-[#4A4540]" />
        </svg>
      )}
    </motion.div>
  );
}
