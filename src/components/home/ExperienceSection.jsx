// import React from 'react';
// import GuideCharacter from '../guide/GuideCharacter';
// import { defaultExperience, defaultEducation } from '@/data/defaultExperience';
// import { Briefcase, GraduationCap, Calendar, MapPin, Award, CheckCircle } from 'lucide-react';

// export default function ExperienceSection() {
//   return (
//     <section
//       id="experience"
//       className="relative py-24 px-4 sm:px-8 max-w-7xl mx-auto border-t-2 border-borderSolid dark:border-darkBorderSolid"
//     >
//       {/* Section Header */}
//       <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-4">
//         <div>
//           <div className="flex items-center gap-2 mb-2">
//             <span className="w-3 h-3 rounded-full bg-pastelBlue dark:bg-darkBlue border border-borderSolid dark:border-darkBorderSolid" />
//             <span className="font-mono text-xs font-bold uppercase tracking-widest text-inkMuted dark:text-darkInkMuted">
//               05 // Trajectory & Background
//             </span>
//           </div>
//           <h2 className="text-4xl sm:text-5xl md:text-6xl font-black font-sans tracking-tight text-ink dark:text-darkInk">
//             EXPERIENCE & EDUCATION.
//           </h2>
//         </div>
//         <p className="text-sm font-mono text-inkMuted dark:text-darkInkMuted max-w-xs">
//           Demonstrated engineering track record across industry internships and academic excellence.
//         </p>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
//         {/* Work Experience Timeline (7 Cols) */}
//         <div className="lg:col-span-7 space-y-6">
//           <div className="flex items-center gap-2 pb-2">
//             <Briefcase className="w-5 h-5 text-ink dark:text-darkInk" />
//             <h3 className="font-serif font-bold text-xl text-ink dark:text-darkInk">
//               Industry Experience
//             </h3>
//           </div>

//           <div className="space-y-6 relative border-l-2 border-borderSolid dark:border-darkBorderSolid ml-3 pl-6 sm:pl-8">
//             {defaultExperience.map((item, idx) => (
//               <div
//                 key={idx}
//                 className="relative p-6 rounded-2xl bg-surface dark:bg-darkSurface border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid-sm"
//               >
//                 {/* Timeline solid bullet */}
//                 <div
//                   className="absolute -left-[35px] sm:-left-[43px] top-6 w-5 h-5 rounded-full border-2 border-borderSolid dark:border-darkBorderSolid"
//                   style={{ backgroundColor: item.accent }}
//                 />

//                 <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
//                   <span
//                     className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase text-ink border border-borderSolid"
//                     style={{ backgroundColor: item.accent }}
//                   >
//                     {item.type}
//                   </span>
//                   <div className="flex items-center gap-1.5 text-xs font-mono text-inkMuted dark:text-darkInkMuted">
//                     <Calendar className="w-3.5 h-3.5" />
//                     <span>{item.period}</span>
//                   </div>
//                 </div>

//                 <h4 className="text-lg font-bold font-sans text-ink dark:text-darkInk">
//                   {item.role}
//                 </h4>

//                 <div className="flex items-center gap-2 text-xs font-mono font-semibold text-inkMuted dark:text-darkInkMuted mb-3">
//                   <span>{item.company}</span>
//                   <span>•</span>
//                   <span className="flex items-center gap-1">
//                     <MapPin className="w-3 h-3" />
//                     {item.location}
//                   </span>
//                 </div>

//                 <p className="text-xs sm:text-sm text-inkMuted dark:text-darkInkMuted leading-relaxed mb-4">
//                   {item.description}
//                 </p>

//                 {/* Achievements bullet list */}
//                 <ul className="space-y-2 mb-4">
//                   {item.achievements.map((ach, i) => (
//                     <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-ink dark:text-darkInk">
//                       <CheckCircle className="w-4 h-4 text-pastelSage dark:text-darkSage shrink-0 mt-0.5" />
//                       <span>{ach}</span>
//                     </li>
//                   ))}
//                 </ul>

//                 {/* Tech chips */}
//                 <div className="flex flex-wrap gap-1.5 pt-2 border-t border-borderSubtle dark:border-darkBorderSubtle">
//                   {item.technologies.map((t) => (
//                     <span
//                       key={t}
//                       className="px-2 py-0.5 text-[11px] font-mono rounded bg-canvas dark:bg-darkCanvas text-ink dark:text-darkInk border border-borderSubtle dark:border-darkBorderSubtle"
//                     >
//                       {t}
//                     </span>
//                   ))}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Education & Academic Rigor (5 Cols) */}
//         <div className="lg:col-span-5 space-y-6">
//           <div className="flex items-center gap-2 pb-2">
//             <GraduationCap className="w-5 h-5 text-ink dark:text-darkInk" />
//             <h3 className="font-serif font-bold text-xl text-ink dark:text-darkInk">
//               Education
//             </h3>
//           </div>

//           <div className="p-6 sm:p-8 rounded-3xl bg-surface dark:bg-darkSurface border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid space-y-6">
//             <div>
//               <span className="px-3 py-1 rounded text-[11px] font-mono font-bold uppercase bg-pastelPeach dark:bg-darkTerracotta text-ink border border-borderSolid">
//                 {defaultEducation.status}
//               </span>
//               <h4 className="text-xl font-bold font-sans text-ink dark:text-darkInk mt-3">
//                 {defaultEducation.degree}
//               </h4>
//               <p className="text-xs font-mono font-semibold text-inkMuted dark:text-darkInkMuted mt-1">
//                 {defaultEducation.institution} • {defaultEducation.period}
//               </p>
//             </div>

//             {/* GPA Callout */}
//             <div className="p-4 rounded-2xl bg-canvas dark:bg-darkCanvas border-2 border-borderSolid dark:border-darkBorderSolid flex items-center justify-between">
//               <div>
//                 <span className="text-[10px] font-mono font-bold uppercase text-inkMuted dark:text-darkInkMuted">
//                   Academic Cumulative Score
//                 </span>
//                 <p className="text-2xl font-black font-serif text-ink dark:text-darkInk">
//                   {defaultEducation.gpa}
//                 </p>
//               </div>
//               <Award className="w-8 h-8 text-pastelButter dark:text-darkGold" />
//             </div>

//             {/* Relevant Coursework */}
//             <div>
//               <h5 className="text-xs font-mono font-bold uppercase text-inkMuted dark:text-darkInkMuted mb-2">
//                 Key Computer Science Coursework
//               </h5>
//               <div className="flex flex-wrap gap-1.5">
//                 {defaultEducation.coursework.map((course) => (
//                   <span
//                     key={course}
//                     className="px-2.5 py-1 text-xs font-medium rounded-lg bg-canvas dark:bg-darkCanvas text-ink dark:text-darkInk border border-borderSubtle dark:border-darkBorderSubtle"
//                   >
//                     {course}
//                   </span>
//                 ))}
//               </div>
//             </div>

//             {/* Academic Highlights */}
//             <div className="pt-4 border-t border-borderSubtle dark:border-darkBorderSubtle">
//               <h5 className="text-xs font-mono font-bold uppercase text-inkMuted dark:text-darkInkMuted mb-2">
//                 Honors & Leadership
//               </h5>
//               <ul className="space-y-1.5 text-xs text-ink dark:text-darkInk">
//                 {defaultEducation.highlights.map((h, idx) => (
//                   <li key={idx} className="flex items-center gap-2">
//                     <span className="w-1.5 h-1.5 rounded-full bg-pastelPeach dark:bg-darkTerracotta border border-borderSolid" />
//                     <span>{h}</span>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Guide Character in Experience Section */}
//       <GuideCharacter sectionId="experience" />
//     </section>
//   );
// }



import React from 'react';
import GuideCharacter from '../guide/GuideCharacter';
import { defaultExperience, defaultEducation } from '@/data/defaultExperience';
import {
  Briefcase,
  GraduationCap,
  Calendar,
  MapPin,
  Award,
  CheckCircle
} from 'lucide-react';

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative py-24 px-5 sm:px-10 lg:px-16 2xl:px-20 max-w-[1600px] mx-auto border-t-2 border-borderSolid dark:border-darkBorderSolid"
    >
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-3 h-3 rounded-full bg-pastelBlue dark:bg-darkBlue border border-borderSolid dark:border-darkBorderSolid" />
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-inkMuted dark:text-darkInkMuted">
              05 // Experience & Background
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black font-sans tracking-tight text-ink dark:text-darkInk">
            EXPERIENCE & EDUCATION.
          </h2>
        </div>

        <p className="text-sm font-mono text-inkMuted dark:text-darkInkMuted max-w-xs">
          My academic journey and hands-on experience applying technology to solve real-world problems.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

        {/* Work Experience Timeline (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">

          <div className="flex items-center gap-2 pb-2">
            <Briefcase className="w-5 h-5 text-ink dark:text-darkInk" />

            <h3 className="font-serif font-bold text-xl text-ink dark:text-darkInk">
              Internship Experience
            </h3>
          </div>

          <div className="space-y-6 relative border-l-2 border-borderSolid dark:border-darkBorderSolid ml-3 pl-6 sm:pl-8">

            {defaultExperience.map((item, idx) => (
              <div
                key={idx}
                className="relative p-6 rounded-2xl bg-surface dark:bg-darkSurface border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid-sm"
              >

                {/* Timeline Bullet */}
                <div
                  className="absolute -left-[35px] sm:-left-[43px] top-6 w-5 h-5 rounded-full border-2 border-borderSolid dark:border-darkBorderSolid"
                  style={{ backgroundColor: item.accent }}
                />

                {/* Internship Type & Duration */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">

                  <span
                    className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase text-ink border border-borderSolid"
                    style={{ backgroundColor: item.accent }}
                  >
                    {item.type}
                  </span>

                  <div className="flex items-center gap-1.5 text-xs font-mono text-inkMuted dark:text-darkInkMuted">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{item.period}</span>
                  </div>
                </div>

                {/* Role */}
                <h4 className="text-lg font-bold font-sans text-ink dark:text-darkInk">
                  {item.role}
                </h4>

                {/* Organization & Location */}
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono font-semibold text-inkMuted dark:text-darkInkMuted mb-3">

                  <span>{item.company}</span>

                  {item.location && (
                    <>
                      <span>•</span>

                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {item.location}
                      </span>
                    </>
                  )}
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-inkMuted dark:text-darkInkMuted leading-relaxed mb-4">
                  {item.description}
                </p>

                {/* Responsibilities & Achievements */}
                <ul className="space-y-2 mb-4">
                  {item.achievements.map((ach, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-xs sm:text-sm text-ink dark:text-darkInk"
                    >
                      <CheckCircle className="w-4 h-4 text-pastelSage dark:text-darkSage shrink-0 mt-0.5" />
                      <span>{ach}</span>
                    </li>
                  ))}
                </ul>

                {/* Technologies */}
                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-borderSubtle dark:border-darkBorderSubtle">

                  {item.technologies.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 text-[11px] font-mono rounded bg-canvas dark:bg-darkCanvas text-ink dark:text-darkInk border border-borderSubtle dark:border-darkBorderSubtle"
                    >
                      {t}
                    </span>
                  ))}

                </div>
              </div>
            ))}

          </div>
        </div>

        {/* Education & Academic Background (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">

          <div className="flex items-center gap-2 pb-2">
            <GraduationCap className="w-5 h-5 text-ink dark:text-darkInk" />

            <h3 className="font-serif font-bold text-xl text-ink dark:text-darkInk">
              Education
            </h3>
          </div>

          <div className="p-6 sm:p-8 rounded-3xl bg-surface dark:bg-darkSurface border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid space-y-6">

            {/* Degree Details */}
            <div>

              <span className="px-3 py-1 rounded text-[11px] font-mono font-bold uppercase bg-pastelPeach dark:bg-darkTerracotta text-ink border border-borderSolid">
                {defaultEducation.status}
              </span>

              <h4 className="text-xl font-bold font-sans text-ink dark:text-darkInk mt-3">
                {defaultEducation.degree}
              </h4>

              <p className="text-xs font-mono font-semibold text-inkMuted dark:text-darkInkMuted mt-1">
                {defaultEducation.institution} • {defaultEducation.period}
              </p>

            </div>

            {/* CGPA */}
            <div className="p-4 rounded-2xl bg-canvas dark:bg-darkCanvas border-2 border-borderSolid dark:border-darkBorderSolid flex items-center justify-between">

              <div>
                <span className="text-[10px] font-mono font-bold uppercase text-inkMuted dark:text-darkInkMuted">
                  Academic Cumulative Score
                </span>

                <p className="text-2xl font-black font-serif text-ink dark:text-darkInk">
                  {defaultEducation.gpa}
                </p>
              </div>

              <Award className="w-8 h-8 text-pastelButter dark:text-darkGold" />

            </div>

            {/* Relevant Coursework */}
            <div>

              <h5 className="text-xs font-mono font-bold uppercase text-inkMuted dark:text-darkInkMuted mb-2">
                Key Computer Science Coursework
              </h5>

              <div className="flex flex-wrap gap-1.5">

                {defaultEducation.coursework.map((course) => (
                  <span
                    key={course}
                    className="px-2.5 py-1 text-xs font-medium rounded-lg bg-canvas dark:bg-darkCanvas text-ink dark:text-darkInk border border-borderSubtle dark:border-darkBorderSubtle"
                  >
                    {course}
                  </span>
                ))}

              </div>
            </div>

            {/* Academic Highlights */}
            {defaultEducation.highlights.length > 0 && (
              <div className="pt-4 border-t border-borderSubtle dark:border-darkBorderSubtle">

                <h5 className="text-xs font-mono font-bold uppercase text-inkMuted dark:text-darkInkMuted mb-2">
                  Academic & Campus Involvement
                </h5>

                <ul className="space-y-1.5 text-xs text-ink dark:text-darkInk">

                  {defaultEducation.highlights.map((h, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-pastelPeach dark:bg-darkTerracotta border border-borderSolid" />
                      <span>{h}</span>
                    </li>
                  ))}

                </ul>
              </div>
            )}

          </div>
        </div>
      </div>

      {/* Guide Character */}
      <GuideCharacter sectionId="experience" />

    </section>
  );
}
