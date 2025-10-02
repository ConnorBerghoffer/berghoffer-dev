/**
 * Navigation functionality with GSAP animations
 * Handles moving navigation and smooth scrolling
 */

import { gsap, ScrollTrigger, ScrollToPlugin } from './gsap-setup';

export function initializeMovingNavigation() {
  // Get navigation elements
  const navContainer = document.getElementById('nav-container');
  const navLinks = document.querySelectorAll('nav a[data-section]');
  const sections = document.querySelectorAll('section[id]');

  if (!navContainer || navLinks.length === 0 || sections.length === 0) {
    console.warn('Navigation elements not found');
    return;
  }

  // Function to update navigation position and active states
  function updateNavigationPosition(
    index: number,
    navLink: HTMLElement | null
  ) {
    if (!navContainer || !navLink) return;

    // Calculate the position to move the nav container so active item sits just above center
    const navContainerHeight = navContainer.offsetHeight;
    const sidebarHeight = window.innerHeight;
    const centerY = sidebarHeight / 2;
    const itemHeight = 48; // Height based on py-4 (16px top + 16px bottom + text height)
    const offsetUp = 47; // Move up 47px from center
    const targetY = centerY - index * itemHeight - itemHeight / 2 - offsetUp;

    // Update active states
    navLinks.forEach((link: Element) => {
      const htmlLink = link as HTMLElement;
      htmlLink.style.color = '#595959';
    });
    navLink.style.color = '#f3f3f3';

    // Animate the container to the new position
    gsap.to(navContainer, {
      y: targetY,
      duration: 0.8,
      ease: 'power2.out',
    });
  }

  // Set up the moving navigation system
  function setupMovingNavigation() {
    if (!navContainer) return;

    // Set initial position - HOME should be just above center
    const sidebarHeight = window.innerHeight;
    const centerY = sidebarHeight / 2;
    const itemHeight = 48; // Height based on py-4 (16px top + 16px bottom + text height)
    const offsetUp = 47; // Move up 47px from center
    const initialY = centerY - 0 * itemHeight - itemHeight / 2 - offsetUp; // HOME is index 0
    gsap.set(navContainer, { y: initialY });

    // Set up scroll trigger for each section
    sections.forEach((section, index) => {
      const sectionId = section.getAttribute('id');
      if (!sectionId) return;

      const navLink = document.querySelector(
        `[data-section="${sectionId}"]`
      ) as HTMLElement | null;

      ScrollTrigger.create({
        trigger: section,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => {
          updateNavigationPosition(index, navLink);
        },
        onEnterBack: () => {
          updateNavigationPosition(index, navLink);
        },
      });
    });
  }

  // Initialize the navigation
  setupMovingNavigation();

  // Handle manual navigation clicks with section collapsing
  navLinks.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const targetSection = link.getAttribute('data-section');
      if (!targetSection) return;

      const targetElement = document.getElementById(targetSection);
      if (targetElement) {
        animateToSection(targetElement, targetSection);
      }
    });
  });

  // Function to animate to section with collapsing intermediate sections
  function animateToSection(
    targetElement: HTMLElement,
    targetSectionId: string
  ) {
    const currentScrollY = window.scrollY;
    const targetScrollY = targetElement.offsetTop;
    const isScrollingDown = targetScrollY > currentScrollY;

    // Get all sections between current and target
    const allSections = Array.from(sections) as HTMLElement[];
    const currentSectionIndex = allSections.findIndex(section => {
      const rect = section.getBoundingClientRect();
      return (
        rect.top <= window.innerHeight / 2 &&
        rect.bottom >= window.innerHeight / 2
      );
    });

    const targetSectionIndex = allSections.findIndex(
      section => section.id === targetSectionId
    );

    // Create timeline for smooth animation
    const tl = gsap.timeline();

    if (isScrollingDown) {
      // Scrolling down - collapse sections between current and target
      for (let i = currentSectionIndex + 1; i < targetSectionIndex; i++) {
        const section = allSections[i];
        if (section) {
          tl.to(
            section,
            {
              height: 0,
              marginTop: 0,
              marginBottom: 0,
              paddingTop: 0,
              paddingBottom: 0,
              duration: 0.3,
              ease: 'power2.inOut',
            },
            0
          );
        }
      }

      // Scroll to target
      tl.to(
        window,
        {
          duration: 0.8,
          scrollTo: {
            y: targetElement,
            offsetY: 0,
          },
          ease: 'power2.inOut',
        },
        0.1
      );

      // Expand target section and restore intermediate sections
      tl.to(
        targetElement,
        {
          height: 'auto',
          duration: 0.4,
          ease: 'power2.out',
        },
        0.5
      );

      // Restore intermediate sections
      for (let i = currentSectionIndex + 1; i < targetSectionIndex; i++) {
        const section = allSections[i];
        if (section) {
          tl.to(
            section,
            {
              height: 'auto',
              marginTop: 'auto',
              marginBottom: 'auto',
              paddingTop: 'auto',
              paddingBottom: 'auto',
              duration: 0.3,
              ease: 'power2.out',
            },
            0.8
          );
        }
      }
    } else {
      // Scrolling up - collapse sections between current and target
      for (let i = targetSectionIndex + 1; i < currentSectionIndex; i++) {
        const section = allSections[i];
        if (section) {
          tl.to(
            section,
            {
              height: 0,
              marginTop: 0,
              marginBottom: 0,
              paddingTop: 0,
              paddingBottom: 0,
              duration: 0.3,
              ease: 'power2.inOut',
            },
            0
          );
        }
      }

      // Scroll to target
      tl.to(
        window,
        {
          duration: 0.8,
          scrollTo: {
            y: targetElement,
            offsetY: 0,
          },
          ease: 'power2.inOut',
        },
        0.1
      );

      // Expand target section and restore intermediate sections
      tl.to(
        targetElement,
        {
          height: 'auto',
          duration: 0.4,
          ease: 'power2.out',
        },
        0.5
      );

      // Restore intermediate sections
      for (let i = targetSectionIndex + 1; i < currentSectionIndex; i++) {
        const section = allSections[i];
        if (section) {
          tl.to(
            section,
            {
              height: 'auto',
              marginTop: 'auto',
              marginBottom: 'auto',
              paddingTop: 'auto',
              paddingBottom: 'auto',
              duration: 0.3,
              ease: 'power2.out',
            },
            0.8
          );
        }
      }
    }
  }
}
