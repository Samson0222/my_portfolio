import React from 'react';

// --- SVGs ---
const IconGitHub = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const IconLinkedIn = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const IconEmail = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#111111] flex flex-col items-center justify-center overflow-hidden font-sans text-slate-200">

      {}
      {/* Background Decor: Subtle Dot Grid */}
      <div
        className="absolute inset-0 z-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: 'radial-gradient(circle at center, #666 1px, transparent 1px)',
          backgroundSize: '36px 36px'
        }}
      />

      {/* Background Decor: Glowing Dust Particles & Orbs */}
      {/* Far left orange glow */}
      <div className="absolute top-[35%] left-[10%] w-12 h-12 bg-orange-500/20 rounded-full blur-[20px] pointer-events-none animate-pulse" />
      <div className="absolute top-[38%] left-[12%] w-1.5 h-1.5 bg-orange-300 rounded-full blur-[2px] pointer-events-none" />

      {/* Top mid-left tiny dots */}
      <div className="absolute top-[28%] left-[22%] w-1 h-1 bg-orange-400/80 rounded-full blur-[1px] pointer-events-none" />
      <div className="absolute top-[15%] left-[45%] w-1 h-1 bg-emerald-400/50 rounded-full blur-[1px] pointer-events-none" />

      {/* Center top white blurry orb */}
      <div className="absolute top-[58%] left-[48%] w-16 h-16 bg-white/10 rounded-full blur-[30px] pointer-events-none" />
      <div className="absolute top-[60%] left-[48.5%] w-1.5 h-1.5 bg-white/80 rounded-full blur-[2px] pointer-events-none" />

      {/* Bottom right subtle orange glow */}
      <div className="absolute bottom-[20%] right-[15%] w-20 h-20 bg-orange-600/10 rounded-full blur-[40px] pointer-events-none" />
      <div className="absolute bottom-[25%] right-[12%] w-1 h-1 bg-orange-400/60 rounded-full blur-[1px] pointer-events-none" />

      {}
      <div className="relative z-10 flex flex-col items-center w-full max-w-4xl px-6">

        {/* Header Text */}
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-[#FDFCFB] tracking-tight">
            Get in Touch
          </h2>
          <p className="text-lg text-[#888888]">
            Feel free to connect with me via social media or email.
          </p>
        </div>

        {/* Button Row */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5 w-full">

          {/* GitHub Button */}
          <a
            href="#"
            className="flex items-center justify-center gap-3 w-full sm:w-[210px] px-6 py-4 rounded-[14px] bg-[#161616] border border-[#2A2A2A] text-slate-200 font-medium hover:bg-[#222] hover:border-[#444] transition-all duration-300 group shadow-sm hover:shadow-md"
          >
            <IconGitHub className="w-5 h-5 text-slate-300 group-hover:text-white transition-colors" />
            <span>GitHub</span>
          </a>

          {/* LinkedIn Button (Primary) */}
          <a
            href="#"
            className="flex items-center justify-center gap-3 w-full sm:w-[210px] px-6 py-4 rounded-[14px] bg-[#0077B5] border border-[#0077B5] text-white font-medium hover:bg-[#006097] transition-all duration-300 group shadow-[0_0_20px_rgba(0,119,181,0.2)] hover:shadow-[0_0_25px_rgba(0,119,181,0.4)] hover:-translate-y-0.5"
          >
            <IconLinkedIn className="w-5 h-5" />
            <span>LinkedIn</span>
          </a>

          {/* Email Button */}
          <a
            href="#"
            className="flex items-center justify-center gap-3 w-full sm:w-[210px] px-6 py-4 rounded-[14px] bg-[#161616] border border-[#2A2A2A] text-slate-200 font-medium hover:bg-[#222] hover:border-[#444] transition-all duration-300 group shadow-sm hover:shadow-md"
          >
            <IconEmail className="w-5 h-5 text-slate-300 group-hover:text-white transition-colors" />
            <span>Email</span>
          </a>

        </div>

      </div>
    </div>
  );
}
