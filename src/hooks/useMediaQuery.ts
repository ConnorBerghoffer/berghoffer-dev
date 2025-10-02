/**
 * Client-side media query hook for Astro components
 * This hook provides responsive breakpoint detection with proper SSR handling
 */

import { useState, useEffect } from 'react';
import { BREAKPOINTS, type MediaQueryResult } from '../types/breakpoints';

/**
 * Custom hook for media query detection
 * @param query - Media query string
 * @returns boolean indicating if the query matches
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    // Mark as client-side
    setIsClient(true);

    // Check if window is available (client-side)
    if (typeof window === 'undefined') return;

    // eslint-disable-next-line no-undef
    const mediaQueryList = window.matchMedia(query);

    // Set initial state
    setMatches(mediaQueryList.matches);

    // Create handler function
    const handleChange = (event: MediaQueryListEvent): void => {
      setMatches(event.matches);
    };

    // Add listener
    mediaQueryList.addEventListener('change', handleChange);

    // Cleanup
    return (): void => {
      mediaQueryList.removeEventListener('change', handleChange);
    };
  }, [query]);

  // Return false during SSR to prevent hydration mismatches
  return isClient ? matches : false;
}

/**
 * Hook for responsive breakpoint detection
 * Returns all breakpoint states with loading indicator
 */
export function useResponsive(): MediaQueryResult {
  const isLargeDesktop = useMediaQuery(BREAKPOINTS.largeDesktop);
  const isDesktop = useMediaQuery(BREAKPOINTS.desktop);
  const isMobile = useMediaQuery(BREAKPOINTS.mobile);
  const isSmallMobile = useMediaQuery(BREAKPOINTS.smallMobile);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return {
    isLargeDesktop,
    isDesktop,
    isMobile,
    isSmallMobile,
    isLoading: !isClient || (!isLargeDesktop && !isDesktop && !isMobile),
  };
}

/**
 * Hook for specific breakpoint detection
 * @param breakpoint - Breakpoint key from BREAKPOINTS
 */
export function useBreakpoint(breakpoint: keyof typeof BREAKPOINTS): boolean {
  return useMediaQuery(BREAKPOINTS[breakpoint]);
}
