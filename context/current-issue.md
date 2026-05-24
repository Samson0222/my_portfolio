# Awards Section: Carousel Fixes & Theme Alignment

Please implement the following strict fixes to the Awards Carousel (`Component 4`) to align it with our established global theme and resolve responsive layout bugs.

## 1. Card Backgrounds & Text Colors (Strict Theme Enforcement)
The cards are currently ignoring the Dark Mode theme variables. 
* **Light Mode:** Card background should be `#FFFFFF` at `40%` opacity (or `#F2F8F8` with high transparency) and `backdrop-filter: blur(16px)`. Primary text MUST be `#15332D`.
* **Dark Mode:** Card background MUST be our deep navy surface color `#1A2B4C` at `40%` opacity with `backdrop-filter: blur(16px)`. Do not use white cards in dark mode. Primary text MUST be `#E7F1FF`.

## 2. Remove Animated Glare & Update Glow Effects
* **Action:** Completely remove the animated 1px CSS glare border. It conflicts with the background WebGL effects.
* **Glow instead of Shadow:** Remove standard black `shadow-lg` or `box-shadow` classes from the active center card. Replace them with a thematic outer glow:
    * *Light Mode:* `drop-shadow-[0_0_20px_rgba(239,162,105,0.4)]`
    * *Dark Mode:* `drop-shadow-[0_0_20px_rgba(255,197,45,0.4)]`

## 3. Corner Accents & Icon Gradients (CSS Masking)
Do not use raw SVG strokes for the corner ornaments and center icons, as they are hard to tint with our theme gradients.
* **Action:** Implement CSS `mask-image`. Render a `div` that uses the primary theme gradient (`bg-gradient-to-br from-[var(--accent-from)] to-[var(--accent-to)]`), and use the SVG shape as the `mask-image` (`WebkitMaskImage`). This ensures the ornaments and icons dynamically inherit the vibrant Light (Orange) and Dark (Yellow) gradients perfectly.

## 4. Carousel Scrollbar & Floating Navigation Fixes
* **Kill the Scrollbar:** Wrap the entire carousel sliding track in a parent container with `w-full overflow-hidden`. The browser's horizontal scrollbar must NEVER appear.
* **Floating Desktop Buttons:** * The left/right navigation buttons must be absolutely positioned (`absolute z-20`) floating over the left and right edges of the carousel container. 
    * Style them with a glassmorphism circular background (`backdrop-blur-md bg-white/10` in dark mode, `bg-black/5` in light mode) so they don't block the cards behind them.
* **Mobile Behavior:** * Hide the navigation buttons completely on screens `<768px` (e.g., use `hidden md:flex`).
    * Ensure Framer Motion's `drag="x"` and `dragElastic` are properly configured so mobile users can easily swipe left and right to navigate the loop.