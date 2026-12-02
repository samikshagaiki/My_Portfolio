import React, { useState } from 'react';
import GuideCharacter from '../guide/GuideCharacter';
import Button from '../ui/Button';
import { Mail, Linkedin, Github, Send, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [status, setStatus] = useState({
    submitting: false,
    success: false,
    error: null,
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ submitting: true, success: false, error: null });

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus({ submitting: false, success: true, error: null });
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus({
          submitting: false,
          success: false,
          error: data.message || 'Something went wrong. Please try again.',
        });
      }
    } catch (err) {
      setStatus({
        submitting: false,
        success: false,
        error: 'Network connection failed. Please try reaching me via email.',
      });
    }
  };

  return (
    <section
      id="contact"
      className="relative py-24 px-5 sm:px-10 lg:px-16 2xl:px-20 max-w-[1600px] mx-auto border-t-2 border-borderSolid dark:border-darkBorderSolid"
    >
      {/* Section Header */}
      <div className="mb-14">
        <div className="flex items-center gap-2 mb-3">
          <span className="w-3 h-3 rounded-full bg-pastelPeach dark:bg-darkTerracotta border border-borderSolid dark:border-darkBorderSolid" />
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-inkMuted dark:text-darkInkMuted">
            07 // Get In Touch
          </span>
        </div>

        <h2 className="text-4xl sm:text-6xl md:text-7xl font-black font-sans tracking-tight text-ink dark:text-darkInk leading-none">
          LET'S MAKE SOMETHING <br />
          <span className="font-serif italic font-normal text-inkMuted dark:text-darkInkMuted">
            INTERESTING.
          </span>
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Contact Narrative & Channels (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          <p className="text-base sm:text-lg text-inkMuted dark:text-darkInkMuted leading-relaxed">
            Whether you have an ambitious product idea, an internship opportunity, or simply want to debate whether gradients are truly obsolete — my inbox is always open.
          </p>

          {/* Quick Links */}
          <div className="space-y-3 pt-2">
            <a
              href="mailto:samikshagaiki@example.com"
              className="p-4 rounded-2xl bg-surface dark:bg-darkSurface border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid-sm hover:shadow-solid transition-all tactile-btn flex items-center gap-3 group"
            >
              <div className="w-10 h-10 rounded-xl bg-pastelPeach dark:bg-darkTerracotta border-2 border-borderSolid dark:border-darkBorderSolid flex items-center justify-center">
                <Mail className="w-5 h-5 text-ink dark:text-darkInk" />
              </div>
              <div>
                <span className="text-[10px] font-mono font-bold uppercase text-inkMuted dark:text-darkInkMuted block">
                  Email Me Directly
                </span>
                <span className="font-bold text-sm text-ink dark:text-darkInk group-hover:text-inkMuted dark:group-hover:text-darkInkMuted">
                  samikshagaiki@gmail.com
                </span>
              </div>
            </a>

            <a
              href="https://www.linkedin.com/in/samiksha-gaiki/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl bg-surface dark:bg-darkSurface border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid-sm hover:shadow-solid transition-all tactile-btn flex items-center gap-3 group"
            >
              <div className="w-10 h-10 rounded-xl bg-pastelBlue dark:bg-darkBlue border-2 border-borderSolid dark:border-darkBorderSolid flex items-center justify-center">
                <Linkedin className="w-5 h-5 text-ink dark:text-darkInk" />
              </div>
              <div>
                <span className="text-[10px] font-mono font-bold uppercase text-inkMuted dark:text-darkInkMuted block">
                  LinkedIn Professional
                </span>
                <span className="font-bold text-sm text-ink dark:text-darkInk group-hover:text-inkMuted dark:group-hover:text-darkInkMuted">
                  linkedin.com/in/samikshagaiki
                </span>
              </div>
            </a>

          </div>

          <div className="p-4 rounded-2xl bg-pastelSage/20 dark:bg-darkSage/20 border-2 border-borderSolid dark:border-darkBorderSolid text-xs font-mono text-ink dark:text-darkInk">
            <span>⚡ MongoDB Connected: Messages submitted here are routed straight to my backend database with instant notification triggers.</span>
          </div>
        </div>

        {/* MongoDB-Connected Contact Form (7 Cols) */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="p-6 sm:p-10 rounded-3xl bg-surface dark:bg-darkSurface border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-mono font-bold uppercase tracking-wider text-ink dark:text-darkInk">
                  Your Name *
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Maya Lin"
                  className="w-full px-4 py-3 rounded-xl bg-canvas dark:bg-darkCanvas border-2 border-borderSolid dark:border-darkBorderSolid text-sm text-ink dark:text-darkInk focus:outline-none focus:ring-2 focus:ring-pastelBlue dark:focus:ring-darkBlue font-sans"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-mono font-bold uppercase tracking-wider text-ink dark:text-darkInk">
                  Your Email *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g. maya@domain.com"
                  className="w-full px-4 py-3 rounded-xl bg-canvas dark:bg-darkCanvas border-2 border-borderSolid dark:border-darkBorderSolid text-sm text-ink dark:text-darkInk focus:outline-none focus:ring-2 focus:ring-pastelBlue dark:focus:ring-darkBlue font-sans"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-mono font-bold uppercase tracking-wider text-ink dark:text-darkInk">
                Subject
              </label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="e.g. Summer 2026 Engineering Opportunity / Project Collab"
                className="w-full px-4 py-3 rounded-xl bg-canvas dark:bg-darkCanvas border-2 border-borderSolid dark:border-darkBorderSolid text-sm text-ink dark:text-darkInk focus:outline-none focus:ring-2 focus:ring-pastelBlue dark:focus:ring-darkBlue font-sans"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-mono font-bold uppercase tracking-wider text-ink dark:text-darkInk">
                Message *
              </label>
              <textarea
                name="message"
                required
                rows={5}
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project, timeline, or position..."
                className="w-full px-4 py-3 rounded-xl bg-canvas dark:bg-darkCanvas border-2 border-borderSolid dark:border-darkBorderSolid text-sm text-ink dark:text-darkInk focus:outline-none focus:ring-2 focus:ring-pastelBlue dark:focus:ring-darkBlue font-sans resize-none"
              />
            </div>

            {/* Submission Alerts */}
            {status.success && (
              <div className="p-4 rounded-xl bg-pastelSage dark:bg-darkSage border-2 border-borderSolid dark:border-darkBorderSolid text-ink dark:text-darkInk text-xs sm:text-sm font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <span>Message dispatched successfully! It has been logged in MongoDB. I'll reply promptly.</span>
              </div>
            )}

            {status.error && (
              <div className="p-4 rounded-xl bg-pastelPeach dark:bg-darkTerracotta border-2 border-borderSolid dark:border-darkBorderSolid text-ink dark:text-darkInk text-xs sm:text-sm font-semibold flex items-center gap-2">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <span>{status.error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={status.submitting}
              className="w-full py-4 rounded-xl bg-ink text-canvas dark:bg-darkInk dark:text-darkCanvas border-2 border-borderSolid dark:border-darkBorderSolid shadow-solid text-sm font-bold tracking-wide tactile-btn flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {status.submitting ? (
                <>
                  <span className="w-4 h-4 border-2 border-canvas dark:border-darkCanvas border-t-transparent rounded-full animate-spin" />
                  <span>Transmitting to MongoDB...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Guide Character in Contact Section (Large welcoming farewell pose) */}
      <GuideCharacter sectionId="contact" />
    </section>
  );
}
