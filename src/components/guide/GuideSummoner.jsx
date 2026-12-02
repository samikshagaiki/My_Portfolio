import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GuideSpeechBubble from './GuideSpeechBubble';
import { GUIDE_POSES } from '@/lib/guideConfig';

const GUIDE_TIPS = [
  "Tip: Check out the Design Playground to test our zero-gradient color physics!",
  "Tip: Click on any project card to read the full case study and watch demo clips!",
  "Tip: Press the theme toggle in the top navigation to see our solid dark mode harmony.",
  "Tip: You can submit an inquiry directly through the contact form connected to MongoDB!",
  "Fun fact: Every border, card, and button on this site is crafted with pure solid colors — zero gradients!"
];

export default function GuideSummoner() {
  const [isOpen, setIsOpen] = useState(false);
  const [tipIndex, setTipIndex] = useState(0);

  const toggleSummon = () => {
    if (!isOpen) {
      // Pick next tip
      setTipIndex((prev) => (prev + 1) % GUIDE_TIPS.length);
    }
    setIsOpen(!isOpen);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end pointer-events-auto">
      <AnimatePresence>
        {isOpen && (
          <div className="mb-3 flex flex-col items-end">
            <GuideSpeechBubble
              text={GUIDE_TIPS[tipIndex]}
              position="top-left"
              accentColor="#E8D99A"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 15 }}
              className="w-28 sm:w-36 select-none mt-1"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={GUIDE_POSES.waveJoyful}
                alt="Guide Summoned"
                className="w-full h-auto object-contain drop-shadow-md"
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Floating Action Button */}
      <motion.button
        onClick={toggleSummon}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        className="flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-surface dark:bg-darkSurface border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid sm:shadow-solid hover:bg-pastelButter dark:hover:bg-darkGold transition-colors tactile-btn group"
        aria-label="Toggle Guide Companion"
      >
        <span className="relative flex h-3 w-3">
          <span className="relative inline-flex rounded-full h-3 w-3 bg-pastelPeach dark:bg-darkTerracotta border border-borderSolid dark:border-darkBorderSolid"></span>
        </span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/guide/cat-companion.png"
          alt="Guide Companion Avatar"
          className="w-5 h-5 object-contain"
        />
        <span className="text-xs font-bold font-mono text-ink dark:text-darkInk tracking-wide">
          {isOpen ? 'Close Guide' : 'Guide Tips'}
        </span>
      </motion.button>
    </div>
  );
}
