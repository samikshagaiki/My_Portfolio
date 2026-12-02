// import React, { useState } from 'react';
// import { defaultSkills } from '@/data/defaultSkills';
// import GuideCharacter from '../guide/GuideCharacter';
// import { Code, Palette, Server, Wrench, Sparkles, Check } from 'lucide-react';

// export default function SkillsSection() {
//   const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);
//   const categories = defaultSkills;
//   const currentCategory = categories[activeCategoryIndex];

//   const categoryIcons = [Code, Palette, Server, Wrench];

//   return (
//     <section
//       id="skills"
//       className="relative py-24 px-4 sm:px-8 max-w-7xl mx-auto border-t-2 border-borderSolid dark:border-darkBorderSolid"
//     >
//       {/* Section Header */}
//       <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
//         <div>
//           <div className="flex items-center gap-2 mb-2">
//             <span className="w-3 h-3 rounded-full bg-pastelSage dark:bg-darkSage border border-borderSolid dark:border-darkBorderSolid" />
//             <span className="font-mono text-xs font-bold uppercase tracking-widest text-inkMuted dark:text-darkInkMuted">
//               02 // Technical & Design Toolkit
//             </span>
//           </div>
//           <h2 className="text-4xl sm:text-5xl md:text-6xl font-black font-sans tracking-tight text-ink dark:text-darkInk">
//             THE TOOLKIT.
//           </h2>
//         </div>
//         <p className="text-sm font-mono text-inkMuted dark:text-darkInkMuted max-w-xs">
//           Interactive matrix of engineering and design competencies honed through projects and internships.
//         </p>
//       </div>

//       {/* Category Tab Selector (Solid Pill Buttons) */}
//       <div className="flex flex-wrap items-center gap-2.5 mb-8">
//         {categories.map((cat, idx) => {
//           const Icon = categoryIcons[idx] || Sparkles;
//           const isActive = idx === activeCategoryIndex;

//           return (
//             <button
//               key={cat.category}
//               onClick={() => setActiveCategoryIndex(idx)}
//               className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border-2 border-borderSolid dark:border-darkBorderSolid tactile-btn transition-colors ${
//                 isActive
//                   ? 'bg-ink text-canvas dark:bg-darkInk dark:text-darkCanvas shadow-solid-sm'
//                   : 'bg-surface dark:bg-darkSurface text-ink dark:text-darkInk hover:bg-pastelSage/40 dark:hover:bg-darkSage/40'
//               }`}
//             >
//               <Icon className="w-4 h-4" />
//               <span>{cat.category}</span>
//             </button>
//           );
//         })}
//       </div>

//       {/* Active Category Information Card */}
//       <div className="p-6 sm:p-8 rounded-3xl bg-surface dark:bg-darkSurface border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid mb-10">
//         <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b-2 border-borderSubtle dark:border-darkBorderSubtle mb-6 gap-3">
//           <div>
//             <span
//               className="inline-block px-3 py-1 rounded-md text-[11px] font-mono font-bold uppercase text-ink border border-borderSolid dark:border-darkBorderSolid mb-2"
//               style={{ backgroundColor: currentCategory.accent }}
//             >
//               Category Spotlight
//             </span>
//             <h3 className="text-2xl sm:text-3xl font-bold font-serif text-ink dark:text-darkInk">
//               {currentCategory.category}
//             </h3>
//           </div>
//           <p className="text-xs sm:text-sm text-inkMuted dark:text-darkInkMuted max-w-md">
//             {currentCategory.description}
//           </p>
//         </div>

//         {/* Skills Cards Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//           {currentCategory.skills.map((skill) => (
//             <div
//               key={skill.name}
//               className="p-4 rounded-2xl bg-canvas dark:bg-darkCanvas border-2 border-borderSolid dark:border-darkBorderSolid hover:border-ink dark:hover:border-darkInk transition-all tactile-btn group"
//             >
//               <div className="flex items-start justify-between gap-2 mb-2">
//                 <h4 className="font-bold text-sm text-ink dark:text-darkInk group-hover:text-inkMuted dark:group-hover:text-darkInkMuted">
//                   {skill.name}
//                 </h4>
//                 <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-pastelButter dark:bg-darkGold text-ink border border-borderSolid dark:border-darkBorderSolid">
//                   {skill.level}
//                 </span>
//               </div>

//               <div className="flex items-center gap-1.5 text-xs text-inkMuted dark:text-darkInkMuted font-mono mb-2">
//                 <span>Exp: {skill.experience}</span>
//               </div>

//               <div className="pt-2 border-t border-borderSubtle dark:border-darkBorderSubtle flex items-center gap-1.5 text-[11px] text-ink dark:text-darkInk">
//                 <Check className="w-3 h-3 text-pastelSage dark:text-darkSage shrink-0" />
//                 <span className="truncate">{skill.highlight}</span>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Guide Character in Skills Section (Smaller, pointing pose) */}
//       <GuideCharacter sectionId="skills" />
//     </section>
//   );
// }



import React, { useState } from 'react';
import { defaultSkills } from '@/data/defaultSkills';
import GuideCharacter from '../guide/GuideCharacter';
import {
  Code,
  Monitor,
  Database,
  BrainCircuit,
  Cloud,
  Wrench,
  Sparkles,
  Check
} from 'lucide-react';

export default function SkillsSection() {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);

  const categories = defaultSkills;
  const currentCategory = categories[activeCategoryIndex];

  const categoryIcons = [
    Code,
    Monitor,
    Database,
    BrainCircuit,
    Cloud,
    Wrench
  ];

  return (
    <section
      id="skills"
      className="relative py-24 px-5 sm:px-10 lg:px-16 2xl:px-20 max-w-[1600px] mx-auto border-t-2 border-borderSolid dark:border-darkBorderSolid"
    >
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">

        <div>
          <div className="flex items-center gap-2 mb-2">

            <span className="w-3 h-3 rounded-full bg-pastelSage dark:bg-darkSage border border-borderSolid dark:border-darkBorderSolid" />

            <span className="font-mono text-xs font-bold uppercase tracking-widest text-inkMuted dark:text-darkInkMuted">
              02 // Technical Skills
            </span>

          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black font-sans tracking-tight text-ink dark:text-darkInk">
            MY TOOLKIT.
          </h2>
        </div>

        <p className="text-sm font-mono text-inkMuted dark:text-darkInkMuted max-w-xs">
          Technologies, programming languages, and tools I've explored and applied across my academic work and projects.
        </p>

      </div>

      {/* Category Tab Selector */}
      <div className="flex flex-wrap items-center gap-2.5 mb-8">

        {categories.map((cat, idx) => {
          const Icon = categoryIcons[idx] || Sparkles;
          const isActive = idx === activeCategoryIndex;

          return (
            <button
              key={cat.category}
              onClick={() => setActiveCategoryIndex(idx)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border-2 border-borderSolid dark:border-darkBorderSolid tactile-btn transition-colors ${
                isActive
                  ? 'bg-ink text-canvas dark:bg-darkInk dark:text-darkCanvas shadow-solid-sm'
                  : 'bg-surface dark:bg-darkSurface text-ink dark:text-darkInk hover:bg-pastelSage/40 dark:hover:bg-darkSage/40'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{cat.category}</span>
            </button>
          );
        })}

      </div>

      {/* Active Category Information Card */}
      <div className="p-6 sm:p-8 rounded-3xl bg-surface dark:bg-darkSurface border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid mb-10">

        <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b-2 border-borderSubtle dark:border-darkBorderSubtle mb-6 gap-3">

          <div>
            <span
              className="inline-block px-3 py-1 rounded-md text-[11px] font-mono font-bold uppercase text-ink border border-borderSolid dark:border-darkBorderSolid mb-2"
              style={{ backgroundColor: currentCategory.accent }}
            >
              Category Spotlight
            </span>

            <h3 className="text-2xl sm:text-3xl font-bold font-serif text-ink dark:text-darkInk">
              {currentCategory.category}
            </h3>
          </div>

          <p className="text-xs sm:text-sm text-inkMuted dark:text-darkInkMuted max-w-md">
            {currentCategory.description}
          </p>

        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

          {currentCategory.skills.map((skill) => (
            <div
              key={skill.name}
              className="p-4 rounded-2xl bg-canvas dark:bg-darkCanvas border-2 border-borderSolid dark:border-darkBorderSolid hover:border-ink dark:hover:border-darkInk transition-all tactile-btn group"
            >

              <div className="flex items-start justify-between gap-2 mb-2">

                <h4 className="font-bold text-sm text-ink dark:text-darkInk group-hover:text-inkMuted dark:group-hover:text-darkInkMuted">
                  {skill.name}
                </h4>

                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-pastelButter dark:bg-darkGold text-ink border border-borderSolid dark:border-darkBorderSolid shrink-0">
                  {skill.level}
                </span>

              </div>

              {/* Skill Highlight */}
              <div className="pt-2 border-t border-borderSubtle dark:border-darkBorderSubtle flex items-center gap-1.5 text-[11px] text-ink dark:text-darkInk mt-2">

                <Check className="w-3 h-3 text-pastelSage dark:text-darkSage shrink-0" />

                <span className="truncate">
                  {skill.highlight}
                </span>

              </div>

            </div>
          ))}

        </div>
      </div>

      {/* Guide Character */}
      <GuideCharacter sectionId="skills" />

    </section>
  );
}
