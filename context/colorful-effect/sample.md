<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Button Color Softness Tuner</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
    <style>
        body {
            font-family: 'Inter', sans-serif;
            margin: 0;
            padding: 0;
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            background-color: #f3f0ec;
            background-image: 
                radial-gradient(circle at 10% 10%, rgba(216, 142, 107, 0.4) 0%, transparent 50%),
                radial-gradient(circle at 90% 90%, rgba(135, 218, 224, 0.4) 0%, transparent 50%);
        }

        :root {
            --btn-opacity: 1;
            --btn-saturate: 200%;
            --btn-border: 2px;
            --btn-glow: 11px;
            --btn-glow-opacity: 0.7;
            --btn-edge-blur: 0.5px;
            --spotlight-size: 81px;
            --mouse-x: 50%;
            --mouse-y: 50%;
        }

        /* * THE SPOTLIGHT MASK 
         * Generates the moving circle tracking the mouse/animation.
         */
        .mask-layer {
            background: linear-gradient(to right, #fb923c, #facc15, #0ea5e9);
            -webkit-mask-image: radial-gradient(var(--spotlight-size) circle at var(--mouse-x) var(--mouse-y), black 0%, transparent 100%);
            mask-image: radial-gradient(var(--spotlight-size) circle at var(--mouse-x) var(--mouse-y), black 0%, transparent 100%);
        }

        /* Override mask for static mode */
        .is-static .mask-layer {
            -webkit-mask-image: none !important;
            mask-image: none !important;
        }

        .saturate-layer {
            filter: saturate(var(--btn-saturate));
        }

        /* * 1. GLOW HOLE PUNCH WRAPPER 
         * It is expanded by 50px to give the blur room to spread outward.
         * We use mask-composite to cut out the exact inner core of the button.
         */
        .glow-punch-wrapper {
            position: absolute;
            inset: -50px; 
            /* The padding dictates the exact size of the hole */
            padding: calc(50px + var(--btn-border)); 
            border-radius: calc(20px + 50px);
            -webkit-mask: 
                linear-gradient(#fff 0 0) content-box, 
                linear-gradient(#fff 0 0);
            -webkit-mask-composite: xor;
            mask-composite: exclude;
            pointer-events: none;
        }

        /* The actual glow source snaps back to the 180x60 button size inside the expanded wrapper */
        .glow-source {
            position: absolute;
            inset: 50px; 
            border-radius: 20px;
            filter: blur(var(--btn-glow)) saturate(var(--btn-saturate));
            opacity: var(--btn-glow-opacity);
            transition: opacity 0.2s;
        }

        /* * 2. SHARP BORDER HOLE PUNCH WRAPPER
         * Doesn't need expansion, so inset is 0. 
         * Cuts out the center so it only exists in the border gap.
         */
        .sharp-punch-wrapper {
            position: absolute;
            inset: 0;
            padding: var(--btn-border);
            border-radius: 20px;
            -webkit-mask: 
                linear-gradient(#fff 0 0) content-box, 
                linear-gradient(#fff 0 0);
            -webkit-mask-composite: xor;
            mask-composite: exclude;
            pointer-events: none;
        }

        .sharp-source {
            position: absolute;
            inset: 0;
            border-radius: 20px;
            opacity: var(--btn-opacity);
            filter: saturate(var(--btn-saturate)) blur(var(--btn-edge-blur));
        }

        /* Custom range slider styling */
        input[type=range] {
            -webkit-appearance: none;
            width: 100%;
            background: transparent;
        }
        input[type=range]::-webkit-slider-thumb {
            -webkit-appearance: none;
            height: 16px;
            width: 16px;
            border-radius: 50%;
            background: #fb923c;
            cursor: pointer;
            margin-top: -6px;
            box-shadow: 0 1px 3px rgba(0,0,0,0.3);
        }
        input[type=range]::-webkit-slider-runnable-track {
            width: 100%;
            height: 4px;
            cursor: pointer;
            background: #e2e8f0;
            border-radius: 2px;
        }
        input[type=range]:focus {
            outline: none;
        }
    </style>
</head>
<body class="text-slate-800 antialiased p-6">

    <div class="max-w-4xl w-full mx-auto flex flex-col md:flex-row gap-8 items-stretch">
        
        <div class="flex-1 bg-white/30 backdrop-blur-md border border-white/50 rounded-3xl p-12 flex flex-col items-center justify-center min-h-[400px] shadow-sm relative">
            <h2 class="absolute top-6 left-8 text-sm font-bold text-slate-400 tracking-widest uppercase">Preview</h2>
            
            <div id="btn-root" class="group relative rounded-[20px] w-[180px] h-[60px] shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5 cursor-pointer">
                
                <div class="glow-punch-wrapper z-0">
                    <div class="glow-source mask-layer"></div>
                </div>

                <div class="sharp-punch-wrapper z-0">
                    <div class="sharp-source mask-layer"></div>
                </div>
                
                <div class="relative flex h-full w-full items-center justify-center gap-3 rounded-[calc(20px-var(--btn-border))] bg-white/40 backdrop-blur-md px-4 text-sm font-semibold text-slate-700 transition-colors group-hover:bg-white/60 z-10">
                    <svg viewBox="0 0 24 24" class="w-5 h-5 fill-current" aria-hidden="true"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"></path></svg>
                    GitHub
                </div>
            </div>

        </div>

        <div class="w-full md:w-80 bg-white shadow-xl rounded-3xl p-8 flex flex-col gap-6">
            <div>
                <h2 class="text-xl font-bold text-slate-800 mb-1">Tuner Panel</h2>
                <p class="text-xs text-slate-500 mb-4">Adjust parameters to soften the color.</p>
                
                <div class="flex bg-slate-100 p-1 rounded-xl">
                    <button id="mode-dynamic" class="flex-1 py-1.5 text-sm font-semibold rounded-lg bg-white shadow-sm text-orange-500 transition-all">Dynamic</button>
                    <button id="mode-static" class="flex-1 py-1.5 text-sm font-semibold rounded-lg text-slate-500 hover:text-slate-700 transition-all">Static</button>
                </div>
            </div>

            <div class="flex flex-col gap-2">
                <div class="flex justify-between items-center text-sm font-semibold text-slate-700">
                    <label for="saturation">Color Intensity</label>
                    <span id="val-saturation" class="text-xs font-mono text-orange-500 bg-orange-50 px-2 py-0.5 rounded">200%</span>
                </div>
                <input type="range" id="saturation" min="0" max="200" value="200">
            </div>

            <div class="flex flex-col gap-2">
                <div class="flex justify-between items-center text-sm font-semibold text-slate-700">
                    <label for="opacity">Glare Opacity</label>
                    <span id="val-opacity" class="text-xs font-mono text-orange-500 bg-orange-50 px-2 py-0.5 rounded">100%</span>
                </div>
                <input type="range" id="opacity" min="0" max="100" value="100">
            </div>

            <div class="flex flex-col gap-2">
                <div class="flex justify-between items-center text-sm font-semibold text-slate-700">
                    <label for="glow">Soft Aura</label>
                    <span id="val-glow" class="text-xs font-mono text-orange-500 bg-orange-50 px-2 py-0.5 rounded">11px</span>
                </div>
                <input type="range" id="glow" min="0" max="30" value="11">
            </div>

            <div class="flex flex-col gap-2">
                <div class="flex justify-between items-center text-sm font-semibold text-slate-700">
                    <label for="border">Edge Thickness</label>
                    <span id="val-border" class="text-xs font-mono text-orange-500 bg-orange-50 px-2 py-0.5 rounded">2px</span>
                </div>
                <input type="range" id="border" min="0.5" max="5" step="0.5" value="2">
            </div>
            
            <div class="flex flex-col gap-2">
                <div class="flex justify-between items-center text-sm font-semibold text-slate-700">
                    <label for="edgeBlur">Edge Softness</label>
                    <span id="val-edgeBlur" class="text-xs font-mono text-orange-500 bg-orange-50 px-2 py-0.5 rounded">0.5px</span>
                </div>
                <input type="range" id="edgeBlur" min="0" max="10" step="0.5" value="0.5">
            </div>

            <div class="flex flex-col gap-2">
                <div class="flex justify-between items-center text-sm font-semibold text-slate-700">
                    <label for="spotlight">Spotlight Size</label>
                    <span id="val-spotlight" class="text-xs font-mono text-orange-500 bg-orange-50 px-2 py-0.5 rounded">81px</span>
                </div>
                <input type="range" id="spotlight" min="20" max="150" step="1" value="81">
            </div>

            <div class="flex flex-col gap-2">
                <div class="flex justify-between items-center text-sm font-semibold text-slate-700">
                    <label for="speed">Animation Speed</label>
                    <span id="val-speed" class="text-xs font-mono text-orange-500 bg-orange-50 px-2 py-0.5 rounded">0.8px/f</span>
                </div>
                <input type="range" id="speed" min="0.1" max="5" step="0.1" value="0.8">
            </div>
            
            <hr class="border-slate-100 my-2">

            <button onclick="resetValues()" class="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-sm font-semibold transition-colors">
                Reset to Default
            </button>
        </div>

    </div>

    <script>
        const root = document.documentElement;
        const btnRoot = document.getElementById('btn-root');
        
        // Inputs
        const inputs = {
            saturation: document.getElementById('saturation'),
            opacity: document.getElementById('opacity'),
            glow: document.getElementById('glow'),
            border: document.getElementById('border'),
            edgeBlur: document.getElementById('edgeBlur'),
            spotlight: document.getElementById('spotlight'),
            speed: document.getElementById('speed')
        };

        // Value displays
        const displays = {
            saturation: document.getElementById('val-saturation'),
            opacity: document.getElementById('val-opacity'),
            glow: document.getElementById('val-glow'),
            border: document.getElementById('val-border'),
            edgeBlur: document.getElementById('val-edgeBlur'),
            spotlight: document.getElementById('val-spotlight'),
            speed: document.getElementById('val-speed')
        };

        // State Profiles
        const dynamicDefaults = {
            saturation: 200, opacity: 100, glow: 11, border: 2, edgeBlur: 0.5, spotlight: 81, speed: 0.8
        };
        const staticDefaults = {
            saturation: 200, opacity: 40, glow: 7, border: 0.5, edgeBlur: 0, spotlight: 81, speed: 0.8
        };
        
        let currentMode = 'dynamic';

        function updateStyles() {
            // Get values
            const satVal = inputs.saturation.value;
            const opVal = inputs.opacity.value;
            const glowVal = inputs.glow.value;
            const borderVal = inputs.border.value;
            const edgeBlurVal = inputs.edgeBlur.value;
            const spotlightVal = inputs.spotlight.value;
            const speedVal = parseFloat(inputs.speed.value);

            // Update CSS Variables
            root.style.setProperty('--btn-saturate', `${satVal}%`);
            root.style.setProperty('--btn-opacity', opVal / 100);
            root.style.setProperty('--btn-border', `${borderVal}px`);
            root.style.setProperty('--btn-edge-blur', `${edgeBlurVal}px`);
            root.style.setProperty('--spotlight-size', `${spotlightVal}px`);
            
            // Handle glow logic
            root.style.setProperty('--btn-glow', `${glowVal}px`);
            root.style.setProperty('--btn-glow-opacity', glowVal > 0 ? (opVal / 100) * 0.7 : 0);

            // Update Labels
            displays.saturation.textContent = `${satVal}%`;
            displays.opacity.textContent = `${opVal}%`;
            displays.glow.textContent = `${glowVal}px`;
            displays.border.textContent = `${borderVal}px`;
            displays.edgeBlur.textContent = `${edgeBlurVal}px`;
            displays.spotlight.textContent = `${spotlightVal}px`;
            displays.speed.textContent = `${speedVal.toFixed(1)}px/f`;
        }

        function applyProfile(profile) {
            inputs.saturation.value = profile.saturation;
            inputs.opacity.value = profile.opacity;
            inputs.glow.value = profile.glow;
            inputs.border.value = profile.border;
            inputs.edgeBlur.value = profile.edgeBlur;
            inputs.spotlight.value = profile.spotlight;
            inputs.speed.value = profile.speed;
            updateStyles();
        }

        function resetValues() {
            // Reset precisely to the current active mode
            if (currentMode === 'static') {
                applyProfile(staticDefaults);
            } else {
                applyProfile(dynamicDefaults);
            }
        }

        Object.values(inputs).forEach(input => {
            input.addEventListener('input', updateStyles);
        });

        // --- MODE TOGGLE LOGIC ---
        const modeDynamicBtn = document.getElementById('mode-dynamic');
        const modeStaticBtn = document.getElementById('mode-static');
        
        modeDynamicBtn.addEventListener('click', () => setMode('dynamic'));
        modeStaticBtn.addEventListener('click', () => setMode('static'));

        function setMode(mode) {
            currentMode = mode;
            const dynamicControls = [inputs.spotlight.closest('.flex-col'), inputs.speed.closest('.flex-col')];
            
            if (mode === 'static') {
                btnRoot.classList.add('is-static');
                
                // Update Toggle UI
                modeStaticBtn.classList.add('bg-white', 'shadow-sm', 'text-orange-500');
                modeStaticBtn.classList.remove('text-slate-500', 'hover:text-slate-700');
                modeDynamicBtn.classList.remove('bg-white', 'shadow-sm', 'text-orange-500');
                modeDynamicBtn.classList.add('text-slate-500', 'hover:text-slate-700');
                
                // Visually disable dynamic-only controls
                dynamicControls.forEach(el => {
                    el.style.opacity = '0.4';
                    el.style.pointerEvents = 'none';
                    el.style.transition = 'opacity 0.3s ease';
                });

                // Apply static preset
                applyProfile(staticDefaults);
                
            } else {
                btnRoot.classList.remove('is-static');
                
                // Update Toggle UI
                modeDynamicBtn.classList.add('bg-white', 'shadow-sm', 'text-orange-500');
                modeDynamicBtn.classList.remove('text-slate-500', 'hover:text-slate-700');
                modeStaticBtn.classList.remove('bg-white', 'shadow-sm', 'text-orange-500');
                modeStaticBtn.classList.add('text-slate-500', 'hover:text-slate-700');
                
                // Restore dynamic controls
                dynamicControls.forEach(el => {
                    el.style.opacity = '1';
                    el.style.pointerEvents = 'auto';
                });

                // Apply dynamic preset
                applyProfile(dynamicDefaults);
            }
        }

        // --- ROUNDED RECTANGLE PATH TRACKING ---
        let isHovering = false;
        let t = 0; 
        
        const w = 180;
        const h = 60;
        const r = 20; 
        
        // Path lengths
        const topLen = w - 2 * r;
        const rightLen = h - 2 * r;
        const bottomLen = w - 2 * r;
        const leftLen = h - 2 * r;
        const arcLen = (Math.PI * r) / 2;
        
        const perimeter = topLen + rightLen + bottomLen + leftLen + 4 * arcLen;

        function animateTracing() {
            if (!isHovering) {
                const speed = parseFloat(inputs.speed.value);
                t = (t + speed) % perimeter;
                
                let x, y;
                
                if (t < topLen) {
                    x = r + t; y = 0;
                } else if (t < topLen + arcLen) {
                    let dt = t - topLen;
                    let angle = (dt / arcLen) * (Math.PI / 2) - Math.PI / 2; 
                    x = w - r + r * Math.cos(angle);
                    y = r + r * Math.sin(angle);
                } else if (t < topLen + arcLen + rightLen) {
                    let dt = t - (topLen + arcLen);
                    x = w; y = r + dt;
                } else if (t < topLen + 2 * arcLen + rightLen) {
                    let dt = t - (topLen + arcLen + rightLen);
                    let angle = (dt / arcLen) * (Math.PI / 2); 
                    x = w - r + r * Math.cos(angle);
                    y = h - r + r * Math.sin(angle);
                } else if (t < topLen + 2 * arcLen + rightLen + bottomLen) {
                    let dt = t - (topLen + 2 * arcLen + rightLen);
                    x = w - r - dt; y = h;
                } else if (t < topLen + 3 * arcLen + rightLen + bottomLen) {
                    let dt = t - (topLen + 2 * arcLen + rightLen + bottomLen);
                    let angle = (dt / arcLen) * (Math.PI / 2) + Math.PI / 2; 
                    x = r + r * Math.cos(angle);
                    y = h - r + r * Math.sin(angle);
                } else if (t < topLen + 3 * arcLen + rightLen * 2 + bottomLen) {
                    let dt = t - (topLen + 3 * arcLen + rightLen + bottomLen);
                    x = 0; y = h - r - dt;
                } else {
                    let dt = t - (topLen + 3 * arcLen + rightLen * 2 + bottomLen);
                    let angle = (dt / arcLen) * (Math.PI / 2) + Math.PI; 
                    x = r + r * Math.cos(angle);
                    y = r + r * Math.sin(angle);
                }
                
                root.style.setProperty('--mouse-x', `${x}px`);
                root.style.setProperty('--mouse-y', `${y}px`);
            }
            requestAnimationFrame(animateTracing);
        }

        requestAnimationFrame(animateTracing);

        btnRoot.addEventListener('mouseenter', () => {
            isHovering = true;
        });

        btnRoot.addEventListener('mousemove', (e) => {
            const rect = btnRoot.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            root.style.setProperty('--mouse-x', `${x}px`);
            root.style.setProperty('--mouse-y', `${y}px`);
        });

        btnRoot.addEventListener('mouseleave', (e) => {
            isHovering = false;
            
            // Reconnect the automated path roughly where the mouse left
            const rect = btnRoot.getBoundingClientRect();
            const mx = Math.max(0, Math.min(w, e.clientX - rect.left));
            const my = Math.max(0, Math.min(h, e.clientY - rect.top));
            
            if (my <= r && mx >= r && mx <= w - r) { t = mx - r; } 
            else if (mx >= w - r && my <= r) { t = topLen + arcLen / 2; } 
            else if (mx >= w - r && my > r && my < h - r) { t = topLen + arcLen + (my - r); } 
            else if (mx >= w - r && my >= h - r) { t = topLen + 2*arcLen + rightLen - arcLen / 2; } 
            else if (my >= h - r && mx >= r && mx <= w - r) { t = topLen + 2*arcLen + rightLen + (w - r - mx); } 
            else if (mx <= r && my >= h - r) { t = topLen + 3*arcLen + rightLen + bottomLen - arcLen/2; } 
            else if (mx <= r && my > r && my < h - r) { t = topLen + 3*arcLen + rightLen + bottomLen + (h - r - my); } 
            else { t = perimeter - arcLen/2; }
        });

        // Initialize display
        applyProfile(dynamicDefaults); // Start in dynamic mode initially
    </script>
</body>
</html>