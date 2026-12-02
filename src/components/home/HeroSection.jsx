// import React from 'react';
// import { motion } from 'framer-motion';
// import Button from '../ui/Button';
// import GuideCharacter from '../guide/GuideCharacter';
// import { ArrowDown, Code2, Palette, Sparkles, Terminal, FileText } from 'lucide-react';

// export default function HeroSection() {
//   return (
//     <section
//       id="hero"
//       className="relative min-h-[92vh] flex flex-col justify-center pt-28 sm:pt-32 pb-16 px-4 sm:px-8 max-w-7xl mx-auto overflow-hidden"
//     >
//       {/* Editorial Top Metadata Bar */}
//       <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b-2 border-borderSolid dark:border-darkBorderSolid">
//         <div className="flex items-center gap-2">
//           <span className="w-2.5 h-2.5 rounded-full bg-pastelSage dark:bg-darkSage border border-borderSolid dark:border-darkBorderSolid animate-ping" />
//           <span className="font-mono text-xs font-bold uppercase tracking-widest text-ink dark:text-darkInk">
//             Full-Stack Developer & UI/Web Designer
//           </span>
//         </div>
//         <div className="font-mono text-xs text-inkMuted dark:text-darkInkMuted hidden sm:block">
//           LOCATION: INDIA // AVAILABLE WORLDWIDE
//         </div>
//       </div>

//       {/* Main Editorial Typographic Canvas */}
//       <div className="relative z-10">
//         <div className="space-y-1 sm:space-y-2">
//           {/* Line 1: DESIGN */}
//           <div className="flex flex-wrap items-baseline gap-3 sm:gap-6">
//             <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter uppercase text-ink dark:text-darkInk font-sans leading-none">
//               DESIGN
//             </h1>
//             <span className="text-3xl sm:text-5xl md:text-7xl font-serif italic text-inkMuted dark:text-darkInkMuted">
//               ×
//             </span>
//             <div className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-pastelLavender dark:bg-darkLavender border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid-sm -rotate-2">
//               <Palette className="w-4 h-4 text-ink dark:text-darkInk" />
//               <span className="font-mono text-xs font-bold text-ink dark:text-darkInk">
//                 Tactile UI / Spatial Layouts
//               </span>
//             </div>
//           </div>

//           {/* Line 2: CODE */}
//           <div className="flex flex-wrap items-baseline gap-3 sm:gap-6">
//             <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter uppercase text-ink dark:text-darkInk font-sans leading-none">
//               CODE
//             </h1>
//             <span className="text-3xl sm:text-5xl md:text-7xl font-serif italic text-inkMuted dark:text-darkInkMuted">
//               ×
//             </span>
//             <div className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-pastelBlue dark:bg-darkBlue border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid-sm rotate-1">
//               <Terminal className="w-4 h-4 text-ink dark:text-darkInk" />
//               <span className="font-mono text-xs font-bold text-ink dark:text-darkInk">
//                 React • Next.js • MongoDB
//               </span>
//             </div>
//           </div>

//           {/* Line 3: CREATE */}
//           <div className="flex flex-wrap items-center gap-4">
//             <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter uppercase text-ink dark:text-darkInk font-sans leading-none">
//               CREATE.
//             </h1>
//             <span className="text-lg sm:text-2xl md:text-3xl font-serif italic text-inkMuted dark:text-darkInkMuted max-w-sm leading-tight pl-2">
//               "I don't just write code. I design experiences and turn them into living products."
//             </span>
//           </div>
//         </div>

//         {/* Narrative Subtitle & Call-to-Actions */}
//         <div className="mt-8 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
//           <div className="lg:col-span-7 space-y-6">
//             <p className="text-base sm:text-lg text-inkMuted dark:text-darkInkMuted max-w-xl leading-relaxed">
//               Hi, I'm <strong className="text-ink dark:text-darkInk font-bold">Samiksha Gaiki</strong>. 
//               Bridging the gap between creative visual direction and production-grade software engineering with zero gradients and maximum tactile polish.
//             </p>

//             <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
//               <Button href="#projects" variant="solid" size="lg" icon={ArrowDown}>
//                 Explore Work
//               </Button>
//               <Button href="#skills" variant="pastelBlue" size="lg" icon={Code2}>
//                 View Toolkit
//               </Button>
//               <Button href="/resume.pdf" target="_blank" rel="noopener noreferrer" variant="outline" size="lg" icon={FileText}>
//                 Download Resume
//               </Button>
//             </div>
//           </div>

//           {/* Quick Metrics / Philosophy Pill Block */}
//           <div className="lg:col-span-5 grid grid-cols-2 gap-3 sm:gap-4">
//             <div className="p-4 rounded-2xl bg-surface dark:bg-darkSurface border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid-sm">
//               <span className="font-mono text-xs font-bold text-inkMuted dark:text-darkInkMuted uppercase block mb-1">
//                 Visual Ethos
//               </span>
//               <span className="text-xl sm:text-2xl font-black text-ink dark:text-darkInk font-serif">
//                 0% Gradients
//               </span>
//               <p className="text-xs text-inkMuted dark:text-darkInkMuted mt-1">
//                 Pure solid contrast & typographic rhythm.
//               </p>
//             </div>

//             <div className="p-4 rounded-2xl bg-surface dark:bg-darkSurface border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid-sm">
//               <span className="font-mono text-xs font-bold text-inkMuted dark:text-darkInkMuted uppercase block mb-1">
//                 Stack Focus
//               </span>
//               <span className="text-xl sm:text-2xl font-black text-ink dark:text-darkInk font-serif">
//                 Next.js + Mongo
//               </span>
//               <p className="text-xs text-inkMuted dark:text-darkInkMuted mt-1">
//                 Full-stack reactive web applications.
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Hero Section Guide Character (Large, welcoming wave pose) */}
//       <GuideCharacter sectionId="hero" />
//     </section>
//   );
// }



import React from 'react';
import { motion } from 'framer-motion';
import Button from '../ui/Button';
import GuideCharacter from '../guide/GuideCharacter';
import {
  ArrowDown,
  Code2,
  Palette,
  Sparkles,
  Terminal,
  FileText
} from 'lucide-react';

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex flex-col justify-center pt-28 sm:pt-32 pb-16 px-5 sm:px-10 lg:px-16 2xl:px-20 max-w-[1600px] mx-auto overflow-hidden"
    >
      {/* Editorial Top Metadata Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b-2 border-borderSolid dark:border-darkBorderSolid">

        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-pastelSage dark:bg-darkSage border border-borderSolid dark:border-darkBorderSolid animate-ping" />

          <span className="font-mono text-xs font-bold uppercase tracking-widest text-ink dark:text-darkInk">
            Computer Science Engineer & Technology Enthusiast
          </span>
        </div>

        <div className="font-mono text-xs text-inkMuted dark:text-darkInkMuted hidden sm:block">
          BASED IN INDIA // OPEN TO OPPORTUNITIES
        </div>
      </div>

      {/* Main Editorial Typographic Canvas */}
      <div className="relative z-10">

        <div className="space-y-1 sm:space-y-2">

          {/* Line 1: THINK */}
          <div className="flex flex-wrap items-baseline gap-3 sm:gap-6">

            <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter uppercase text-ink dark:text-darkInk font-sans leading-none">
              THINK
            </h1>

            <span className="text-3xl sm:text-5xl md:text-7xl font-serif italic text-inkMuted dark:text-darkInkMuted">
              ×
            </span>

            <div className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-pastelLavender dark:bg-darkLavender border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid-sm -rotate-2">

              <Palette className="w-4 h-4 text-ink dark:text-darkInk" />

              <span className="font-mono text-xs font-bold text-ink dark:text-darkInk">
                Software • Data • Cloud
              </span>

            </div>
          </div>

          {/* Line 2: BUILD */}
          <div className="flex flex-wrap items-baseline gap-3 sm:gap-6">

            <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter uppercase text-ink dark:text-darkInk font-sans leading-none">
              BUILD
            </h1>

            <span className="text-3xl sm:text-5xl md:text-7xl font-serif italic text-inkMuted dark:text-darkInkMuted">
              ×
            </span>

            <div className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-pastelBlue dark:bg-darkBlue border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid-sm rotate-1">

              <Terminal className="w-4 h-4 text-ink dark:text-darkInk" />

              <span className="font-mono text-xs font-bold text-ink dark:text-darkInk">
                Java • Python • React
              </span>

            </div>
          </div>

          {/* Line 3: SOLVE */}
          <div className="flex flex-wrap items-center gap-4">

            <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter uppercase text-ink dark:text-darkInk font-sans leading-none">
              SOLVE.
            </h1>

            <span className="text-lg sm:text-2xl md:text-3xl font-serif italic text-inkMuted dark:text-darkInkMuted max-w-sm leading-tight pl-2">
              "Curious by nature. Driven by challenges. Inspired by what's possible with technology."
            </span>

          </div>
        </div>

        {/* Narrative Subtitle & Call-to-Actions */}
        <div className="mt-8 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">

          <div className="lg:col-span-7 space-y-6">

            <p className="text-base sm:text-lg text-inkMuted dark:text-darkInkMuted max-w-xl leading-relaxed">

              Hi, I'm{' '}
              <strong className="text-ink dark:text-darkInk font-bold">
                Samiksha Gaiki
              </strong>
              , a Computer Science & Engineering student who enjoys exploring technology and turning ideas into practical solutions. From developing applications and working with data to exploring machine learning and cloud technologies, I love learning, experimenting, and building things that make a difference.

            </p>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">

              <Button href="#projects" variant="solid" size="lg" icon={ArrowDown}>
                Explore Projects
              </Button>

              <Button href="#skills" variant="pastelBlue" size="lg" icon={Code2}>
                Explore Skills
              </Button>

              <Button
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
                size="lg"
                icon={FileText}
              >
                Download Resume
              </Button>

            </div>
          </div>

          {/* Academic & Professional Highlights */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-3 sm:gap-4">

            {/* Academic Performance */}
            <div className="p-4 rounded-2xl bg-surface dark:bg-darkSurface border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid-sm">

              <span className="font-mono text-xs font-bold text-inkMuted dark:text-darkInkMuted uppercase block mb-1">
                Academic Performance
              </span>

              <span className="text-xl sm:text-2xl font-black text-ink dark:text-darkInk font-serif">
                9.39 / 10
              </span>

              <p className="text-xs text-inkMuted dark:text-darkInkMuted mt-1">
                CGPA in Computer Science & Engineering.
              </p>

            </div>

            {/* Graduation */}
            <div className="p-4 rounded-2xl bg-surface dark:bg-darkSurface border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid-sm">

              <span className="font-mono text-xs font-bold text-inkMuted dark:text-darkInkMuted uppercase block mb-1">
                Graduation
              </span>

              <span className="text-xl sm:text-2xl font-black text-ink dark:text-darkInk font-serif">
                2027
              </span>

              <p className="text-xs text-inkMuted dark:text-darkInkMuted mt-1">
                B.Tech. Computer Science & Engineering.
              </p>

            </div>

          </div>
        </div>
      </div>

      {/* Hero Section Guide Character */}
      <GuideCharacter sectionId="hero" />

    </section>
  );
}
