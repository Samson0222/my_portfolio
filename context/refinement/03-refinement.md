## Light Mode Code Demo
import React, { useEffect, useRef, useState } from 'react';
import { Lock, Activity, Github, Linkedin, Mail, User } from 'lucide-react';

export default function App() {
  const waterContainerRef = useRef(null);
  const [textureUrl, setTextureUrl] = useState('');

  // 1. Generate the soft gradient texture programmatically
  useEffect(() => {
    const generateGradientTexture = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 1024;
      canvas.height = 1024;
      const ctx = canvas.getContext('2d');

      // Create the gradient matching the first image (icy blue to warm peach)
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      gradient.addColorStop(0, '#d1ecee');   // Top-Left: Icy Blue
      gradient.addColorStop(0.4, '#f4fcfc'); // Center: Bright/White
      gradient.addColorStop(1, '#fbd9b9');   // Bottom-Right: Warm Peach/Orange

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      setTextureUrl(canvas.toDataURL('image/png'));
    };

    generateGradientTexture();
  }, []);

  // 2. Initialize the WebGL Water Ripples
  useEffect(() => {
    if (!textureUrl) return;

    let rippleTimeoutId;
    let animationFrameId;

    const loadScript = (src) => {
      return new Promise((resolve, reject) => {
        if (document.querySelector(`script[src="${src}"]`)) {
          resolve();
          return;
        }
        const script = document.createElement('script');
        script.src = src;
        script.onload = resolve;
        script.onerror = () => reject(new Error(`Failed to load script: ${src}`));
        document.body.appendChild(script);
      });
    };

    const initWaterEffect = async () => {
      try {
        await loadScript('https://code.jquery.com/jquery-3.6.0.min.js');
        await loadScript('https://cdnjs.cloudflare.com/ajax/libs/jquery.ripples/0.5.3/jquery.ripples.min.js');
        
        if (window.jQuery && waterContainerRef.current) {
          const $el = window.jQuery(waterContainerRef.current);
          
          // Initialize the WebGL water simulation
          $el.ripples({
            resolution: 512,
            dropRadius: 25, // Larger radius for a smoother pool feel
            perturbance: 0.03, // Soft light refraction
            interactive: true, // Enables mouse hover and click splashes
            crossOrigin: ''
          });

          // Simulate a smooth, continuous cursor drag across the screen
          const simulateCursorMovement = () => {
            if (!waterContainerRef.current) return;
            
            const width = $el.outerWidth();
            const height = $el.outerHeight();

            // Generate a random Bezier curve path
            const startX = Math.random() * width;
            const startY = Math.random() * height;
            const endX = Math.random() * width;
            const endY = Math.random() * height;
            const controlX = Math.random() * width;
            const controlY = Math.random() * height;

            const duration = 1500 + Math.random() * 1500; // Drag lasts 1.5s to 3s
            let startTime = null;
            let lastDropTime = 0;

            const animatePath = (time) => {
              if (!startTime) startTime = time;
              const elapsed = time - startTime;
              const t = Math.min(elapsed / duration, 1);

              // Quadratic Bezier curve formula for smooth arcs
              const currentX = Math.pow(1 - t, 2) * startX + 2 * (1 - t) * t * controlX + Math.pow(t, 2) * endX;
              const currentY = Math.pow(1 - t, 2) * startY + 2 * (1 - t) * t * controlY + Math.pow(t, 2) * endY;

              // Leave a continuous trail of small ripples every 30ms
              if (time - lastDropTime > 30) {
                let dropRadius = 8 + Math.random() * 6; // Small trail
                let strength = 0.01 + Math.random() * 0.01;

                // 5% chance to simulate a harder "click" while dragging
                if (Math.random() < 0.05) {
                  dropRadius = 25 + Math.random() * 15;
                  strength = 0.04 + Math.random() * 0.02;
                }

                $el.ripples('drop', currentX, currentY, dropRadius, strength);
                lastDropTime = time;
              }

              if (t < 1) {
                animationFrameId = requestAnimationFrame(animatePath);
              } else {
                // Wait a bit, then start a new drag movement
                rippleTimeoutId = setTimeout(simulateCursorMovement, 1000 + Math.random() * 3000);
              }
            };

            animationFrameId = requestAnimationFrame(animatePath);
          };

          // Start the first automated movement
          rippleTimeoutId = setTimeout(simulateCursorMovement, 1000);
        }
      } catch (error) {
        console.error("Failed to initialize water effects:", error.message);
      }
    };

    initWaterEffect();

    return () => {
      clearTimeout(rippleTimeoutId);
      cancelAnimationFrame(animationFrameId);
      if (window.jQuery && waterContainerRef.current) {
        window.jQuery(waterContainerRef.current).ripples('destroy');
      }
    };
  }, [textureUrl]);

  return (
    <>
      <style>{`
        :root {
          --text-primary: #1C453C;
          --text-secondary: rgba(21, 51, 45, 0.6);
          --accent-from: #C9AA81;
          --accent-to: #FFCE54;
          --accent-secondary: #C9AA81;
          --card-bg: rgba(255, 255, 255, 0.45);
          --card-border: rgba(255, 255, 255, 0.6);
          --nav-bg: rgba(255, 255, 255, 0.8);
        }
      `}</style>

      {/* Main Full-Screen Wrapper */}
      <div className="relative w-full h-screen overflow-hidden font-sans bg-[#f4fcfc]">
        
        {/* --- THE WATER SIMULATION CONTAINER --- */}
        {textureUrl && (
          <div 
            ref={waterContainerRef}
            className="absolute inset-0 z-0 w-full h-full cursor-pointer transition-opacity duration-1000"
            style={{
              backgroundImage: `url(${textureUrl})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          ></div>
        )}

        {/* --- FOREGROUND: The Glassmorphic Card --- */}
        <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none p-6">
          <div className="relative pointer-events-auto w-full max-w-[340px] rounded-[2.5rem] p-6 flex flex-col items-center transition-all duration-500 ease-out 
                          hover:-translate-y-2 hover:shadow-[0_20px_40px_-10px_rgba(251,217,185,0.6)]
                          bg-[var(--card-bg)] backdrop-blur-2xl border border-[var(--card-border)] 
                          shadow-[0_8px_32px_0_rgba(28,69,60,0.06),inset_0_1px_1px_rgba(255,255,255,1)]">
            
            {/* Top Bar: Secure Access & Activity */}
            <div className="w-full flex justify-between items-center mb-6">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--nav-bg)] backdrop-blur-md border border-[var(--card-border)] shadow-sm">
                <Lock size={12} className="text-[var(--text-primary)]" />
                <span className="text-[10px] font-bold tracking-widest text-[var(--text-primary)] uppercase">Secure Access</span>
              </div>
              <div className="p-1.5 rounded-full bg-[var(--nav-bg)] backdrop-blur-md border border-[var(--card-border)] text-[var(--text-primary)] shadow-sm transition-colors hover:bg-white cursor-pointer">
                 <Activity size={16} />
              </div>
            </div>

            {/* Profile Image Placeholder - Updated to be much cleaner, matching the new image */}
            <div className="group w-full aspect-square rounded-[2rem] mb-8 flex items-center justify-center relative overflow-hidden transition-all duration-300
                            bg-[rgba(255,255,255,0.6)] border border-white/80 shadow-[inset_0_4px_12px_rgba(0,0,0,0.02)] cursor-pointer">
              <User size={64} strokeWidth={1.5} className="text-[var(--text-primary)] relative z-10 transition-transform duration-500 group-hover:scale-110" />
            </div>

            {/* Text Information */}
            <div className="text-center mb-8 w-full z-10">
              <h1 className="text-[1.6rem] font-extrabold tracking-[0.15em] text-[var(--text-primary)] mb-2 uppercase">
                Samson Lai
              </h1>
              
              <h2 className="text-[0.7rem] font-bold tracking-[0.2em] text-[var(--accent-secondary)] uppercase">
                AI Developer & Strategist
              </h2>
              
              {/* Soft Divider */}
              <div className="w-3/4 h-[2px] rounded-full mx-auto mt-6 opacity-80" 
                   style={{ background: 'linear-gradient(90deg, transparent, var(--accent-from), transparent)' }}>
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
      </div>
    </>
  );
}

// Reusable Glassmorphic Button Component
function SocialButton({ icon }) {
  return (
    <button className="w-12 h-12 rounded-full flex items-center justify-center text-[var(--text-primary)] transition-all duration-300
                       bg-white border border-[var(--card-border)] shadow-sm
                       hover:-translate-y-1 hover:shadow-md hover:text-[var(--accent-secondary)]">
      {icon}
    </button>
  );
}

## Dark Mode Code Demo
<!DOCTYPE html>
<html lang="en" class="dark">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Atmosphere Sandbox - Midnight Ocean</title>
    <!-- Tailwind CSS for modern layout structure -->
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
        tailwind.config = {
            darkMode: 'class',
            theme: {
                extend: {
                    colors: {
                        ocean: {
                            950: '#081326',
                            900: '#0c1b35',
                            800: '#112548',
                            700: '#1a325c',
                        }
                    }
                }
            }
        }
    </script>
    <style>
        /* ─── Dark Mode Variables ────────────────────────────── */
        :root.dark {
            --background:       #081326;
            --surface:          rgba(13, 27, 53, 0.45);
            --surface-solid:    #0c1b35;
            --text-primary:     #E7F1FF;
            --text-secondary:   rgba(231, 241, 255, 0.6);
            --accent-from:      #E59400;
            --accent-to:        #FFE270;
            --accent-secondary: #6C9EB3;
            --border:           rgba(231, 241, 255, 0.08);
            --card-active-glow: rgba(255, 197, 45, 0.15);
        }

        body {
            background-color: var(--background);
            color: var(--text-primary);
            overflow: hidden;
        }

        /* Glassmorphism Styles */
        .glass-panel {
            background: var(--surface);
            backdrop-filter: blur(24px);
            -webkit-backdrop-filter: blur(24px);
            border: 1px solid var(--border);
        }

        /* Custom glow effect matching active theme */
        .glow-shadow-gold {
            box-shadow: 0 30px 60px rgba(0, 0, 0, 0.6), 0 0 50px rgba(229, 148, 0, 0.12);
        }
        .glow-shadow-emerald {
            box-shadow: 0 30px 60px rgba(0, 0, 0, 0.6), 0 0 50px rgba(16, 185, 129, 0.12);
        }
        .glow-shadow-violet {
            box-shadow: 0 30px 60px rgba(0, 0, 0, 0.6), 0 0 50px rgba(139, 92, 246, 0.12);
        }

        /* Premium styled custom scrollbar for dashboard */
        .custom-scroll::-webkit-scrollbar {
            width: 5px;
        }
        .custom-scroll::-webkit-scrollbar-track {
            background: transparent;
        }
        .custom-scroll::-webkit-scrollbar-thumb {
            background: rgba(231, 241, 255, 0.1);
            border-radius: 99px;
        }
        .custom-scroll::-webkit-scrollbar-thumb:hover {
            background: rgba(229, 148, 0, 0.4);
        }

        /* Beautiful styled range sliders */
        input[type="range"] {
            -webkit-appearance: none;
            appearance: none;
            height: 4px;
            background: rgba(255, 255, 255, 0.08);
            border-radius: 99px;
            outline: none;
        }
        input[type="range"]::-webkit-slider-thumb {
            -webkit-appearance: none;
            appearance: none;
            width: 14px;
            height: 14px;
            border-radius: 50%;
            background: #FFFFFF;
            cursor: pointer;
            box-shadow: 0 0 10px rgba(255, 255, 255, 0.5);
            transition: transform 0.15s ease, background-color 0.15s ease;
        }
        input[type="range"]::-webkit-slider-thumb:hover {
            transform: scale(1.25);
        }
    </style>
</head>
<body class="min-h-screen relative font-sans selection:bg-amber-500/30 selection:text-white">

    <!-- Interactive Particle Background Canvas -->
    <canvas id="bg-canvas" class="fixed top-0 left-0 w-full h-full z-0"></canvas>

    <!-- Centered Atmosphere Sandbox Panel -->
    <div class="fixed inset-0 flex items-center justify-center p-4 z-50 pointer-events-none">
        <div id="control-panel" class="glass-panel rounded-3xl w-full max-w-md flex flex-col gap-5 p-6 sm:p-8 pointer-events-auto transition-all duration-500 glow-shadow-gold">
            
            <!-- Panel Header -->
            <div class="flex items-center justify-between">
                <div class="flex flex-col gap-1">
                    <span id="theme-badge" class="text-xs font-bold tracking-wider uppercase text-amber-400 flex items-center gap-1.5 select-none">
                        <span class="w-2 h-2 rounded-full bg-amber-400 animate-ping"></span>
                        Midnight Ocean Sandbox
                    </span>
                    <h1 class="text-xl sm:text-2xl font-black text-white tracking-tight">Configure Canopy</h1>
                </div>

                <!-- Theme Toggle Button -->
                <button id="theme-toggle" class="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 active:scale-95 transition-all border border-white/10 hover:border-amber-500/30" title="Toggle Cosmic Atmosphere">
                    <!-- Moon icon representing Dark Midnight Theme -->
                    <svg id="theme-icon" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                    </svg>
                </button>
            </div>

            <!-- Separator -->
            <div class="w-full h-px bg-white/5"></div>

            <!-- Parameters Sliders (Scrollable content zone to keep layout clean) -->
            <div class="flex flex-col gap-4 max-h-[50vh] overflow-y-auto pr-2 custom-scroll">
                
                <!-- 1. Firefly Density Ratio (Ratio-based instead of fixed value) -->
                <div class="flex flex-col gap-1.5">
                    <div class="flex justify-between text-slate-300 text-xs font-medium">
                        <span>Fireflies Density Ratio</span>
                        <span id="label-count" class="font-bold text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded text-[10px]">1.0x</span>
                    </div>
                    <input id="slider-count" type="range" min="2" max="30" value="10" class="w-full">
                </div>

                <!-- 2. Repulsion Radius -->
                <div class="flex flex-col gap-1.5">
                    <div class="flex justify-between text-slate-300 text-xs font-medium">
                        <span>Cursor Repulsion Radius</span>
                        <span id="label-radius" class="font-bold text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded text-[10px]">220px</span>
                    </div>
                    <input id="slider-radius" type="range" min="50" max="380" value="220" class="w-full">
                </div>

                <!-- 3. Base Velocity -->
                <div class="flex flex-col gap-1.5">
                    <div class="flex justify-between text-slate-300 text-xs font-medium">
                        <span>Flight Velocity</span>
                        <span id="label-speed" class="font-bold text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded text-[10px]">Normal</span>
                    </div>
                    <input id="slider-speed" type="range" min="1" max="4" value="2" class="w-full">
                </div>

                <!-- 4. Firefly Physical Size -->
                <div class="flex flex-col gap-1.5">
                    <div class="flex justify-between text-slate-300 text-xs font-medium">
                        <span>Firefly Body Size</span>
                        <span id="label-size" class="font-bold text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded text-[10px]">Medium</span>
                    </div>
                    <input id="slider-size" type="range" min="5" max="25" value="10" class="w-full">
                </div>

                <!-- 5. Glow Bloom Factor -->
                <div class="flex flex-col gap-1.5">
                    <div class="flex justify-between text-slate-300 text-xs font-medium">
                        <span>Glow Bloom Scale</span>
                        <span id="label-bloom" class="font-bold text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded text-[10px]">3.8x</span>
                    </div>
                    <input id="slider-bloom" type="range" min="15" max="70" value="38" class="w-full">
                </div>

                <!-- 6. Flight Chaos (Wandering factor) -->
                <div class="flex flex-col gap-1.5">
                    <div class="flex justify-between text-slate-300 text-xs font-medium">
                        <span>Flight Chaos (Wander)</span>
                        <span id="label-chaos" class="font-bold text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded text-[10px]">Swarmer Chaos</span>
                    </div>
                    <input id="slider-chaos" type="range" min="2" max="45" value="35" class="w-full">
                </div>

                <!-- 7. Pulsing/Twinkle Speed -->
                <div class="flex flex-col gap-1.5">
                    <div class="flex justify-between text-slate-300 text-xs font-medium">
                        <span>Pulsing (Twinkle) Speed</span>
                        <span id="label-pulse" class="font-bold text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded text-[10px]">1.0x</span>
                    </div>
                    <input id="slider-pulse" type="range" min="2" max="30" value="10" class="w-full">
                </div>

                <!-- 8. Background Stars Size & Brightness Scale (New Parameter!) -->
                <div class="flex flex-col gap-1.5">
                    <div class="flex justify-between text-slate-300 text-xs font-medium">
                        <span>Background Stars Scale</span>
                        <span id="label-stars" class="font-bold text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded text-[10px]">1.5x</span>
                    </div>
                    <input id="slider-stars" type="range" min="5" max="30" value="15" class="w-full">
                </div>
            </div>

            <!-- Separator -->
            <div class="w-full h-px bg-white/5"></div>

            <!-- Actions Row -->
            <div class="grid grid-cols-2 gap-3">
                <button id="btn-shoot" class="px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 hover:border-amber-500/30 font-semibold transition-all text-sm flex items-center justify-center gap-2 select-none active:scale-95">
                    🌠 Launch Star
                </button>
                <button id="btn-repulse" class="px-4 py-3 rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 text-slate-950 font-bold transition-all hover:scale-[1.02] active:scale-[0.98] text-sm shadow-lg shadow-amber-500/10 flex items-center justify-center gap-1.5 select-none">
                    💥 Shockwave
                </button>
            </div>
        </div>
    </div>

    <!-- Background Engine Script -->
    <script>
        const canvas = document.getElementById('bg-canvas');
        const ctx = canvas.getContext('2d');

        let width, height;
        let particles = [];
        let bgStars = [];
        let shootingStars = [];

        // Global Configuration Variables (Aligned with screenshot presets!)
        let config = {
            densityRatio: 1.0,        // Matches slider-count = 10 -> 1.0x
            targetParticleCount: 120, // Calculated dynamically during resize
            repulsionRadius: 220,     // Matches slider-radius = 220px
            speedMultiplier: 1.0,     // Matches slider-speed = 2 (Normal)
            glowFactor: 3.8,          // Matches slider-bloom = 38 -> 3.8x
            baseSizeScale: 1.0,       // Matches slider-size = 10 -> Medium
            wanderChaos: 0.35,        // Matches slider-chaos = 35 -> Swarmer Chaos
            pulseSpeedScale: 1.0,     // Matches slider-pulse = 10 -> 1.0x
            starsScale: 1.5           // Matches slider-stars = 15 -> 1.5x
        };

        // Interaction coordinates
        const mouse = {
            x: -1000,
            y: -1000,
            radius: config.repulsionRadius,
            active: false
        };

        const colors = {
            primary: '#E7F1FF',     // Celestial white
            gold: '#E59400',        // Firefly gold accent
            brightGold: '#FFE270'   // Secondary warm core
        };

        // Utility: Convert Hex values to RGB integers dynamically for transparent radial gradients
        function hexToRgb(hex) {
            let shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
            hex = hex.replace(shorthandRegex, (m, r, g, b) => r + r + g + g + b + b);
            let result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
            return result ? {
                r: parseInt(result[1], 16),
                g: parseInt(result[2], 16),
                b: parseInt(result[3], 16)
            } : { r: 229, g: 148, b: 0 };
        }

        // Window Resizing (Handles High-DPI screens seamlessly and sets target based on area ratio)
        function resize() {
            const dpr = window.devicePixelRatio || 1;
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width * dpr;
            canvas.height = height * dpr;
            ctx.scale(dpr, dpr);
            
            initBackgroundStars();
            adjustParticleCount();
        }

        window.addEventListener('resize', resize);
        
        // Tracking global coordinate streams
        window.addEventListener('mousemove', (e) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
            mouse.active = true;
        });

        document.addEventListener('mouseleave', () => {
            mouse.x = -1000;
            mouse.y = -1000;
            mouse.active = false;
        });

        // Touch gesture tracking for mobile users
        window.addEventListener('touchmove', (e) => {
            if (e.touches.length > 0) {
                mouse.x = e.touches[0].clientX;
                mouse.y = e.touches[0].clientY;
                mouse.active = true;
            }
        });

        window.addEventListener('touchend', () => {
            mouse.x = -1000;
            mouse.y = -1000;
            mouse.active = false;
        });

        // ─── DEEP STATIC STARFIELD ──────────────────────────────────────
        class BackgroundStar {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.size = (Math.random() * 0.9 + 0.35) * config.starsScale; // Enhanced size metrics
                this.alpha = (Math.random() * 0.45 + 0.25) * config.starsScale; // Enhanced brightness metrics
                this.shimmerPhase = Math.random() * Math.PI * 2;
                this.shimmerSpeed = Math.random() * 0.012 + 0.004;
            }

            update() {
                this.shimmerPhase += this.shimmerSpeed;
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = colors.primary;
                // Shimmers organically while respecting scale caps
                ctx.globalAlpha = Math.min(1.0, this.alpha * (0.45 + Math.sin(this.shimmerPhase) * 0.55));
                ctx.fill();
            }
        }

        function initBackgroundStars() {
            bgStars = [];
            const starCount = Math.floor((width * height) / 12000);
            for (let i = 0; i < starCount; i++) {
                bgStars.push(new BackgroundStar());
            }
        }

        // ─── PARTICLE CLASS (Dynamic Spreading Fireflies with Soft Interaction & Quick Recovery) ───
        class Particle {
            constructor(isInitial = false) {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                
                // Track push state for recovery physics
                this.isPushed = false;
                
                this.resetProperties();

                // If spawned during window running, fade in beautifully (no sudden popping)
                if (!isInitial) {
                    this.alpha = 0;
                }
            }

            resetProperties() {
                // Size customizable by scale factor (1.2px to 3.2px base)
                this.baseSize = (Math.random() * 1.8 + 1.2) * config.baseSizeScale;
                this.size = this.baseSize;
                
                // Color configuration matching active palette
                const randColor = Math.random();
                if (randColor < 0.55) {
                    this.color = colors.gold;
                } else if (randColor < 0.88) {
                    this.color = colors.brightGold;
                } else {
                    this.color = colors.primary;
                }
                
                // Set organic wanders & thermal drift (mild upward bias)
                this.angle = Math.random() * Math.PI * 2;
                this.baseSpeed = Math.random() * 0.35 + 0.15; // Natural baseline drift rate
                this.speed = this.baseSpeed;
                
                this.vx = Math.cos(this.angle) * this.speed;
                this.vy = Math.sin(this.angle) * this.speed - 0.08; // Gentle thermal uplift
                
                this.ax = 0;
                this.ay = 0;

                // Firefly biological breathing simulation setup
                this.pulsePhase = Math.random() * Math.PI * 2;
                this.pulseSpeed = (Math.random() * 0.012 + 0.005) * config.pulseSpeedScale;
                this.baseAlpha = Math.random() * 0.35 + 0.5; // Max opacity scale (0.5 to 0.85)
                this.alpha = this.baseAlpha;

                // Organically modulated flight phase (hovering vs dashing)
                this.flightPhase = Math.random() * Math.PI * 2;
                this.flightSpeed = Math.random() * 0.015 + 0.005;
            }

            update() {
                // 1. Natural Flicker-Glide Movement Modulation (Biological Velocity Wave)
                this.flightPhase += this.flightSpeed;
                // Modulation between hovering stillness (30%) and active dash (125%)
                let flightMod = 0.3 + Math.abs(Math.sin(this.flightPhase)) * 0.95;
                this.speed = this.baseSpeed * flightMod;

                // Update wandering heading vector organically using chaos factor
                this.angle += (Math.random() - 0.5) * config.wanderChaos; 

                // Resolve ambient target velocities towards current steer heading
                let targetVx = Math.cos(this.angle) * this.speed;
                let targetVy = Math.sin(this.angle) * this.speed - 0.06;

                // ─── CURSOR REPULSION SYSTEM (Soft Cubic Curve Physics Overhaul) ───
                if (mouse.active) {
                    let dx = this.x - mouse.x;
                    let dy = this.y - mouse.y;
                    let distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < mouse.radius) {
                        this.isPushed = true;
                        
                        // Cubic curve falloff: virtually zero force at the boundary radius, 
                        // scaling up smoothly to a firm push only as it approaches the center.
                        let normalizedDist = (mouse.radius - distance) / mouse.radius;
                        let force = Math.pow(normalizedDist, 2.5);
                        
                        // Soft acceleration nudge vectors (lowered to prevent erratic overreactions)
                        this.ax += (dx / (distance || 1)) * force * 1.1;
                        this.ay += (dy / (distance || 1)) * force * 1.1;
                    } else {
                        this.isPushed = false;
                    }
                } else {
                    this.isPushed = false;
                }

                // Add physical force accumulations (Repulsion + Shockwaves)
                this.vx += this.ax;
                this.vy += this.ay;

                // Reset force accumulator registers
                this.ax = 0;
                this.ay = 0;

                // ─── Restorative Air-Braking & Damping Engine (Quick Recovery) ───
                if (this.isPushed) {
                    // Slight viscous friction inside field to prevent kinetic velocity spikes
                    this.vx *= 0.90;
                    this.vy *= 0.90;
                } else {
                    // Smooth lerping back to baseline target paths
                    let lerpFactor = 0.08; 
                    this.vx += (targetVx - this.vx) * lerpFactor;
                    this.vy += (targetVy - this.vy) * lerpFactor;

                    // If escaping with high residual velocity, apply rapid deceleration
                    let currentVelocity = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
                    let naturalMaxSpeed = this.speed * config.speedMultiplier * 1.35;
                    
                    if (currentVelocity > naturalMaxSpeed) {
                        let airBraking = 0.82; // Drag-friction factor
                        this.vx *= airBraking;
                        this.vy *= airBraking;
                    }
                }

                // Limit extreme velocities for viewport stability
                const currentVelocity = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
                const speedCap = 4.2 * config.speedMultiplier;
                if (currentVelocity > speedCap) {
                    this.vx = (this.vx / currentVelocity) * speedCap;
                    this.vy = (this.vy / currentVelocity) * speedCap;
                }

                // Disperse using resolved physics vectors
                this.x += this.vx * config.speedMultiplier;
                this.y += this.vy * config.speedMultiplier;

                // 2. Breathing / Pulsating Shimmer Engine
                this.pulsePhase += this.pulseSpeed;
                this.size = this.baseSize + Math.sin(this.pulsePhase) * 0.45;
                
                // Fireflies naturally glow significantly brighter when slowing down to hover!
                let hoverGlowBoost = (1.25 - flightMod) * 0.25; 

                // Fade in/out calculations
                if (this.alpha < this.baseAlpha) {
                    this.alpha += 0.02; // Smooth fade-in transition
                } else {
                    this.alpha = this.baseAlpha + Math.sin(this.pulsePhase) * 0.2 + hoverGlowBoost;
                }
                this.alpha = Math.max(0.18, Math.min(1.0, this.alpha));

                // ─── HIGH RESOLUTION BOUNDARY RECYCLING ───
                // Spreads recycled particles evenly on viewport instead of clustering them near the screen edge.
                const margin = 35;
                if (this.x < -margin || this.x > width + margin || this.y < -margin || this.y > height + margin) {
                    this.x = Math.random() * width;
                    this.y = Math.random() * height;
                    this.resetProperties();
                    this.alpha = 0; // Trigger gradual fade-in
                }
            }

            draw() {
                // 3. Multi-Stop Soft Radial Gradient Rendering (Ultra-realistic bloom physics)
                let glowRadius = Math.max(1, this.size * config.glowFactor);
                let grad = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, glowRadius);

                let a = Math.max(0.12, Math.min(1.0, this.alpha));
                let rgb = hexToRgb(this.color);

                // Core glows soft creamy white, blending into full theme colors and fading cleanly to black
                let coreColor = `rgba(255, 255, 248, ${a * 0.95})`;
                let midColor = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${a * 0.55})`;
                let outerHalo = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${a * 0.12})`;
                let edgeColor = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0)`;

                grad.addColorStop(0, coreColor);
                grad.addColorStop(0.15, midColor);
                grad.addColorStop(0.45, outerHalo);
                grad.addColorStop(1, edgeColor);

                ctx.beginPath();
                ctx.arc(this.x, this.y, glowRadius, 0, Math.PI * 2);
                ctx.fillStyle = grad;
                ctx.globalAlpha = 1.0; // Handled directly inside individual gradient stops
                ctx.fill();
            }
        }

        // Adjust Particle density dynamically using screen ratio calculations
        function adjustParticleCount() {
            const baseAreaDensity = 9000; // Base: 1 particle per 9000px²
            const calculatedTarget = Math.floor((width * height) / (baseAreaDensity / config.densityRatio));
            
            // Set dynamic caps based on screen size (minimum 10, maximum 400)
            config.targetParticleCount = Math.max(10, Math.min(calculatedTarget, 400));
            
            if (particles.length < config.targetParticleCount) {
                while (particles.length < config.targetParticleCount) {
                    particles.push(new Particle(true));
                }
            } else if (particles.length > config.targetParticleCount) {
                particles.splice(config.targetParticleCount);
            }
        }

        // ─── SHOOTING STAR CLASS ─────────────────────────────────────────
        class ShootingStar {
            constructor() {
                this.active = false;
                this.delay = Math.random() * 200 + 100;
            }

            reset() {
                this.active = true;
                if (Math.random() > 0.4) {
                    this.x = Math.random() * width * 0.6;
                    this.y = -40;
                } else {
                    this.x = -40;
                    this.y = Math.random() * height * 0.6;
                }
                
                this.length = Math.random() * 100 + 60;
                this.speed = Math.random() * 10 + 8;
                this.angle = Math.PI / 4.1 + (Math.random() * 0.12 - 0.06); 
                this.opacity = 1.0;
                this.delay = Math.random() * 800 + 300;
            }

            update() {
                if (!this.active) {
                    this.delay--;
                    if (this.delay <= 0) this.reset();
                    return;
                }

                this.x += Math.cos(this.angle) * this.speed;
                this.y += Math.sin(this.angle) * this.speed;
                this.opacity -= 0.008;

                if (this.opacity <= 0 || this.x > width + 100 || this.y > height + 100) {
                    this.active = false;
                }
            }

            draw() {
                if (!this.active) return;

                ctx.beginPath();
                ctx.moveTo(this.x, this.y);
                
                let tailX = this.x - Math.cos(this.angle) * this.length;
                let tailY = this.y - Math.sin(this.angle) * this.length;
                ctx.lineTo(tailX, tailY);

                let gradient = ctx.createLinearGradient(this.x, this.y, tailX, tailY);
                gradient.addColorStop(0, `rgba(231, 241, 255, ${this.opacity})`);
                gradient.addColorStop(0.3, `rgba(229, 148, 0, ${this.opacity * 0.4})`);
                gradient.addColorStop(1, `rgba(229, 148, 0, 0)`);

                ctx.strokeStyle = gradient;
                ctx.lineWidth = 1.8;
                ctx.stroke();
            }
        }

        // ─── SHOCKWAVE TRIGGER EVENT ───
        function triggerShockwave() {
            const centerX = mouse.active ? mouse.x : width / 2;
            const centerY = mouse.active ? mouse.y : height / 2;
            
            particles.forEach(p => {
                let dx = p.x - centerX;
                let dy = p.y - centerY;
                let dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 400) {
                    let force = (400 - dist) / 400;
                    p.ax += (dx / dist) * force * 16;
                    p.ay += (dy / dist) * force * 16;
                }
            });
        }

        // Utility: Syncs physical configuration changes instantly across all existing fireflies
        function updateActiveParticles() {
            particles.forEach(p => {
                p.baseSize = (Math.random() * 1.8 + 1.2) * config.baseSizeScale;
                p.pulseSpeed = (Math.random() * 0.012 + 0.005) * config.pulseSpeedScale;
            });
        }

        // ─── MAIN ANIMATION LOOP ─────────────────────────────────────────────
        function animate() {
            ctx.clearRect(0, 0, width, height);

            // 1. Render gold cursor aura glow
            if (mouse.active) {
                let glowGrad = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, mouse.radius * 1.4);
                glowGrad.addColorStop(0, 'rgba(229, 148, 0, 0.06)');
                glowGrad.addColorStop(0.6, 'rgba(229, 148, 0, 0.01)');
                glowGrad.addColorStop(1, 'rgba(229, 148, 0, 0)');
                
                ctx.fillStyle = glowGrad;
                ctx.beginPath();
                ctx.arc(mouse.x, mouse.y, mouse.radius * 1.4, 0, Math.PI * 2);
                ctx.fill();
            }

            // 2. Render static starry space layer
            for (let bgStar of bgStars) {
                bgStar.update();
                bgStar.draw();
            }

            // 3. Render active moving particles
            for (let particle of particles) {
                particle.update();
                particle.draw();
            }

            // 4. Render shooting stars
            for (let star of shootingStars) {
                star.update();
                star.draw();
            }

            requestAnimationFrame(animate);
        }

        // Initialize variables
        resize();

        for (let i = 0; i < 2; i++) {
            shootingStars.push(new ShootingStar());
        }

        animate();

        // ─── INTERACTIVE INTERFACE HANDLERS ──────────────────────────────────
        const controlPanel = document.getElementById('control-panel');
        
        // Form Controls mapping
        const sliderCount = document.getElementById('slider-count');
        const labelCount = document.getElementById('label-count');
        const sliderRadius = document.getElementById('slider-radius');
        const labelRadius = document.getElementById('label-radius');
        const sliderSpeed = document.getElementById('slider-speed');
        const labelSpeed = document.getElementById('label-speed');
        
        // newly Added Parameters controls
        const sliderSize = document.getElementById('slider-size');
        const labelSize = document.getElementById('label-size');
        const sliderBloom = document.getElementById('slider-bloom');
        const labelBloom = document.getElementById('label-bloom');
        const sliderChaos = document.getElementById('slider-chaos');
        const labelChaos = document.getElementById('label-chaos');
        const sliderPulse = document.getElementById('slider-pulse');
        const labelPulse = document.getElementById('label-pulse');
        
        // Background Star Scale controls
        const sliderStars = document.getElementById('slider-stars');
        const labelStars = document.getElementById('label-stars');

        const btnShoot = document.getElementById('btn-shoot');
        const btnRepulse = document.getElementById('btn-repulse');

        const themeBadge = document.getElementById('theme-badge');
        const themeIcon = document.getElementById('theme-icon');

        // Slider 1: Density Ratio (Unified responsive mapping)
        sliderCount.addEventListener('input', (e) => {
            config.densityRatio = parseInt(e.target.value) / 10;
            labelCount.textContent = config.densityRatio.toFixed(1) + 'x';
            adjustParticleCount();
        });

        // Slider 2: Aura Repulsion
        sliderRadius.addEventListener('input', (e) => {
            config.repulsionRadius = parseInt(e.target.value);
            mouse.radius = config.repulsionRadius;
            labelRadius.textContent = config.repulsionRadius + 'px';
        });

        // Slider 3: Base Velocity
        sliderSpeed.addEventListener('input', (e) => {
            const val = parseInt(e.target.value);
            if (val === 1) {
                config.speedMultiplier = 0.45;
                labelSpeed.textContent = "Slow & Calm";
            } else if (val === 2) {
                config.speedMultiplier = 1.0;
                labelSpeed.textContent = "Normal";
            } else if (val === 3) {
                config.speedMultiplier = 1.8;
                labelSpeed.textContent = "High Velocity";
            } else {
                config.speedMultiplier = 2.8;
                labelSpeed.textContent = "Cosmic Storm";
            }
        });

        // Slider 4: Firefly Body Size
        sliderSize.addEventListener('input', (e) => {
            config.baseSizeScale = parseInt(e.target.value) / 10;
            if (config.baseSizeScale < 0.7) {
                labelSize.textContent = "Microscopic";
            } else if (config.baseSizeScale < 1.2) {
                labelSize.textContent = "Medium";
            } else if (config.baseSizeScale < 1.8) {
                labelSize.textContent = "Large Embers";
            } else {
                labelSize.textContent = "Volumetric Spores";
            }
            updateActiveParticles();
        });

        // Slider 5: Bloom Glow Factor
        sliderBloom.addEventListener('input', (e) => {
            config.glowFactor = parseInt(e.target.value) / 10;
            labelBloom.textContent = config.glowFactor.toFixed(1) + 'x';
        });

        // Slider 6: Chaos/Wander Steer Rate
        sliderChaos.addEventListener('input', (e) => {
            config.wanderChaos = parseInt(e.target.value) / 100;
            if (config.wanderChaos < 0.05) {
                labelChaos.textContent = "Linear Streams";
            } else if (config.wanderChaos < 0.16) {
                labelChaos.textContent = "Organic";
            } else if (config.wanderChaos < 0.3) {
                labelChaos.textContent = "Erratic Hover";
            } else {
                labelChaos.textContent = "Swarmer Chaos";
            }
        });

        // Slider 7: Shimmer/Pulse Speed Scale
        sliderPulse.addEventListener('input', (e) => {
            config.pulseSpeedScale = parseInt(e.target.value) / 10;
            labelPulse.textContent = config.pulseSpeedScale.toFixed(1) + 'x';
            updateActiveParticles();
        });

        // Slider 8: Deep Background Star Scaling
        sliderStars.addEventListener('input', (e) => {
            config.starsScale = parseInt(e.target.value) / 10;
            labelStars.textContent = config.starsScale.toFixed(1) + 'x';
            initBackgroundStars(); // Dynamic regeneration cycle on slider modification
        });

        // Action Trigger bounds
        btnShoot.addEventListener('click', () => {
            const inactiveStar = shootingStars.find(s => !s.active);
            if (inactiveStar) {
                inactiveStar.reset();
            } else {
                const newStar = new ShootingStar();
                newStar.reset();
                shootingStars.push(newStar);
            }
        });

        btnRepulse.addEventListener('click', () => {
            triggerShockwave();
        });

        // Dynamic Atmosphere Theme Shift Module
        const themeToggle = document.getElementById('theme-toggle');
        let currentAtmosphere = 'midnight';

        // Direct helper to style value labels easily
        function syncLabelStyles(accentClass) {
            document.querySelectorAll('span[id^="label-"]').forEach(el => {
                el.className = `font-bold ${accentClass} px-2 py-0.5 rounded text-[10px]`;
            });
        }

        themeToggle.addEventListener('click', () => {
            // Remove previous shadow glows
            controlPanel.classList.remove('glow-shadow-gold', 'glow-shadow-emerald', 'glow-shadow-violet');

            if (currentAtmosphere === 'midnight') {
                // Change to Emerald Forest Atmosphere
                currentAtmosphere = 'emerald';
                colors.gold = '#10B981'; // Emerald Green
                colors.brightGold = '#34D399'; // Mint Green
                
                themeBadge.className = "text-xs font-bold tracking-wider uppercase text-emerald-400 flex items-center gap-1.5";
                themeBadge.innerHTML = `<span class="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span> Emerald Forest Sandbox`;
                
                controlPanel.classList.add('glow-shadow-emerald');
                syncLabelStyles("text-emerald-400 bg-emerald-400/10");
                
                themeIcon.outerHTML = `
                    <svg id="theme-icon" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
                    </svg>
                `;
                btnRepulse.className = "px-4 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-500 text-slate-950 font-bold transition-all hover:scale-[1.02] active:scale-[0.98] text-sm shadow-lg shadow-emerald-500/10 flex items-center justify-center gap-1.5 select-none";
            } else if (currentAtmosphere === 'emerald') {
                // Change to Deep Nebula Violet Atmosphere
                currentAtmosphere = 'violet';
                colors.gold = '#8B5CF6'; // Violet Deep
                colors.brightGold = '#C084FC'; // Electric Purple
                
                themeBadge.className = "text-xs font-bold tracking-wider uppercase text-violet-400 flex items-center gap-1.5";
                themeBadge.innerHTML = `<span class="w-2 h-2 rounded-full bg-violet-400 animate-ping"></span> Deep Nebula Sandbox`;
                
                controlPanel.classList.add('glow-shadow-violet');
                syncLabelStyles("text-violet-400 bg-violet-400/10");

                themeIcon.outerHTML = `
                    <svg id="theme-icon" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                `;
                btnRepulse.className = "px-4 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-violet-500 text-slate-950 font-bold transition-all hover:scale-[1.02] active:scale-[0.98] text-sm shadow-lg shadow-violet-500/10 flex items-center justify-center gap-1.5 select-none";
            } else {
                // Return to Midnight Golden Atmosphere
                currentAtmosphere = 'midnight';
                colors.gold = '#E59400';
                colors.brightGold = '#FFE270';
                
                themeBadge.className = "text-xs font-bold tracking-wider uppercase text-amber-400 flex items-center gap-1.5";
                themeBadge.innerHTML = `<span class="w-2 h-2 rounded-full bg-amber-400 animate-ping"></span> Midnight Ocean Sandbox`;
                
                controlPanel.classList.add('glow-shadow-gold');
                syncLabelStyles("text-amber-400 bg-amber-400/10");

                themeIcon.outerHTML = `
                    <svg id="theme-icon" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                    </svg>
                `;
                btnRepulse.className = "px-4 py-3 rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 text-slate-950 font-bold transition-all hover:scale-[1.02] active:scale-[0.98] text-sm shadow-lg shadow-amber-500/10 flex items-center justify-center gap-1.5 select-none";
            }
            
            // Re-map properties across active fireflies
            particles.forEach(p => p.resetProperties());
        });
    </script>
</body>
</html>