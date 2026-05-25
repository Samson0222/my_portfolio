import React from 'react';
import { Lock, Activity, Github, Linkedin, Mail, User } from 'lucide-react';

export default function App() {
  return (
    <>
      {/* Injecting your exact CSS variables into the document */}
      <style>{`
        :root {
          --background: #EAF4F4;
          --surface: rgba(255, 255, 255, 0.4);
          --surface-solid: #FFFFFF;
          --text-primary: #1C453C;
          --text-secondary: rgba(21, 51, 45, 0.6);
          --accent-from: #FF9533;
          --accent-to: #FFCE54;
          --accent-secondary: #C9AA81;
          --border: rgba(21, 51, 45, 0.1);
          --nav-bg: rgba(255, 255, 255, 0.65);
          --active-text: #FFFFFF;
          --spine-color: rgba(100, 180, 200, 0.3);
          --card-active-glow: rgba(239, 162, 105, 0.4);
        }
      `}</style>

      {/* Main Container */}
      <div className="min-h-screen w-full bg-[var(--background)] flex items-center justify-center p-6 relative overflow-hidden font-sans">
        
        {/* --- Background Abstract Shapes for "Water & Citrus" Refraction --- */}
        {/* Top Left: Fresh Water Orb */}
        <div className="absolute top-0 left-[10%] w-96 h-96 bg-[var(--spine-color)] rounded-full mix-blend-multiply filter blur-[80px] opacity-80 animate-pulse" style={{ animationDuration: '8s' }}></div>
        {/* Bottom Right: Citrus Orb */}
        <div className="absolute bottom-[-10%] right-[10%] w-[28rem] h-[28rem] rounded-full mix-blend-multiply filter blur-[100px] opacity-60" style={{ background: 'linear-gradient(135deg, var(--accent-from), var(--accent-to))' }}></div>
        {/* Center: Soft Highlight Orb */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[var(--surface-solid)] rounded-full mix-blend-overlay filter blur-[60px] opacity-40"></div>

        {/* --- The Glassmorphic Card --- */}
        <div className="relative w-full max-w-[340px] rounded-[2.5rem] p-6 flex flex-col items-center transition-all duration-500 ease-out 
                        hover:-translate-y-2 hover:shadow-[0_20px_40px_-10px_var(--card-active-glow)]
                        bg-[var(--surface)] backdrop-blur-xl border border-[var(--border)] 
                        shadow-[0_8px_32px_0_rgba(28,69,60,0.08),inset_0_1px_1px_rgba(255,255,255,0.8)]">
          
          {/* Top Bar: Secure Access & Activity */}
          <div className="w-full flex justify-between items-center mb-6">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--nav-bg)] backdrop-blur-md border border-[var(--border)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.9)]">
              <Lock size={12} className="text-[var(--text-primary)]" />
              <span className="text-[10px] font-bold tracking-widest text-[var(--text-primary)] uppercase">Secure Access</span>
            </div>
            <div className="p-1.5 rounded-full bg-[var(--nav-bg)] backdrop-blur-md border border-[var(--border)] text-[var(--text-primary)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.9)] transition-colors hover:bg-[var(--surface-solid)]">
               <Activity size={16} />
            </div>
          </div>

          {/* Profile Image Placeholder (Deep Frosted Glass) */}
          <div className="group w-full aspect-square rounded-[2rem] mb-8 flex items-center justify-center relative overflow-hidden transition-all duration-300
                          bg-[rgba(255,255,255,0.2)] backdrop-blur-md border border-[var(--border)] 
                          shadow-[inset_0_4px_20px_rgba(28,69,60,0.05),0_1px_1px_rgba(255,255,255,0.5)]">
            
            {/* Subtle internal gradient to give the placeholder depth */}
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--surface-solid)]/40 to-transparent mix-blend-overlay"></div>
            
            {/* User Icon - fades slightly on hover */}
            <User size={64} strokeWidth={1.5} className="text-[var(--text-secondary)] relative z-10 transition-transform duration-500 group-hover:scale-110 group-hover:text-[var(--text-primary)]" />
          </div>

          {/* Text Information */}
          <div className="text-center mb-8 w-full z-10">
            <h1 className="text-[1.6rem] font-extrabold tracking-[0.15em] text-[var(--text-primary)] mb-2 uppercase drop-shadow-sm">
              Samson Lai
            </h1>
            
            {/* Subtitle using the secondary accent color */}
            <h2 className="text-[0.7rem] font-bold tracking-[0.2em] text-[var(--accent-secondary)] uppercase">
              AI Developer & Strategist
            </h2>
            
            {/* Divider using the Citrus gradient */}
            <div className="w-3/4 h-[2px] rounded-full mx-auto mt-6 opacity-60" 
                 style={{ background: 'linear-gradient(90deg, transparent, var(--accent-from), var(--accent-to), transparent)' }}>
            </div>
          </div>

          {/* Social Icons / Actions */}
          <div className="flex justify-center gap-4 w-full z-10">
            <SocialButton icon={<Github size={20} strokeWidth={1.5} />} />
            <SocialButton icon={<Linkedin size={20} strokeWidth={1.5} />} />
            <SocialButton icon={<Mail size={20} strokeWidth={1.5} />} />
          </div>
        </div>
      </div>
    </>
  );
}

// Reusable Glassmorphic Button Component
function SocialButton({ icon }) {
  return (
    <button className="w-12 h-12 rounded-full flex items-center justify-center text-[var(--text-primary)] transition-all duration-300
                       bg-[var(--nav-bg)] backdrop-blur-lg border border-[var(--border)] 
                       shadow-[0_4px_12px_rgba(28,69,60,0.05),inset_0_1px_1px_rgba(255,255,255,0.9)]
                       hover:bg-[var(--surface-solid)] hover:-translate-y-1 hover:shadow-[0_8px_16px_var(--card-active-glow)] hover:text-[var(--accent-from)]">
      {icon}
    </button>
  );
}