/**
 * Showcase navigation functionality
 * Handles category switching and content display
 */

export function initializeShowcase() {
  const navItems = document.querySelectorAll('.showcase-nav-item');
  const showcaseContents = document.querySelectorAll('.showcase-content');

  // Simple category switch
  function switchCategory(targetCategory: string) {
    const targetContent = document.querySelector(
      `[data-category="${targetCategory}"]`
    );
    const currentVisible = document.querySelector(
      '.showcase-content:not(.hidden)'
    );

    if (!targetContent || targetContent === currentVisible) return;

    // Update visibility classes
    showcaseContents.forEach(content => {
      if (content.getAttribute('data-category') === targetCategory) {
        content.classList.remove('hidden');
      } else {
        content.classList.add('hidden');
      }
    });
  }

  navItems.forEach(navItem => {
    navItem.addEventListener('mouseenter', function (this: HTMLElement) {
      const category = this.getAttribute('data-category');

      // Update active state
      navItems.forEach(item => {
        item.classList.remove('active', 'text-white');
        item.classList.add('text-gray-400');
      });
      this.classList.add('active', 'text-white');
      this.classList.remove('text-gray-400');

      // Switch category
      switchCategory(category!);
    });
  });

  // Set initial state - show logos by default
  const defaultCategory = 'logos';
  showcaseContents.forEach(content => {
    if (content.getAttribute('data-category') === defaultCategory) {
      content.classList.remove('hidden');
    } else {
      content.classList.add('hidden');
    }
  });
}
