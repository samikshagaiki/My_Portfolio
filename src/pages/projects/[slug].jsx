
import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import GuideSummoner from '@/components/guide/GuideSummoner';
import { defaultProjects } from '@/data/defaultProjects';
import { getDb } from '@/lib/mongodb';
import {
  ArrowLeft,
  ExternalLink,
  Github,
  Lightbulb,
  Target,
  Workflow,
  Layers,
  Code2,
  CheckCircle2,
  Trophy,
  BookOpen,
  ArrowRight,
  AlertTriangle,
  Database,
  ChevronRight,
} from 'lucide-react';

function SectionHeading({ number, label, icon: Icon }) {
  return (
    <div className="flex items-center gap-2">
      {Icon && <Icon className="w-5 h-5 text-pastelBlue dark:text-darkBlue" />}
      <span className="text-xs font-mono font-bold uppercase tracking-wider text-inkMuted dark:text-darkInkMuted">
        {number} // {label}
      </span>
    </div>
  );
}

export default function ProjectCaseStudyPage({ project, nextProject }) {
  if (!project) {
    return (
      <div className="min-h-screen bg-canvas dark:bg-darkCanvas text-ink dark:text-darkInk flex flex-col items-center justify-center p-6">
        <h1 className="text-3xl font-bold font-serif mb-4">
          Project Not Found
        </h1>
        <Link
          href="/#projects"
          className="px-5 py-2.5 rounded-xl bg-ink text-canvas font-bold"
        >
          ← Back to Projects
        </Link>
      </div>
    );
  }

  const implementation = project.implementation || {};
  const components = implementation.components || [];
  const technologyDecisions = implementation.technologyDecisions || [];
  const workflow = project.workflow || [];
  const features = project.features || [];
  const metrics = project.metrics || [];
  const challenges = project.challenges || [];
  const results = project.results || [];
  const futureScope = project.futureScope || [];

  return (
    <div className="min-h-screen bg-canvas dark:bg-darkCanvas text-ink dark:text-darkInk selection:bg-pastelButter dark:selection:bg-darkGold selection:text-ink">
      <Head>
        <title>{project.title} — Project Case Study | Samiksha Gaiki</title>
        <meta
          name="description"
          content={project.shortDescription}
        />
      </Head>

      <Navbar />

      <main className="pt-28 sm:pt-36 pb-20 px-5 sm:px-10 lg:px-16 2xl:px-20 max-w-[1600px] mx-auto space-y-16">

        {/* Back Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-ink dark:text-darkInk hover:text-inkMuted dark:hover:text-darkInkMuted transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Projects</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <span
              className="px-3 py-1 rounded-md text-xs font-mono font-bold uppercase text-ink border border-borderSolid dark:border-darkBorderSolid"
              style={{ backgroundColor: project.accentColor }}
            >
              {project.category}
            </span>

            {project.status && (
              <span className="px-3 py-1 rounded-md text-xs font-mono font-bold uppercase bg-surface dark:bg-darkSurface border border-borderSolid dark:border-darkBorderSolid text-ink dark:text-darkInk">
                {project.status}
              </span>
            )}
          </div>
        </div>

        {/* 01 — Project Overview */}
        <header className="space-y-7">
          <div className="space-y-4">
            <p className="text-xs font-mono font-bold uppercase tracking-widest text-inkMuted dark:text-darkInkMuted">
              PROJECT CASE STUDY / {project.category}
            </p>

            <h1 className="text-4xl sm:text-6xl md:text-7xl font-black font-sans tracking-tight text-ink dark:text-darkInk leading-none">
              {project.title}
            </h1>

            <p className="text-xl sm:text-2xl font-serif text-inkMuted dark:text-darkInkMuted max-w-4xl leading-snug">
              {project.tagline}
            </p>

            <p className="text-sm sm:text-base text-inkMuted dark:text-darkInkMuted leading-relaxed max-w-4xl">
              {project.overview || project.shortDescription}
            </p>
          </div>

          {/* Project Metadata */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-2xl bg-surface dark:bg-darkSurface border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid-sm text-xs font-mono">
            <div>
              <span className="text-inkMuted dark:text-darkInkMuted uppercase block text-[10px] mb-1">
                Role
              </span>
              <strong className="text-ink dark:text-darkInk">
                {project.role}
              </strong>
            </div>

            <div>
              <span className="text-inkMuted dark:text-darkInkMuted uppercase block text-[10px] mb-1">
                Timeline
              </span>
              <strong className="text-ink dark:text-darkInk">
                {project.timeline}
              </strong>
            </div>

            <div>
              <span className="text-inkMuted dark:text-darkInkMuted uppercase block text-[10px] mb-1">
                Project Type
              </span>
              <strong className="text-ink dark:text-darkInk">
                {project.category}
              </strong>
            </div>

            <div>
              <span className="text-inkMuted dark:text-darkInkMuted uppercase block text-[10px] mb-1">
                Current Status
              </span>
              <strong className="text-ink dark:text-darkInk">
                {project.status || 'Project'}
              </strong>
            </div>
          </div>

          {/* Project Links */}
          <div className="flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-ink text-canvas dark:bg-darkInk dark:text-darkCanvas border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid-sm text-xs font-bold tactile-btn"
              >
                <span>View Live Project</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-surface dark:bg-darkSurface text-ink dark:text-darkInk border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid-sm text-xs font-bold tactile-btn"
              >
                <Github className="w-3.5 h-3.5" />
                <span>Source Repository</span>
              </a>
            )}
          </div>
        </header>

        {/* Project Preview */}
        {project.image && (
          <div className="rounded-3xl overflow-hidden border-2 border-borderSolid dark:border-darkBorderSolid bg-surface dark:bg-darkSurface shadow-solid">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.image}
              alt={`${project.title} project preview`}
              className="w-full h-auto object-cover"
            />
          </div>
        )}

        {/* 02 — Motivation and Problem */}
        <section className="space-y-6">
          <SectionHeading
            number="01"
            label="Context & Problem"
            icon={Lightbulb}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 sm:p-8 rounded-3xl bg-surface dark:bg-darkSurface border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid-sm space-y-4">
              <span className="text-[10px] font-mono font-bold uppercase text-pastelButter dark:text-darkGold">
                The motivation
              </span>

              <h3 className="text-2xl font-bold font-serif text-ink dark:text-darkInk">
                Where the idea started
              </h3>

              <p className="text-sm text-inkMuted dark:text-darkInkMuted leading-relaxed">
                {project.motivation || project.inspiration}
              </p>
            </div>

            <div className="p-6 sm:p-8 rounded-3xl bg-surface dark:bg-darkSurface border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid-sm space-y-4">
              <span className="text-[10px] font-mono font-bold uppercase text-pastelPeach dark:text-darkTerracotta">
                The problem
              </span>

              <h3 className="text-2xl font-bold font-serif text-ink dark:text-darkInk">
                What needed to be addressed
              </h3>

              <p className="text-sm text-inkMuted dark:text-darkInkMuted leading-relaxed">
                {project.problem}
              </p>
            </div>
          </div>
        </section>

        {/* 03 — Proposed Solution */}
        <section className="p-7 sm:p-9 rounded-3xl bg-pastelButter/40 dark:bg-darkGold/10 border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid space-y-4">
          <SectionHeading
            number="02"
            label="Proposed Solution"
            icon={Target}
          />

          <h3 className="text-2xl sm:text-3xl font-bold font-serif text-ink dark:text-darkInk">
            The approach I took
          </h3>

          <p className="text-sm sm:text-base text-ink dark:text-darkInk leading-relaxed max-w-5xl">
            {project.solution || project.idea}
          </p>
        </section>

        {/* 04 — How the Project Works */}
        {workflow.length > 0 && (
          <section className="space-y-7">
            <SectionHeading
              number="03"
              label="System Workflow"
              icon={Workflow}
            />

            <div>
              <h3 className="text-2xl sm:text-3xl font-bold font-serif text-ink dark:text-darkInk">
                How the system works
              </h3>

              <p className="text-sm text-inkMuted dark:text-darkInkMuted mt-2">
                A walkthrough of the main stages and how they fit together.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {workflow.map((step, index) => (
                <div
                  key={step.title}
                  className="relative p-5 sm:p-6 rounded-2xl bg-surface dark:bg-darkSurface border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid-sm"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono font-bold text-inkMuted dark:text-darkInkMuted">
                      STEP {String(index + 1).padStart(2, '0')}
                    </span>

                    <ChevronRight className="w-4 h-4 text-pastelBlue dark:text-darkBlue" />
                  </div>

                  <h4 className="text-lg font-bold text-ink dark:text-darkInk mb-2">
                    {step.title}
                  </h4>

                  <p className="text-sm text-inkMuted dark:text-darkInkMuted leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 05 — Key Features */}
        {features.length > 0 && (
          <section className="space-y-6">
            <SectionHeading
              number="04"
              label="Features & Capabilities"
              icon={CheckCircle2}
            />

            <div>
              <h3 className="text-2xl sm:text-3xl font-bold font-serif text-ink dark:text-darkInk">
                What the project offers
              </h3>

              <p className="text-sm text-inkMuted dark:text-darkInkMuted mt-2">
                The main functionality implemented or explored in this project.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {features.map((feature, index) => (
                <div
                  key={feature.title}
                  className="p-5 rounded-2xl bg-surface dark:bg-darkSurface border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid-sm"
                >
                  <div className="flex items-center justify-between mb-4">
                    <CheckCircle2 className="w-5 h-5 text-pastelSage dark:text-darkSage" />
                    <span className="text-xs font-mono text-inkMuted dark:text-darkInkMuted">
                      0{index + 1}
                    </span>
                  </div>

                  <h4 className="font-bold text-base text-ink dark:text-darkInk mb-2">
                    {feature.title}
                  </h4>

                  <p className="text-sm text-inkMuted dark:text-darkInkMuted leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 06 — Technical Implementation */}
        <section className="p-7 sm:p-9 rounded-3xl bg-surface dark:bg-darkSurface border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid space-y-7">
          <SectionHeading
            number="05"
            label="Technical Implementation"
            icon={Code2}
          />

          <div>
            <h3 className="text-2xl sm:text-3xl font-bold font-serif text-ink dark:text-darkInk">
              Under the hood
            </h3>

            <p className="text-sm sm:text-base text-inkMuted dark:text-darkInkMuted leading-relaxed mt-3">
              {implementation.architecture || project.technicalApproach}
            </p>
          </div>

          {components.length > 0 && (
            <div className="space-y-4">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-inkMuted dark:text-darkInkMuted">
                Main components
              </h4>

              <div className="space-y-3">
                {components.map((component, index) => (
                  <div
                    key={component.name}
                    className="flex flex-col sm:flex-row gap-3 p-4 rounded-xl bg-canvas dark:bg-darkCanvas border border-borderSolid dark:border-darkBorderSolid"
                  >
                    <div className="sm:w-64 shrink-0">
                      <span className="text-[10px] font-mono text-inkMuted dark:text-darkInkMuted block mb-1">
                        COMPONENT 0{index + 1}
                      </span>

                      <h5 className="text-sm font-bold text-ink dark:text-darkInk">
                        {component.name}
                      </h5>
                    </div>

                    <p className="text-sm text-inkMuted dark:text-darkInkMuted leading-relaxed">
                      {component.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {technologyDecisions.length > 0 && (
            <div className="space-y-4">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-inkMuted dark:text-darkInkMuted">
                Technology choices & reasoning
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {technologyDecisions.map((item) => (
                  <div
                    key={item.technology}
                    className="p-4 rounded-xl bg-canvas dark:bg-darkCanvas border border-borderSolid dark:border-darkBorderSolid"
                  >
                    <h5 className="text-sm font-bold text-ink dark:text-darkInk mb-2">
                      {item.technology}
                    </h5>

                    <p className="text-xs sm:text-sm text-inkMuted dark:text-darkInkMuted leading-relaxed">
                      {item.reason}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Technology Stack */}
          {project.technologies?.length > 0 && (
            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-inkMuted dark:text-darkInkMuted">
                Technologies used
              </h4>

              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 text-xs font-mono font-semibold rounded-lg bg-canvas dark:bg-darkCanvas text-ink dark:text-darkInk border border-borderSolid dark:border-darkBorderSolid"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* 07 — Metrics */}
        {metrics.length > 0 && (
          <section className="space-y-6">
            <SectionHeading
              number="06"
              label="Project Data"
              icon={Database}
            />

            <div>
              <h3 className="text-2xl sm:text-3xl font-bold font-serif text-ink dark:text-darkInk">
                A closer look at the numbers
              </h3>

              <p className="text-sm text-inkMuted dark:text-darkInkMuted mt-2">
                Quantitative details from the project.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="p-5 rounded-2xl bg-surface dark:bg-darkSurface border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid-sm"
                >
                  <p className="text-2xl sm:text-3xl font-black text-ink dark:text-darkInk">
                    {metric.value}
                  </p>

                  <p className="text-xs font-bold text-ink dark:text-darkInk mt-2">
                    {metric.label}
                  </p>

                  <p className="text-xs text-inkMuted dark:text-darkInkMuted mt-1">
                    {metric.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 08 — Challenges */}
        {challenges.length > 0 && (
          <section className="space-y-6">
            <SectionHeading
              number="07"
              label="Engineering Challenges"
              icon={AlertTriangle}
            />

            <h3 className="text-2xl sm:text-3xl font-bold font-serif text-ink dark:text-darkInk">
              Problems encountered and how they were addressed
            </h3>

            <div className="space-y-4">
              {challenges.map((item, index) => (
                <div
                  key={index}
                  className="p-6 rounded-2xl bg-surface dark:bg-darkSurface border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid-sm space-y-3"
                >
                  <span className="text-pastelPeach dark:text-darkTerracotta font-mono font-bold text-xs uppercase block">
                    Challenge {String(index + 1).padStart(2, '0')}
                  </span>

                  <p className="text-sm text-ink dark:text-darkInk font-semibold">
                    {item.problem}
                  </p>

                  <div className="pt-3 border-t border-borderSubtle dark:border-darkBorderSubtle">
                    <span className="text-pastelSage dark:text-darkSage font-mono font-bold text-xs uppercase block mb-2">
                      Approach
                    </span>

                    <p className="text-sm text-inkMuted dark:text-darkInkMuted leading-relaxed">
                      {item.solution}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 09 — Results and Learnings */}
        <section className="space-y-6">
          <SectionHeading
            number="08"
            label="Results & Reflection"
            icon={Trophy}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 sm:p-8 rounded-3xl bg-surface dark:bg-darkSurface border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid space-y-4">
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-pastelButter dark:text-darkGold" />

                <h4 className="font-serif font-bold text-lg text-ink dark:text-darkInk">
                  Work & Outcome
                </h4>
              </div>

              {results.length > 0 ? (
                <ul className="space-y-3">
                  {results.map((result, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-2.5 text-sm text-inkMuted dark:text-darkInkMuted leading-relaxed"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-pastelSage dark:bg-darkSage border border-borderSolid mt-1.5 shrink-0" />
                      <span>{result}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-inkMuted dark:text-darkInkMuted leading-relaxed">
                  {project.outcome}
                </p>
              )}
            </div>

            <div className="p-6 sm:p-8 rounded-3xl bg-surface dark:bg-darkSurface border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid space-y-4">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-pastelBlue dark:text-darkBlue" />

                <h4 className="font-serif font-bold text-lg text-ink dark:text-darkInk">
                  What I Learned
                </h4>
              </div>

              <p className="text-sm text-inkMuted dark:text-darkInkMuted leading-relaxed">
                {project.learnings}
              </p>
            </div>
          </div>
        </section>

        {/* 10 — Future Scope */}
        {futureScope.length > 0 && (
          <section className="p-7 sm:p-9 rounded-3xl bg-surface dark:bg-darkSurface border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid space-y-5">
            <SectionHeading
              number="09"
              label="What's Next"
              icon={Layers}
            />

            <div>
              <h3 className="text-2xl sm:text-3xl font-bold font-serif text-ink dark:text-darkInk">
                Future Improvements
              </h3>

              <p className="text-sm text-inkMuted dark:text-darkInkMuted mt-2">
                Possible directions for extending the project.
              </p>
            </div>

            <ul className="space-y-3">
              {futureScope.map((item, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 text-sm text-ink dark:text-darkInk"
                >
                  <ArrowRight className="w-4 h-4 mt-0.5 text-pastelBlue dark:text-darkBlue shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Next Project */}
        {nextProject && (
          <div className="p-8 rounded-3xl bg-pastelLavender/30 dark:bg-darkLavender/20 border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-[10px] font-mono font-bold uppercase text-inkMuted dark:text-darkInkMuted">
                Up Next
              </span>

              <h4 className="text-2xl font-bold font-sans text-ink dark:text-darkInk">
                {nextProject.title}
              </h4>

              <p className="text-xs text-inkMuted dark:text-darkInkMuted line-clamp-2 max-w-md mt-1">
                {nextProject.shortDescription}
              </p>
            </div>

            <Link
              href={`/projects/${nextProject.slug}`}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-ink text-canvas dark:bg-darkInk dark:text-darkCanvas border-2 border-borderSolid text-xs font-bold tracking-wide tactile-btn shrink-0"
            >
              <span>Explore Next Project</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </main>

      <Footer />
      <GuideSummoner />
    </div>
  );
}

export async function getStaticPaths() {
  const paths = defaultProjects.map((project) => ({
    params: { slug: project.slug },
  }));

  return {
    paths,
    fallback: 'blocking',
  };
}

export async function getStaticProps({ params }) {
  const { slug } = params;

  // Use the local project data first so edits to defaultProjects.js
  // are reflected on the project pages.
  let project = defaultProjects.find((item) => item.slug === slug) || null;

  // Keep database fallback for projects that are not in defaultProjects.
  if (!project) {
    try {
      const db = await getDb();

      if (db) {
        project = await db.collection('projects').findOne({ slug });

        if (project) {
          project = JSON.parse(JSON.stringify(project));
        }
      }
    } catch (err) {
      console.warn('MongoDB query failed during SSG:', err.message);
    }
  }

  if (!project) {
    return { notFound: true };
  }

  const currentIndex = defaultProjects.findIndex(
    (item) => item.slug === slug
  );

  const nextProject =
    currentIndex >= 0
      ? defaultProjects[(currentIndex + 1) % defaultProjects.length]
      : null;

  return {
    props: {
      project,
      nextProject: nextProject || null,
    },
    revalidate: 60,
  };
}
