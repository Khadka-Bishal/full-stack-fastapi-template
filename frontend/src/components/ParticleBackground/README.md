# ParticleBackground Component

A React component that creates an animated particle background with floating particles moving in different directions.

## Features

- **Multiple particle sizes**: Small, medium, and large particles
- **Various colors**: Blue, purple, teal, and pink variations with transparency
- **Dynamic animations**: Particles move in 6 different directions (up, down, left, right, diagonal-up, diagonal-down)
- **Smooth performance**: Uses CSS transforms and hardware acceleration
- **Responsive**: Adapts to different screen sizes
- **Accessibility**: Respects `prefers-reduced-motion` setting
- **Non-intrusive**: Positioned behind content with `pointer-events-none`

## Implementation Details

- **18 particles** with randomized properties
- **12-32 second** animation durations for variety
- **0-8 second** animation delays to stagger particle movement
- **Low opacity** (30%) to ensure readability of content above
- **Blur effect** for a subtle, dreamy appearance
- **Fixed positioning** ensures particles appear on all pages

## Usage

The component is automatically included in the root layout and appears on all pages. No additional configuration is required.

## Technical Notes

- Uses CSS custom properties for dynamic animation timing
- Includes accessibility considerations for reduced motion preferences
- Optimized for performance with hardware-accelerated transforms
- Uses Tailwind CSS classes for styling and responsiveness