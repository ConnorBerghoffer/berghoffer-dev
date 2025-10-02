/**
 * GSAP setup and configuration
 * Handles GSAP imports and plugin registration
 */

// Import GSAP and plugins
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

// Configure GSAP defaults
gsap.config({
  nullTargetWarn: false,
  trialWarn: false,
});

// Export configured GSAP instance
export { gsap, ScrollTrigger, ScrollToPlugin };

// Default export for convenience
export default gsap;
