import React from 'react';
import Link from 'next/link';
import { ArrowUp, Github, Linkedin, Mail, Heart } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-surface dark:bg-darkSurface border-t-2 border-borderSolid dark:border-darkBorderSolid mt-24 pt-16 pb-12 px-6 sm:px-12 overflow-hidden">
      <div className="max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center pb-12 border-b-2 border-borderSolid dark:border-darkBorderSolid">
          {/* Left: Brand, Philosophy & Sleeping Guide */}
          <div className="md:col-span-6 flex flex-col items-start gap-4">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 text-xs font-black font-mono uppercase rounded-md bg-pastelPeach dark:bg-darkTerracotta border border-borderSolid dark:border-darkBorderSolid">
                Design × Code
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-black font-serif text-ink dark:text-darkInk">
              Crafting digital spaces with warmth, logic & tactile beauty.
            </h3>


            {/* Cozy Sleeping Girl & Companion Cat Asset */}
            <div className="mt-2 flex items-center gap-3 p-3 rounded-2xl bg-canvas dark:bg-darkCanvas border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/guide/guide-cat-sleeping.png"
                alt="Guide girl and companion cat resting"
                className="w-32 sm:w-40 h-auto object-contain"
              />
              <div className="text-left">
                <p className="text-xs font-bold text-ink dark:text-darkInk">Guide resting after the tour</p>
                <p className="text-[11px] text-inkMuted dark:text-darkInkMuted font-mono">See you on the next build! 💜</p>
              </div>
            </div>
          </div>

          {/* Right: Quick Links & Social Hub */}
          <div className="md:col-span-6 flex flex-col justify-between h-full gap-8">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
              <div>
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-inkMuted dark:text-darkInkMuted mb-3">
                  Index
                </h4>
                <ul className="space-y-2 text-sm font-semibold text-ink dark:text-darkInk">
                  <li><a href="#projects" className="hover:text-pastelPeach dark:hover:text-darkTerracotta transition-colors">Projects</a></li>
                  <li><a href="#about" className="hover:text-pastelPeach dark:hover:text-darkTerracotta transition-colors">About</a></li>
                  <li><a href="#skills" className="hover:text-pastelPeach dark:hover:text-darkTerracotta transition-colors">Skills</a></li>
                  <li><a href="#playground" className="hover:text-pastelPeach dark:hover:text-darkTerracotta transition-colors">Playground</a></li>
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-inkMuted dark:text-darkInkMuted mb-3">
                  Experience
                </h4>
                <ul className="space-y-2 text-sm font-semibold text-ink dark:text-darkInk">
                  <li><a href="#experience" className="hover:text-pastelPeach dark:hover:text-darkTerracotta transition-colors">Timeline</a></li>
                  <li><a href="#achievements" className="hover:text-pastelPeach dark:hover:text-darkTerracotta transition-colors">Awards</a></li>
                  <li><a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="hover:text-pastelPeach dark:hover:text-darkTerracotta transition-colors">Resume (PDF)</a></li>
                  <li><a href="#contact" className="hover:text-pastelPeach dark:hover:text-darkTerracotta transition-colors">Get In Touch</a></li>
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-inkMuted dark:text-darkInkMuted mb-3">
                  Connect
                </h4>
                <ul className="space-y-2 text-sm font-semibold text-ink dark:text-darkInk">
                  <li>
                    <a href="https://github.com/samikshagaiki" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-pastelPeach dark:hover:text-darkTerracotta transition-colors">
                      <Github className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                    </a>
                  </li>
                  <li>
                    <a href="https://linkedin.com/in/samikshagaiki" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-pastelPeach dark:hover:text-darkTerracotta transition-colors">
                      <Linkedin className="w-3.5 h-3.5" />
                      <span>LinkedIn</span>
                    </a>
                  </li>
                  <li>
                    <a href="mailto:samikshagaiki@gmail.com" className="flex items-center gap-1.5 hover:text-pastelPeach dark:hover:text-darkTerracotta transition-colors">
                      <Mail className="w-3.5 h-3.5" />
                      <span>Email</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Back to top button */}
            <div className="flex items-center justify-between pt-4">
              <span className="text-xs font-mono text-inkMuted dark:text-darkInkMuted">
                © {new Date().getFullYear()} Samiksha Gaiki. All rights reserved.
              </span>
              <button
                onClick={scrollToTop}
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-canvas dark:bg-darkCanvas border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid-sm text-xs font-bold text-ink dark:text-darkInk tactile-btn hover:bg-pastelSage dark:hover:bg-darkSage transition-colors"
                aria-label="Back to top"
              >
                <span>Top</span>
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
