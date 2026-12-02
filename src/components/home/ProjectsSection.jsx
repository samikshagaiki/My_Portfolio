// import React from 'react';
// import Link from 'next/link';
// import GuideCharacter from '../guide/GuideCharacter';
// import { defaultProjects } from '@/data/defaultProjects';
// import { ArrowRight, ExternalLink, Github, Eye, Sparkles, Layers, Terminal } from 'lucide-react';

// export default function ProjectsSection() {
//   const projects = defaultProjects;

//   return (
//     <section
//       id="projects"
//       className="relative py-24 px-4 sm:px-8 max-w-7xl mx-auto border-t-2 border-borderSolid dark:border-darkBorderSolid"
//     >
//       {/* Section Header */}
//       <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-4">
//         <div>
//           <div className="flex items-center gap-2 mb-2">
//             <span className="w-3 h-3 rounded-full bg-pastelPeach dark:bg-darkTerracotta border border-borderSolid dark:border-darkBorderSolid" />
//             <span className="font-mono text-xs font-bold uppercase tracking-widest text-inkMuted dark:text-darkInkMuted">
//               03 // Featured Case Studies
//             </span>
//           </div>
//           <h2 className="text-4xl sm:text-5xl md:text-6xl font-black font-sans tracking-tight text-ink dark:text-darkInk">
//             SELECTED WORKS.
//           </h2>
//         </div>
//         <p className="text-sm font-mono text-inkMuted dark:text-darkInkMuted max-w-xs">
//           Comprehensive case studies demonstrating full-stack engineering and deliberate interface design.
//         </p>
//       </div>

//       {/* Projects Showcase Stream */}
//       <div className="space-y-16">
//         {projects.map((project, index) => {
//           const isEven = index % 2 === 0;

//           return (
//             <article
//               key={project.id}
//               className="p-6 sm:p-10 rounded-3xl bg-surface dark:bg-darkSurface border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid hover:shadow-solid-lg transition-all"
//             >
//               <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
//                 {/* Visual Preview Frame */}
//                 <div className={`lg:col-span-6 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
//                   <Link href={`/projects/${project.slug}`} className="block group">
//                     <div className="relative rounded-2xl overflow-hidden border-2 border-borderSolid dark:border-darkBorderSolid bg-canvas dark:bg-darkCanvas shadow-solid-sm group-hover:shadow-solid transition-all">
//                       {/* Image Preview */}
//                       {/* eslint-disable-next-line @next/next/no-img-element */}
//                       <img
//                         src={project.image}
//                         alt={`${project.title} Preview`}
//                         className="w-full h-auto object-cover transform group-hover:scale-[1.02] transition-transform duration-300"
//                       />

//                       {/* Overlay Tag */}
//                       <div className="absolute top-3 left-3 px-3 py-1 rounded-md bg-canvas dark:bg-darkCanvas border-2 border-borderSolid dark:border-darkBorderSolid text-xs font-mono font-bold text-ink dark:text-darkInk">
//                         0{index + 1} // {project.category}
//                       </div>

//                       {/* Hover Indicator */}
//                       <div className="absolute inset-0 bg-ink/10 dark:bg-darkCanvas/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
//                         <span className="px-4 py-2 rounded-xl bg-pastelButter dark:bg-darkGold text-ink font-bold text-xs border-2 border-borderSolid shadow-solid-sm">
//                           Read Case Study →
//                         </span>
//                       </div>
//                     </div>
//                   </Link>
//                 </div>

//                 {/* Content Narrative */}
//                 <div className={`lg:col-span-6 space-y-5 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
//                   <div>
//                     <span className="text-xs font-mono font-bold uppercase tracking-wider text-inkMuted dark:text-darkInkMuted">
//                       {project.timeline} • {project.role}
//                     </span>
//                     <h3 className="text-3xl sm:text-4xl font-black font-sans tracking-tight text-ink dark:text-darkInk mt-1">
//                       {project.title}
//                     </h3>
//                   </div>

//                   <p className="text-sm sm:text-base text-inkMuted dark:text-darkInkMuted leading-relaxed">
//                     {project.tagline}
//                   </p>

//                   {/* Design & Dev Highlights */}
//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
//                     <div className="p-3 rounded-xl bg-canvas dark:bg-darkCanvas border border-borderSolid dark:border-darkBorderSolid">
//                       <span className="text-[10px] font-mono font-bold uppercase text-inkMuted dark:text-darkInkMuted flex items-center gap-1.5 mb-1">
//                         <Layers className="w-3 h-3 text-pastelPeach dark:text-darkTerracotta" />
//                         Design Highlight
//                       </span>
//                       <p className="text-xs text-ink dark:text-darkInk line-clamp-2">
//                         {project.design.philosophy}
//                       </p>
//                     </div>

//                     <div className="p-3 rounded-xl bg-canvas dark:bg-darkCanvas border border-borderSolid dark:border-darkBorderSolid">
//                       <span className="text-[10px] font-mono font-bold uppercase text-inkMuted dark:text-darkInkMuted flex items-center gap-1.5 mb-1">
//                         <Terminal className="w-3 h-3 text-pastelBlue dark:text-darkBlue" />
//                         Dev Architecture
//                       </span>
//                       <p className="text-xs text-ink dark:text-darkInk line-clamp-2">
//                         {project.development.architecture}
//                       </p>
//                     </div>
//                   </div>

//                   {/* Tech stack chips */}
//                   <div className="flex flex-wrap gap-1.5 pt-1">
//                     {project.technologies.slice(0, 6).map((tech) => (
//                       <span
//                         key={tech}
//                         className="px-2.5 py-1 text-xs font-mono font-medium rounded-lg bg-canvas dark:bg-darkCanvas text-ink dark:text-darkInk border border-borderSubtle dark:border-darkBorderSubtle"
//                       >
//                         {tech}
//                       </span>
//                     ))}
//                   </div>

//                   {/* Action Buttons */}
//                   <div className="flex flex-wrap items-center gap-3 pt-3">
//                     <Link
//                       href={`/projects/${project.slug}`}
//                       className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-ink text-canvas dark:bg-darkInk dark:text-darkCanvas border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid-sm text-xs sm:text-sm font-bold tracking-wide tactile-btn"
//                     >
//                       <span>Read Case Study</span>
//                       <ArrowRight className="w-4 h-4" />
//                     </Link>

//                     {project.liveUrl && (
//                       <a
//                         href={project.liveUrl}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-surface dark:bg-darkSurface text-ink dark:text-darkInk border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid-sm text-xs font-bold tactile-btn"
//                         title="Live Demo"
//                       >
//                         <ExternalLink className="w-4 h-4" />
//                         <span>Live</span>
//                       </a>
//                     )}

//                     {project.githubUrl && (
//                       <a
//                         href={project.githubUrl}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-surface dark:bg-darkSurface text-ink dark:text-darkInk border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid-sm text-xs font-bold tactile-btn"
//                         title="GitHub Repository"
//                       >
//                         <Github className="w-4 h-4" />
//                         <span>Source</span>
//                       </a>
//                     )}
//                   </div>
//                 </div>
//               </div>
//             </article>
//           );
//         })}
//       </div>

//       {/* Guide Character in Projects Section (Medium, sitting with laptop) */}
//       <GuideCharacter sectionId="projects" />
//     </section>
//   );
// }



import React from 'react';
import Link from 'next/link';
import GuideCharacter from '../guide/GuideCharacter';
import { defaultProjects } from '@/data/defaultProjects';
import { ArrowRight, ExternalLink, Github, Layers, Terminal } from 'lucide-react';

export default function ProjectsSection() {
  const projects = defaultProjects;

  return (
    <section
      id="projects"
      className="relative py-24 px-5 sm:px-10 lg:px-16 2xl:px-20 max-w-[1600px] mx-auto border-t-2 border-borderSolid dark:border-darkBorderSolid"
    >
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-3 h-3 rounded-full bg-pastelPeach dark:bg-darkTerracotta border border-borderSolid dark:border-darkBorderSolid" />
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-inkMuted dark:text-darkInkMuted">
              03 // Projects & Development
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black font-sans tracking-tight text-ink dark:text-darkInk">
            THINGS I'VE BUILT.
          </h2>
        </div>
        <p className="text-sm font-mono text-inkMuted dark:text-darkInkMuted max-w-xs">
          A collection of academic, personal, and internship projects exploring software development, data, machine learning, and technology.
        </p>
      </div>

      {/* Projects Showcase Stream */}
      <div className="space-y-16">
        {projects.map((project, index) => {
          const isEven = index % 2 === 0;

          return (
            <article
              key={project.id}
              className="p-6 sm:p-10 rounded-3xl bg-surface dark:bg-darkSurface border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid hover:shadow-solid-lg transition-all"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Visual Preview Frame */}
                <div className={`lg:col-span-6 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                  <Link href={`/projects/${project.slug}`} className="block group">
                    <div className="relative rounded-2xl overflow-hidden border-2 border-borderSolid dark:border-darkBorderSolid bg-canvas dark:bg-darkCanvas shadow-solid-sm group-hover:shadow-solid transition-all">
                      {/* Image Preview */}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={project.image}
                        alt={`${project.title} Preview`}
                        className="w-full h-auto object-cover transform group-hover:scale-[1.02] transition-transform duration-300"
                      />

                      {/* Overlay Tag */}
                      <div className="absolute top-3 left-3 px-3 py-1 rounded-md bg-canvas dark:bg-darkCanvas border-2 border-borderSolid dark:border-darkBorderSolid text-xs font-mono font-bold text-ink dark:text-darkInk">
                        0{index + 1} // {project.category}
                      </div>

                      {/* Hover Indicator */}
                      <div className="absolute inset-0 bg-ink/10 dark:bg-darkCanvas/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                        <span className="px-4 py-2 rounded-xl bg-pastelButter dark:bg-darkGold text-ink font-bold text-xs border-2 border-borderSolid shadow-solid-sm">
                          Read Project Details →
                        </span>
                      </div>
                    </div>
                  </Link>
                </div>

                {/* Content Narrative */}
                <div className={`lg:col-span-6 space-y-5 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div>
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-inkMuted dark:text-darkInkMuted">
                      {project.timeline} • {project.role}
                    </span>
                    <h3 className="text-3xl sm:text-4xl font-black font-sans tracking-tight text-ink dark:text-darkInk mt-1">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-sm sm:text-base text-inkMuted dark:text-darkInkMuted leading-relaxed">
                    {project.shortDescription}
                  </p>

                  {/* Project Highlights */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    <div className="p-3 rounded-xl bg-canvas dark:bg-darkCanvas border border-borderSolid dark:border-darkBorderSolid">
                      <span className="text-[10px] font-mono font-bold uppercase text-inkMuted dark:text-darkInkMuted flex items-center gap-1.5 mb-1">
                        <Layers className="w-3 h-3 text-pastelPeach dark:text-darkTerracotta" />
                        Project Focus
                      </span>
                      <p className="text-xs text-ink dark:text-darkInk line-clamp-2">
                        {project.focus}
                      </p>
                    </div>

                    <div className="p-3 rounded-xl bg-canvas dark:bg-darkCanvas border border-borderSolid dark:border-darkBorderSolid">
                      <span className="text-[10px] font-mono font-bold uppercase text-inkMuted dark:text-darkInkMuted flex items-center gap-1.5 mb-1">
                        <Terminal className="w-3 h-3 text-pastelBlue dark:text-darkBlue" />
                        Technical Approach
                      </span>
                      <p className="text-xs text-ink dark:text-darkInk line-clamp-2">
                        {project.technicalApproach}
                      </p>
                    </div>
                  </div>

                  {/* Tech stack chips */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.technologies.slice(0, 6).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 text-xs font-mono font-medium rounded-lg bg-canvas dark:bg-darkCanvas text-ink dark:text-darkInk border border-borderSubtle dark:border-darkBorderSubtle"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center gap-3 pt-3">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-ink text-canvas dark:bg-darkInk dark:text-darkCanvas border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid-sm text-xs sm:text-sm font-bold tracking-wide tactile-btn"
                    >
                      <span>Read Project Details</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-surface dark:bg-darkSurface text-ink dark:text-darkInk border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid-sm text-xs font-bold tactile-btn"
                        title="Live Demo"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Live</span>
                      </a>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-surface dark:bg-darkSurface text-ink dark:text-darkInk border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid-sm text-xs font-bold tactile-btn"
                        title="GitHub Repository"
                      >
                        <Github className="w-4 h-4" />
                        <span>Source</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Guide Character */}
      <GuideCharacter sectionId="projects" />
    </section>
  );
}
