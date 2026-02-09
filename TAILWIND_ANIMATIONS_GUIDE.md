# Tailwind CSS Animation Tricks & Techniques

## 1. Group Hover Animations

### Basic Group Hover
```jsx
<div className="group">
  <div className="transform group-hover:scale-110 transition-transform duration-300">
    Scales on parent hover
  </div>
</div>
```

### Group Hover with Multiple Children
```jsx
<div className="group">
  <img className="group-hover:scale-105 transition-transform" />
  <h3 className="group-hover:text-blue-500 transition-colors" />
  <p className="group-hover:translate-x-2 transition-transform" />
</div>
```

## 2. Transform Animations

### Scale Animations
```jsx
// Hover scale
<div className="hover:scale-105 transition-transform duration-300" />
<div className="hover:scale-x-110 hover:scale-y-90 transition-transform" />

// Click scale
<button className="active:scale-95 transition-transform" />

// Group hover scale
<div className="group-hover:scale-110 transition-transform" />
```

### Translate Animations
```jsx
// Slide up/down
<div className="translate-y-16 hover:translate-y-0 transition-transform" />
<div className="transform -translate-y-full hover:translate-y-0 transition-all duration-500" />

// Slide left/right
<div className="translate-x-8 hover:translate-x-0 transition-transform" />

// Diagonal movement
<div className="translate-x-4 translate-y-4 hover:translate-x-0 hover:translate-y-0 transition-transform" />
```

### Rotate Animations
```jsx
// Simple rotation
<div className="hover:rotate-12 transition-transform" />
<div className="rotate-45 hover:rotate-0 transition-transform" />

// 360 spin
<div className="hover:rotate-180 transition-transform duration-500" />

// Arrow rotation
<svg className="transform group-hover:rotate-90 transition-transform" />
```

### Skew Animations
```jsx
<div className="hover:skew-x-12 transition-transform" />
<div className="hover:skew-y-6 transition-transform" />
```

## 3. Opacity & Visibility Animations

### Fade In/Out
```jsx
<div className="opacity-0 hover:opacity-100 transition-opacity" />
<div className="group-hover:opacity-50 transition-opacity" />

// Fade with scale
<div className="opacity-0 scale-95 hover:opacity-100 hover:scale-100 transition-all" />
```

### Backdrop Blur
```jsx
<div className="backdrop-blur-none hover:backdrop-blur-sm transition-all" />
```

## 4. Color Animations

### Background Colors
```jsx
<div className="bg-blue-500 hover:bg-blue-600 transition-colors" />
<div className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-purple-500 hover:to-pink-500 transition-all duration-1000" />
```

### Text Colors
```jsx
<h1 className="text-gray-800 hover:text-blue-500 transition-colors" />
<p className="group-hover:text-white transition-colors" />
```

### Border Colors
```jsx
<div className="border border-gray-300 hover:border-blue-500 transition-colors" />
```

## 5. Size Animations

### Width/Height
```jsx
<div className="w-0 hover:w-full transition-all duration-500" />
<div className="h-1 hover:h-4 transition-all" />

// Progress bar effect
<div className="w-0 group-hover:w-full bg-blue-500 h-1 transition-all duration-1000" />
```

### Max Width/Height
```jsx
<div className="max-h-0 hover:max-h-96 overflow-hidden transition-all duration-500" />
<div className="max-w-0 hover:max-w-xs overflow-hidden transition-all" />
```

## 6. Shadow Animations

### Box Shadows
```jsx
<div className="shadow-md hover:shadow-xl transition-shadow" />
<div className="shadow-none hover:shadow-2xl transition-shadow" />

// Custom shadows
<div className="hover:shadow-[0_20px_50px_rgba(8,_112,_184,_0.7)] transition-shadow" />
```

### Drop Shadows
```jsx
<div className="drop-shadow-md hover:drop-shadow-xl transition-all" />
```

## 7. Advanced Animation Combinations

### Card Hover Effect
```jsx
<div className="group bg-white rounded-lg shadow-md hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300">
  <img className="group-hover:scale-105 transition-transform duration-300" />
  <div className="group-hover:bg-blue-50 transition-colors" />
</div>
```

### Button Animations
```jsx
// Slide in background
<button className="relative overflow-hidden bg-blue-500 text-white px-6 py-2 transition-colors duration-300 before:absolute before:inset-0 before:bg-blue-600 before:transform before:-translate-x-full hover:before:translate-x-0 before:transition-transform before:duration-300">
  Hover Me
</button>

// Pulse on hover
<button className="hover:animate-pulse bg-red-500 text-white px-4 py-2 rounded" />

// Scale and glow
<button className="bg-green-500 text-white px-4 py-2 rounded hover:scale-105 hover:shadow-[0_0_15px_rgba(34,197,94,0.5)] transition-all" />
```

### Text Animations
```jsx
// Typewriter effect (with custom CSS)
<span className="animate-pulse border-r-2 border-blue-500" />

// Gradient text animation
<h1 className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent bg-[length:200%] animate-[gradient_3s_ease-in-out_infinite]" />
```

## 8. Keyframe Animations (Built-in)

### Spin
```jsx
<div className="animate-spin" />          // Continuous spin
<div className="animate-spin duration-1000" />  // Custom duration
```

### Ping
```jsx
<div className="animate-ping" />          // Ping effect (scale + fade)
```

### Pulse
```jsx
<div className="animate-pulse" />         // Fade in/out
```

### Bounce
```jsx
<div className="animate-bounce" />        // Bounce up/down
```

## 9. Custom Timing & Easing

### Duration Classes
```jsx
<div className="transition-all duration-75" />     // 75ms
<div className="transition-all duration-100" />    // 100ms
<div className="transition-all duration-150" />    // 150ms
<div className="transition-all duration-200" />    // 200ms
<div className="transition-all duration-300" />    // 300ms (default)
<div className="transition-all duration-500" />    // 500ms
<div className="transition-all duration-700" />    // 700ms
<div className="transition-all duration-1000" />   // 1000ms
```

### Easing Functions
```jsx
<div className="transition-all ease-linear" />     // Linear
<div className="transition-all ease-in" />         // Ease in
<div className="transition-all ease-out" />        // Ease out
<div className="transition-all ease-in-out" />     // Ease in-out (default)
```

### Delay
```jsx
<div className="transition-all delay-75" />
<div className="transition-all delay-100" />
<div className="transition-all delay-150" />
<div className="transition-all delay-200" />
<div className="transition-all delay-300" />
<div className="transition-all delay-500" />
<div className="transition-all delay-700" />
<div className="transition-all delay-1000" />
```

## 10. Complex Animation Patterns

### Staggered Animations
```jsx
<div className="space-y-4">
  <div className="transform transition-all duration-300 delay-100 translate-x-8 group-hover:translate-x-0" />
  <div className="transform transition-all duration-300 delay-200 translate-x-8 group-hover:translate-x-0" />
  <div className="transform transition-all duration-300 delay-300 translate-x-8 group-hover:translate-x-0" />
</div>
```

### Loading Animations
```jsx
// Skeleton loading
<div className="animate-pulse bg-gray-300 h-4 rounded" />

// Spinning loader
<div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500" />

// Dots animation (requires custom CSS)
<div className="flex space-x-1">
  <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
  <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
  <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" />
</div>
```

### Reveal Animations
```jsx
// Slide up reveal
<div className="transform translate-y-16 transition-transform duration-1000 group-hover:translate-y-0" />

// Scale reveal
<div className="transform scale-0 transition-transform duration-500 group-hover:scale-100" />

// Rotation reveal
<div className="transform rotate-180 transition-transform duration-700 group-hover:rotate-0" />
```

## 11. Focus Animations

### Form Focus
```jsx
<input className="border-2 border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200" />

// Scale on focus
<input className="transform focus:scale-105 transition-transform" />
```

### Button Focus
```jsx
<button className="focus:ring-4 focus:ring-blue-300 focus:scale-105 transition-all" />
```

## 12. Scroll Animations (with Intersection Observer)

### Basic scroll reveal pattern
```jsx
// Use with Intersection Observer API
<div className="transform translate-y-16 opacity-0 transition-all duration-1000 data-[visible=true]:translate-y-0 data-[visible=true]:opacity-100" />
```

## 13. CSS Variables for Dynamic Animations

### Custom properties
```jsx
<div 
  className="transition-all duration-500"
  style={{
    transform: `translateY(${isVisible ? '0' : '64px'})`,
    opacity: isVisible ? '1' : '0'
  }}
/>
```

## 14. Performance Tips

### Use transform over position
```jsx
// ✅ Good (uses transform)
<div className="transform translate-x-4 transition-transform" />

// ❌ Avoid (uses layout)
<div className="left-4 transition-all" />
```

### Use will-change for complex animations
```jsx
<div className="will-change-transform hover:scale-110 transition-transform" />
```

### Prefer transform and opacity
```jsx
// ✅ GPU accelerated
<div className="transform scale-110 opacity-50 transition-all" />

// ❌ Layout triggering
<div className="w-full h-full transition-all" />
```

## 15. Dark Mode Animations

### Theme transitions
```jsx
<div className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white transition-colors duration-300" />
```

## 16. Mobile-Specific Animations

### Touch-friendly animations
```jsx
// Reduce motion on mobile
<div className="transform hover:scale-105 transition-transform motion-reduce:transform-none" />

// Different animations per screen size
<div className="md:hover:scale-110 hover:scale-105 transition-transform" />
```

## 17. Animation Libraries Integration

### For complex animations, consider:
- **Framer Motion** (React)
- **React Spring** (React)
- **AOS (Animate On Scroll)**
- **GSAP** with Tailwind
- **Lottie** for vector animations

## Best Practices

1. **Keep transitions under 300ms** for UI interactions
2. **Use easing functions** for natural movement
3. **Provide reduced-motion alternatives** for accessibility
4. **Test on slower devices** for performance
5. **Use transform and opacity** for best performance
6. **Group related animations** with consistent timing
7. **Avoid animating layout properties** (width, height, position)

## Accessibility Considerations

```jsx
// Respect user preferences
<div className="motion-reduce:transition-none transition-transform" />

// Provide focus indicators
<button className="focus-visible:ring-4 focus-visible:ring-blue-300 transition-all" />
```