
import React from 'react';
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Code2,
  Terminal,
  Braces,
  Trophy,
  Globe,
} from 'lucide-react';

import { defaultProfiles } from '@/data/defaultAchievements';
import GuideCharacter from '../guide/GuideCharacter';

const platformIcons = {
  LinkedIn: Linkedin,
  GitHub: Github,
  Codolio: Code2,
  LeetCode: Terminal,
  CodeChef: Trophy,
  HackerRank: Braces,
};

const exploreAreas = [
  {
    number: '01',
    title: 'Professional Network',
    description:
      'Connect with me, explore my professional journey, and follow my career updates.',
    icon: Globe,
    accent: 'text-pastelPeach dark:text-darkTerracotta',
  },
  {
    number: '02',
    title: 'Development Work',
    description:
      'Explore my repositories, projects, code, and experiments with different technologies.',
    icon: Github,
    accent: 'text-pastelBlue dark:text-darkBlue',
  },
  {
    number: '03',
    title: 'Problem Solving',
    description:
      'Take a look at my coding practice, programming challenges, and problem-solving journey.',
    icon: Code2,
    accent: 'text-pastelButter dark:text-darkGold',
  },
];

export default function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="relative py-24 px-5 sm:px-10 lg:px-16 2xl:px-20 max-w-[1600px] mx-auto border-t-2 border-borderSolid dark:border-darkBorderSolid"
    >
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-3 h-3 rounded-full bg-pastelPeach dark:bg-darkTerracotta border border-borderSolid dark:border-darkBorderSolid" />

            <span className="font-mono text-xs font-bold uppercase tracking-widest text-inkMuted dark:text-darkInkMuted">
              06 // Online Presence
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black font-sans tracking-tight text-ink dark:text-darkInk">
            FIND ME ONLINE.
          </h2>
        </div>

        <p className="text-sm font-mono text-inkMuted dark:text-darkInkMuted max-w-xs">
          Explore my professional journey, development work, coding practice,
          and technical presence across platforms.
        </p>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-14">

        {/* Profile Cards */}
        <div className="lg:col-span-8">
          <div className="flex items-center justify-between mb-5">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-inkMuted dark:text-darkInkMuted">
                Around the web
              </span>

              <h3 className="text-2xl sm:text-3xl font-black text-ink dark:text-darkInk mt-1">
                MY PROFILES.
              </h3>
            </div>

            <span className="text-xs font-mono text-inkMuted dark:text-darkInkMuted">
              06 PLATFORMS
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {defaultProfiles.map((profile, index) => {
              const Icon =
                platformIcons[profile.platform] || Globe;

              return (
                <a
                  key={profile.platform}
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex flex-col justify-between min-h-[155px] p-5 rounded-2xl bg-surface dark:bg-darkSurface border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid-sm hover:shadow-solid hover:-translate-y-1 transition-all"
                >
                  <div className="flex items-start justify-between">
                    <div className="w-11 h-11 flex items-center justify-center rounded-xl bg-canvas dark:bg-darkCanvas border-2 border-borderSolid dark:border-darkBorderSolid">
                      <Icon className="w-5 h-5 text-ink dark:text-darkInk" />
                    </div>

                    <ArrowUpRight className="w-5 h-5 text-inkMuted dark:text-darkInkMuted group-hover:text-ink dark:group-hover:text-darkInk group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                  </div>

                  <div className="mt-5">
                    <div className="flex items-center gap-2">
                      <h4 className="text-lg font-black text-ink dark:text-darkInk">
                        {profile.platform}
                      </h4>

                      <span className="text-[10px] font-mono text-inkMuted dark:text-darkInkMuted">
                        / 0{index + 1}
                      </span>
                    </div>

                    {profile.handle && (
                      <p className="text-xs font-mono text-inkMuted dark:text-darkInkMuted mt-1">
                        {profile.handle}
                      </p>
                    )}

                    {profile.stat && (
                      <p className="text-xs text-inkMuted dark:text-darkInkMuted mt-2">
                        {profile.stat}
                      </p>
                    )}
                  </div>
                </a>
              );
            })}
          </div>
        </div>

        {/* Introduction Panel */}
        <div className="lg:col-span-4">
          <div className="h-full flex flex-col justify-between p-6 sm:p-7 rounded-2xl bg-pastelButter dark:bg-darkGold border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-ink/70">
                A little about my presence
              </span>

              <h3 className="text-3xl font-black text-ink mt-5 leading-tight">
                MORE THAN JUST A PROFILE.
              </h3>

              <p className="text-sm text-ink/80 leading-relaxed mt-5">
                Every platform reflects a different part of my journey —
                from building projects and exploring technologies to
                practising problem-solving and connecting with the tech
                community.
              </p>
            </div>

            <div className="mt-10 pt-5 border-t-2 border-ink/20">
              <p className="text-xs font-mono font-bold uppercase tracking-widest text-ink/70">
                My approach
              </p>

              <p className="text-lg font-black text-ink mt-2">
                Learn. Build. Improve. Repeat.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* What You Can Explore */}
      <div>
        <div className="mb-6">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-inkMuted dark:text-darkInkMuted">
            Explore different sides
          </span>

          <h3 className="text-2xl sm:text-3xl font-black text-ink dark:text-darkInk mt-1">
            WHAT YOU'LL FIND HERE.
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {exploreAreas.map((area) => {
            const Icon = area.icon;

            return (
              <div
                key={area.number}
                className="p-5 rounded-2xl bg-surface dark:bg-darkSurface border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid-sm"
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="text-xs font-mono font-bold text-inkMuted dark:text-darkInkMuted">
                    {area.number} //
                  </span>

                  <Icon className={`w-5 h-5 ${area.accent}`} />
                </div>

                <h4 className="text-lg font-black text-ink dark:text-darkInk mb-2">
                  {area.title}
                </h4>

                <p className="text-sm leading-relaxed text-inkMuted dark:text-darkInkMuted">
                  {area.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Note */}
      <div className="mt-10 pt-6 border-t-2 border-borderSolid dark:border-darkBorderSolid flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <p className="text-sm text-inkMuted dark:text-darkInkMuted">
          Always learning, always exploring what's next.
        </p>

        <span className="text-xs font-mono font-bold uppercase tracking-widest text-inkMuted dark:text-darkInkMuted">
          LET'S CONNECT ↗
        </span>
      </div>

      <GuideCharacter sectionId="achievements" />
    </section>
  );
}
