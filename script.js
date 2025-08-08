document.addEventListener('DOMContentLoaded', function() {
  // Initial animation for sections
  const sections = document.querySelectorAll('.section');
  
  // Function to check if element is in viewport
  function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
      rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 0.75
    );
  }
  
  // Function to handle scroll events
  function handleScroll() {
    let scrollingUp = false;
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      scrollingUp = scrollTop < lastScrollTop;
      lastScrollTop = scrollTop;
      
      sections.forEach(section => {
        if (isInViewport(section)) {
          if (scrollingUp) {
            section.classList.add('visible');
          }
        }
      });
    }, { passive: true });
  }
  
  // Initialize scroll handling
  handleScroll();
  
  // Show first section immediately
  if (sections.length > 0) {
    sections[0].classList.add('visible');
  }
  
  // Scroll indicator click handler
  const scrollIndicator = document.querySelector('.scroll-indicator');
  if (scrollIndicator) {
    scrollIndicator.addEventListener('click', function() {
      window.scrollBy({
        top: -window.innerHeight * 0.8,
        behavior: 'smooth'
      });
    });
  }
  
  // Animate remaining sections when scrolling up
  let lastScrollPosition = window.scrollY;
  
  window.addEventListener('scroll', function() {
    const currentScrollPosition = window.scrollY;
    const scrollDirection = currentScrollPosition < lastScrollPosition ? 'up' : 'down';
    lastScrollPosition = currentScrollPosition;
    
    if (scrollDirection === 'up') {
      sections.forEach((section, index) => {
        if (isInViewport(section)) {
          setTimeout(() => {
            section.classList.add('visible');
          }, index * 150);
        }
      });
    }
  });
});