/**
 * Responsive breakpoint configuration
 * Use these constants for consistent breakpoint management across the application
 */
export const BREAKPOINTS = {
  // Large Desktop: 1920px and above
  largeDesktop: '(min-device-width: 1920px)',
  // Desktop: 1024px to 1919px
  desktop: '(min-device-width: 1024px) and (max-device-width: 1919px)',
  // Mobile: up to 1023px
  mobile: '(max-device-width: 1023px)',
  // Small Mobile: up to 375px
  smallMobile: '(max-device-width: 375px)',
  // Alternative viewport-based queries (use when device-width is not appropriate)
  largeDesktopViewport: '(min-width: 1920px)',
  desktopViewport: '(min-width: 1024px) and (max-width: 1919px)',
  mobileViewport: '(max-width: 1023px)',
  smallMobileViewport: '(max-width: 375px)',
} as const;

export type BreakpointKey = keyof typeof BREAKPOINTS;

/**
 * Media query hook return type
 */
export interface MediaQueryResult {
  isLargeDesktop: boolean;
  isDesktop: boolean;
  isMobile: boolean;
  isSmallMobile: boolean;
  isLoading: boolean;
}

/**
 * Breakpoint utilities for Tailwind CSS classes
 */
export const BREAKPOINT_CLASSES = {
  smallMobile: 'max-sm',
  mobile: 'max-lg',
  desktop: 'lg:',
  largeDesktop: 'xl:',
} as const;
