# Hero Section: Responsive Scaling & Button Fix

Please execute the following structural fixes on the Hero Section (`Component 2`) to ensure it degrades gracefully on intermediate (half-screen/tablet) viewports.

## 1. Fix Button Vertical Distortion
The CTA buttons are currently stretching vertically because they are inside a container trying to fill the `h-full` height of the adjacent ID Badge.
* **Action:** Ensure the buttons maintain their exact shape regardless of the parent column's height.
* **Implementation:** * Wrap the two CTA buttons in a container `div`.
    * Apply `mt-auto` to this container to push it to the bottom of the column without stretching the buttons themselves.
    * Ensure the buttons themselves do NOT have `h-full` or `flex-1` applied vertically. They should dictate their own height using standard vertical padding (e.g., `py-3` or `py-4`).

## 2. Proportional Scaling (Intermediate Screens)
To make the half-screen view more comfortable, we need to scale down both the ID Badge and the Typography proportionally before the layout collapses into a vertical stack.
* **ID Badge Scaling (`lg:` to `xl:` breakpoints):**
    * Reduce the max-width of the ID Badge slightly on medium/large screens so it doesn't dominate the layout. 
    * Reduce its internal padding from `p-6` to `p-4` or `p-5` on smaller screens.
    * Slightly reduce the size of the inner portrait square (e.g., adjust the aspect ratio container or icon size).
* **Typography Scaling:**
    * Scale down the `h1` headline dynamically using Tailwind's fluid responsive classes. For example, `text-4xl lg:text-5xl xl:text-6xl` to ensure the text shrinks proportionally alongside the card.
    * Reduce the horizontal gap between the ID Badge and the Text column from `gap-12` to `gap-8` on intermediate screens.

## 3. Graceful Vertical Stacking (`md` breakpoint)
If the screen width drops below the point where a 2-column layout looks premium (typically `< 1024px` or `< 768px` depending on container width):
* Force the layout to stack vertically (`flex-col`).
* When stacked, ensure the ID Badge automatically centers itself (`mx-auto` and a constrained `max-w-sm`) rather than stretching to the full width of the screen.
* Ensure the text column also completely centers its content (`text-center`, `items-center`) when stacked.