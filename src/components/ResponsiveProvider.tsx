/**
 * ResponsiveProvider component for Astro
 * Provides responsive breakpoint detection with loading states
 */

import React, { createContext, useContext, ReactNode, JSX } from 'react';
import { useResponsive, type MediaQueryResult } from '../hooks/useMediaQuery';

// Create context for responsive state
const ResponsiveContext = createContext<MediaQueryResult | null>(null);

export interface ResponsiveProviderProps {
  children: ReactNode;
  showLoader?: boolean;
  loaderMessage?: string;
}

/**
 * ResponsiveProvider component that manages breakpoint detection
 * Shows loader while breakpoints are being determined
 */
export function ResponsiveProvider({
  children,
  showLoader = true,
  loaderMessage = 'Detecting screen size...',
}: ResponsiveProviderProps): JSX.Element {
  const responsive = useResponsive();

  // Show loader while determining breakpoint
  if (showLoader && responsive.isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[200px] space-y-4">
        <div className="h-8 w-8 animate-spin">
          <svg
            className="h-full w-full text-warmBrown"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        </div>
        <p className="text-charcoal/70 text-sm font-body">{loaderMessage}</p>
      </div>
    );
  }

  return (
    <ResponsiveContext.Provider value={responsive}>
      {children}
    </ResponsiveContext.Provider>
  );
}

/**
 * Hook to access responsive context
 * Must be used within ResponsiveProvider
 */
export function useResponsiveContext(): MediaQueryResult {
  const context = useContext(ResponsiveContext);
  if (!context) {
    throw new Error(
      'useResponsiveContext must be used within ResponsiveProvider'
    );
  }
  return context;
}

/**
 * Component for conditional rendering based on breakpoints
 */
export interface ResponsiveProps {
  children: ReactNode;
  largeDesktop?: boolean;
  desktop?: boolean;
  mobile?: boolean;
  smallMobile?: boolean;
  fallback?: ReactNode;
}

export function Responsive({
  children,
  largeDesktop,
  desktop,
  mobile,
  smallMobile,
  fallback,
}: ResponsiveProps): JSX.Element | null {
  const { isLargeDesktop, isDesktop, isMobile, isSmallMobile } =
    useResponsiveContext();

  // Show content if conditions match
  if (largeDesktop && isLargeDesktop) return <>{children}</>;
  if (desktop && isDesktop) return <>{children}</>;
  if (mobile && isMobile) return <>{children}</>;
  if (smallMobile && isSmallMobile) return <>{children}</>;

  // Show fallback if provided
  if (fallback) return <>{fallback}</>;

  // Don't render anything if conditions don't match
  return null;
}

/**
 * Large Desktop-only component wrapper (1920px+)
 */
export function LargeDesktopOnly({
  children,
  fallback,
}: {
  children: ReactNode;
  fallback?: ReactNode;
}): JSX.Element | null {
  return (
    <Responsive largeDesktop fallback={fallback}>
      {children}
    </Responsive>
  );
}

/**
 * Desktop-only component wrapper (1024px-1919px)
 */
export function DesktopOnly({
  children,
  fallback,
}: {
  children: ReactNode;
  fallback?: ReactNode;
}): JSX.Element | null {
  return (
    <Responsive desktop fallback={fallback}>
      {children}
    </Responsive>
  );
}

/**
 * Mobile-only component wrapper (up to 1023px)
 */
export function MobileOnly({
  children,
  fallback,
}: {
  children: ReactNode;
  fallback?: ReactNode;
}): JSX.Element | null {
  return (
    <Responsive mobile fallback={fallback}>
      {children}
    </Responsive>
  );
}

/**
 * Small Mobile-only component wrapper (up to 375px)
 */
export function SmallMobileOnly({
  children,
  fallback,
}: {
  children: ReactNode;
  fallback?: ReactNode;
}): JSX.Element | null {
  return (
    <Responsive smallMobile fallback={fallback}>
      {children}
    </Responsive>
  );
}
