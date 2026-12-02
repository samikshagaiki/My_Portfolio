import React from 'react';
import Head from 'next/head';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/home/HeroSection';
import AboutSection from '@/components/home/AboutSection';
import SkillsSection from '@/components/home/SkillsSection';
import ProjectsSection from '@/components/home/ProjectsSection';
import ExperienceSection from '@/components/home/ExperienceSection';
import AchievementsSection from '@/components/home/AchievementsSection';
import ContactSection from '@/components/home/ContactSection';
import GuideSummoner from '@/components/guide/GuideSummoner';

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-canvas dark:bg-darkCanvas text-ink dark:text-darkInk selection:bg-pastelButter dark:selection:bg-darkGold selection:text-ink">
      <Head>
        <title>Samiksha Gaiki — Design × Code × Create</title>
        <meta
          name="description"
          content="Interactive personal portfolio of Samiksha Gaiki — Full-Stack Developer & UI/Web Designer. Built with Next.js, Tailwind CSS, MongoDB, and zero gradients."
        />
        <meta name="keywords" content="Samiksha Gaiki, Portfolio, Web Designer, Software Engineer, Next.js, React, MongoDB, UI Design, Full Stack" />
        <meta property="og:title" content="Samiksha Gaiki — Design × Code × Create" />
        <meta property="og:description" content="A creative interactive portfolio engineered with Next.js, MongoDB, and solid pastel color harmonies." />
        <meta property="og:type" content="website" />
      </Head>

      {/* Floating Creative Navigation */}
      <Navbar />

      {/* Main Interactive Sections */}
      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <AchievementsSection />
        <ContactSection />
      </main>

      {/* Artistic Footer */}
      <Footer />

      {/* Floating Guide Companion Summoner */}
      <GuideSummoner />
    </div>
  );
}
