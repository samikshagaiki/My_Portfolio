// import React from 'react';
// import GuideCharacter from '../guide/GuideCharacter';
// import { Sparkles, Layers, Cpu, Heart, Compass, CheckCircle2 } from 'lucide-react';

// export default function AboutSection() {
//   return (
//     <section
//       id="about"
//       className="relative py-24 px-4 sm:px-8 max-w-7xl mx-auto border-t-2 border-borderSolid dark:border-darkBorderSolid"
//     >
//       {/* Section Header */}
//       <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
//         <div>
//           <div className="flex items-center gap-2 mb-2">
//             <span className="w-3 h-3 rounded-full bg-pastelLavender dark:bg-darkLavender border border-borderSolid dark:border-darkBorderSolid" />
//             <span className="font-mono text-xs font-bold uppercase tracking-widest text-inkMuted dark:text-darkInkMuted">
//               01 // Profile & Identity
//             </span>
//           </div>
//           <h2 className="text-4xl sm:text-5xl md:text-6xl font-black font-sans tracking-tight text-ink dark:text-darkInk">
//             THE DEVELOPER BEHIND THE CANVAS.
//           </h2>
//         </div>
//         <p className="text-sm font-mono text-inkMuted dark:text-darkInkMuted max-w-xs">
//           Merging software rigor with creative graphic layout and tactile UX design.
//         </p>
//       </div>

//       {/* Asymmetric Editorial Grid */}
//       <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
//         {/* Left Column: Story Bio & Core Identity */}
//         <div className="lg:col-span-7 space-y-6">
//           <div className="p-6 sm:p-8 rounded-3xl bg-surface dark:bg-darkSurface border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid">
//             <h3 className="text-2xl font-serif font-bold text-ink dark:text-darkInk mb-4">
//               "Code is my medium; human experience is the outcome."
//             </h3>

//             <div className="space-y-4 text-inkMuted dark:text-darkInkMuted text-sm sm:text-base leading-relaxed">
//               <p>
//                 I am a final-year Computer Science & Engineering student with a deep obsession with how software feels to use. While most developers stop once the functionality passes unit tests, I obsess over the 
//                 <strong className="text-ink dark:text-darkInk font-semibold"> typography spacing</strong>, 
//                 the <strong className="text-ink dark:text-darkInk font-semibold">tactile response of a button</strong>, 
//                 and the <strong className="text-ink dark:text-darkInk font-semibold">purity of solid color systems</strong>.
//               </p>
//               <p>
//                 My approach rejects the ubiquitous blurry gradient trends. By leaning into solid pastels, disciplined typographic hierarchy, and intentional geometry, I craft digital products that feel both distinctly artistic and unapologetically modern.
//               </p>
//               <p>
//                 On the engineering side, I specialize in full-stack JavaScript architectures with 
//                 <span className="text-ink dark:text-darkInk font-bold"> Next.js</span>, 
//                 <span className="text-ink dark:text-darkInk font-bold"> React</span>, and 
//                 <span className="text-ink dark:text-darkInk font-bold"> MongoDB</span>. I design database schemas, optimize client-side rendering pipelines, and build tools that solve real human friction.
//               </p>
//             </div>

//             {/* Ethos Badges */}
//             <div className="mt-8 pt-6 border-t-2 border-borderSubtle dark:border-darkBorderSubtle grid grid-cols-1 sm:grid-cols-3 gap-4">
//               <div className="flex items-start gap-2.5">
//                 <Layers className="w-5 h-5 text-pastelPeach dark:text-darkTerracotta shrink-0 mt-0.5" />
//                 <div>
//                   <h4 className="text-xs font-bold text-ink dark:text-darkInk uppercase font-mono">Structure</h4>
//                   <p className="text-xs text-inkMuted dark:text-darkInkMuted">Disciplined component architecture.</p>
//                 </div>
//               </div>

//               <div className="flex items-start gap-2.5">
//                 <Cpu className="w-5 h-5 text-pastelBlue dark:text-darkBlue shrink-0 mt-0.5" />
//                 <div>
//                   <h4 className="text-xs font-bold text-ink dark:text-darkInk uppercase font-mono">Performance</h4>
//                   <p className="text-xs text-inkMuted dark:text-darkInkMuted">Sub-second loads, 60fps animations.</p>
//                 </div>
//               </div>

//               <div className="flex items-start gap-2.5">
//                 <Heart className="w-5 h-5 text-pastelLavender dark:text-darkLavender shrink-0 mt-0.5" />
//                 <div>
//                   <h4 className="text-xs font-bold text-ink dark:text-darkInk uppercase font-mono">Empathy</h4>
//                   <p className="text-xs text-inkMuted dark:text-darkInkMuted">Accessibility first (WCAG AAA).</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Right Column: 3 Pillars & Quick Highlights */}
//         <div className="lg:col-span-5 space-y-5">
//           {/* Card 1: What I Enjoy Building */}
//           <div className="p-6 rounded-2xl bg-pastelBlue/20 dark:bg-darkBlue/20 border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid-sm">
//             <h4 className="text-sm font-mono font-bold uppercase tracking-wider text-ink dark:text-darkInk mb-3 flex items-center gap-2">
//               <Compass className="w-4 h-4" />
//               What I Enjoy Building
//             </h4>
//             <ul className="space-y-2 text-xs sm:text-sm text-ink dark:text-darkInk">
//               <li className="flex items-center gap-2">
//                 <CheckCircle2 className="w-4 h-4 text-pastelSage dark:text-darkSage shrink-0" />
//                 <span>Interactive audiovisual web instruments & WebGL apps.</span>
//               </li>
//               <li className="flex items-center gap-2">
//                 <CheckCircle2 className="w-4 h-4 text-pastelSage dark:text-darkSage shrink-0" />
//                 <span>Accessible solid-color token design systems.</span>
//               </li>
//               <li className="flex items-center gap-2">
//                 <CheckCircle2 className="w-4 h-4 text-pastelSage dark:text-darkSage shrink-0" />
//                 <span>Full-stack developer productivity tools with MongoDB.</span>
//               </li>
//               <li className="flex items-center gap-2">
//                 <CheckCircle2 className="w-4 h-4 text-pastelSage dark:text-darkSage shrink-0" />
//                 <span>Creative editorial websites with narrative scroll storytelling.</span>
//               </li>
//             </ul>
//           </div>

//           {/* Card 2: Academic & Professional Goals */}
//           <div className="p-6 rounded-2xl bg-pastelSage/20 dark:bg-darkSage/20 border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid-sm">
//             <h4 className="text-sm font-mono font-bold uppercase tracking-wider text-ink dark:text-darkInk mb-2">
//               Career Direction
//             </h4>
//             <p className="text-xs sm:text-sm text-inkMuted dark:text-darkInkMuted leading-relaxed">
//               Targeting Full-Stack Software Engineering, Frontend Engineering, and Creative UI Engineering placements where visual design intuition and technical systems engineering are valued together.
//             </p>
//           </div>

//           {/* Card 3: Quick Stats */}
//           <div className="grid grid-cols-2 gap-4">
//             <div className="p-4 rounded-2xl bg-surface dark:bg-darkSurface border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid-sm text-center">
//               <span className="text-2xl font-black font-serif text-ink dark:text-darkInk">8.9</span>
//               <span className="block text-[11px] font-mono text-inkMuted dark:text-darkInkMuted mt-1">
//                 CGPA // NIT CSE
//               </span>
//             </div>
//             <div className="p-4 rounded-2xl bg-surface dark:bg-darkSurface border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid-sm text-center">
//               <span className="text-2xl font-black font-serif text-ink dark:text-darkInk">2026</span>
//               <span className="block text-[11px] font-mono text-inkMuted dark:text-darkInkMuted mt-1">
//                 Graduation Year
//               </span>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Guide Character in About Section (Medium, holding cozy coffee mug) */}
//       <GuideCharacter sectionId="about" />
//     </section>
//   );
// }



import React from 'react';
import GuideCharacter from '../guide/GuideCharacter';
import { Sparkles, Layers, Cpu, Heart, Compass, CheckCircle2 } from 'lucide-react';

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-24 px-5 sm:px-10 lg:px-16 2xl:px-20 max-w-[1600px] mx-auto border-t-2 border-borderSolid dark:border-darkBorderSolid"
      >
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-3 h-3 rounded-full bg-pastelLavender dark:bg-darkLavender border border-borderSolid dark:border-darkBorderSolid" />
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-inkMuted dark:text-darkInkMuted">
              01 // Profile & Identity
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black font-sans tracking-tight text-ink dark:text-darkInk">
            THE MIND BEHIND THE CODE.
          </h2>
        </div>
        <p className="text-sm font-mono text-inkMuted dark:text-darkInkMuted max-w-xs">
          Exploring technology, solving problems, and turning ideas into meaningful solutions.
        </p>
      </div>

      {/* Asymmetric Editorial Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

        {/* Left Column: Story Bio & Core Identity */}
        <div className="lg:col-span-7 space-y-6">
          <div className="p-6 sm:p-8 rounded-3xl bg-surface dark:bg-darkSurface border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid">

            <h3 className="text-2xl font-serif font-bold text-ink dark:text-darkInk mb-4">
              "Curiosity drives me; technology gives me the tools to create."
            </h3>

            <div className="space-y-4 text-inkMuted dark:text-darkInkMuted text-sm sm:text-base leading-relaxed">

              <p>
                I am a final-year Computer Science & Engineering student
                with a strong interest in exploring how technology can
                solve real-world problems. I enjoy understanding how
                things work, experimenting with different technologies,
                and turning ideas into practical solutions. For me,
                engineering goes beyond writing code — it's about
                <strong className="text-ink dark:text-darkInk font-semibold">
                  {' '}thinking logically, solving problems, and continuously learning.
                </strong>
              </p>

              <p>
                My interests span across software development, data,
                and emerging technologies. Whether it's building
                applications, working with databases, exploring
                machine learning, or understanding cloud infrastructure,
                I enjoy taking on challenges that push me to learn
                something new and expand my technical perspective.
              </p>

              <p>
                My technical experience includes
                <span className="text-ink dark:text-darkInk font-bold"> Java, Python, C, and SQL</span>,
                along with technologies such as
                <span className="text-ink dark:text-darkInk font-bold"> React, Next.js, Node.js, and MongoDB</span>.
                I have also explored
                <span className="text-ink dark:text-darkInk font-bold"> data analytics, machine learning, AWS, Docker, and CI/CD</span>
                through academic work and projects. I believe in learning
                by building, collaborating, and improving with every experience.
              </p>

            </div>

            {/* Ethos Badges */}
            <div className="mt-8 pt-6 border-t-2 border-borderSubtle dark:border-darkBorderSubtle grid grid-cols-1 sm:grid-cols-3 gap-4">

              <div className="flex items-start gap-2.5">
                <Layers className="w-5 h-5 text-pastelPeach dark:text-darkTerracotta shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-ink dark:text-darkInk uppercase font-mono">
                    Problem Solving
                  </h4>
                  <p className="text-xs text-inkMuted dark:text-darkInkMuted">
                    Breaking complex challenges into practical solutions.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Cpu className="w-5 h-5 text-pastelBlue dark:text-darkBlue shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-ink dark:text-darkInk uppercase font-mono">
                    Adaptability
                  </h4>
                  <p className="text-xs text-inkMuted dark:text-darkInkMuted">
                    Exploring technologies and learning by building.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Heart className="w-5 h-5 text-pastelLavender dark:text-darkLavender shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-ink dark:text-darkInk uppercase font-mono">
                    Impact
                  </h4>
                  <p className="text-xs text-inkMuted dark:text-darkInkMuted">
                    Creating solutions around real-world needs.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Right Column: 3 Pillars & Quick Highlights */}
        <div className="lg:col-span-5 space-y-5">

          {/* Card 1: Areas of Interest */}
          <div className="p-6 rounded-2xl bg-pastelBlue/20 dark:bg-darkBlue/20 border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid-sm">

            <h4 className="text-sm font-mono font-bold uppercase tracking-wider text-ink dark:text-darkInk mb-3 flex items-center gap-2">
              <Compass className="w-4 h-4" />
              Areas of Interest
            </h4>

            <ul className="space-y-2 text-xs sm:text-sm text-ink dark:text-darkInk">

              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-pastelSage dark:text-darkSage shrink-0" />
                <span>Software development & application engineering.</span>
              </li>

              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-pastelSage dark:text-darkSage shrink-0" />
                <span>Data analytics, visualization & machine learning.</span>
              </li>

              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-pastelSage dark:text-darkSage shrink-0" />
                <span>Cloud computing, DevOps & infrastructure.</span>
              </li>

              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-pastelSage dark:text-darkSage shrink-0" />
                <span>Frontend, backend & full-stack development.</span>
              </li>

            </ul>
          </div>

          {/* Card 2: Career Direction */}
          <div className="p-6 rounded-2xl bg-pastelSage/20 dark:bg-darkSage/20 border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid-sm">

            <h4 className="text-sm font-mono font-bold uppercase tracking-wider text-ink dark:text-darkInk mb-2">
              Career Direction
            </h4>

            <p className="text-xs sm:text-sm text-inkMuted dark:text-darkInkMuted leading-relaxed">
              Open to opportunities across software engineering,
              development, data analytics, cloud computing, and
              technology-driven roles where I can contribute,
              collaborate, and grow while solving meaningful problems.
            </p>

          </div>

          {/* Card 3: Quick Stats */}
          <div className="grid grid-cols-2 gap-4">

            <div className="p-4 rounded-2xl bg-surface dark:bg-darkSurface border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid-sm text-center">

              <span className="text-2xl font-black font-serif text-ink dark:text-darkInk">
                9.39
              </span>

              <span className="block text-[11px] font-mono text-inkMuted dark:text-darkInkMuted mt-1">
                CGPA // CSE
              </span>

            </div>

            <div className="p-4 rounded-2xl bg-surface dark:bg-darkSurface border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid-sm text-center">

              <span className="text-2xl font-black font-serif text-ink dark:text-darkInk">
                2027
              </span>

              <span className="block text-[11px] font-mono text-inkMuted dark:text-darkInkMuted mt-1">
                Graduation Year
              </span>

            </div>

          </div>
        </div>
      </div>

      {/* Guide Character in About Section */}
      <GuideCharacter sectionId="about" />
    </section>
  );
}
