/**
 * Futuristic Animation Engine - Re-triggers animations on every scroll
 */

class CyberAnimations {
  constructor() {
    this.animatedElements = [];
    this.observers = [];
    this.init();
  }

  init() {
    this.setupIntersectionObserver();
    this.setupParallax();
    this.setupMagneticElements();
    this.initializeAnimations();
  }

  setupIntersectionObserver() {
    // Create observer for animation triggers
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const element = entry.target;
        
        if (entry.isIntersecting) {
          // Element is in viewport - animate in
          element.classList.add('animated');
          this.triggerSpecialEffects(element);
        } else {
          // Element is out of viewport - reset for re-trigger
          element.classList.remove('animated');
        }
      });
    }, {
      threshold: 0.2,
      rootMargin: '0px 0px -50px 0px'
    });

    // Observe all elements with data-animate
    document.querySelectorAll('[data-animate]').forEach(element => {
      observer.observe(element);
      this.animatedElements.push(element);
    });

    this.observers.push(observer);
  }

  triggerSpecialEffects(element) {
    const animationType = element.getAttribute('data-animate');
    
    switch (animationType) {
      case 'counter':
        this.animateCounter(element);
        break;
      case 'typewriter':
        this.typewriterEffect(element);
        break;
      case 'glitch-text':
        this.glitchText(element);
        break;
      case 'neon-flicker':
        this.neonFlicker(element);
        break;
    }
  }

  animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target') || element.textContent);
    const duration = parseInt(element.getAttribute('data-duration')) || 2000;
    const start = 0;
    const startTime = performance.now();

    const updateCounter = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function for smooth animation
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(start + (target - start) * easeOut);
      
      element.textContent = current.toLocaleString();
      
      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      }
    };

    requestAnimationFrame(updateCounter);
  }

  typewriterEffect(element) {
    const text = element.getAttribute('data-text') || element.textContent;
    const speed = parseInt(element.getAttribute('data-speed')) || 50;
    element.textContent = '';
    
    let i = 0;
    const typeWriter = () => {
      if (i < text.length) {
        element.textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, speed);
      } else {
        // Add cursor blink effect
        element.innerHTML += '<span class="cursor">|</span>';
      }
    };
    
    typeWriter();
  }

  glitchText(element) {
    const originalHTML = element.innerHTML;
    const originalText = element.textContent;
    const chars = '!<>-_\\/[]{}—=+*^?#________';
    
    let iterations = 0;
    const glitchInterval = setInterval(() => {
      const glitchedText = originalText
        .split("")
        .map((letter, index) => {
          if (index < iterations) {
            return originalText[index];
          }
          return chars[Math.floor(Math.random() * chars.length)];
        })
        .join("");
      
      // Apply glitch effect while preserving styling
      if (iterations >= originalText.length) {
        clearInterval(glitchInterval);
        element.innerHTML = originalHTML;
      } else {
        element.textContent = glitchedText;
      }
      
      iterations += 1 / 3;
    }, 30);
  }

  neonFlicker(element) {
    const flickerDuration = 1000;
    const flickerInterval = 100;
    
    let elapsed = 0;
    const flicker = setInterval(() => {
      element.style.opacity = Math.random() > 0.5 ? '1' : '0.3';
      elapsed += flickerInterval;
      
      if (elapsed >= flickerDuration) {
        clearInterval(flicker);
        element.style.opacity = '1';
      }
    }, flickerInterval);
  }

  setupParallax() {
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    
    if (parallaxElements.length === 0) return;

    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      
      parallaxElements.forEach(element => {
        const speed = parseFloat(element.getAttribute('data-parallax')) || 0.5;
        const yPos = -(scrolled * speed);
        element.style.transform = `translate3d(0, ${yPos}px, 0)`;
      });
    });
  }

  setupMagneticElements() {
    const magneticElements = document.querySelectorAll('.magnetic');
    
    magneticElements.forEach(element => {
      element.addEventListener('mousemove', (e) => {
        const rect = element.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        const moveX = x * 0.1;
        const moveY = y * 0.1;
        
        element.style.transform = `translate(${moveX}px, ${moveY}px)`;
      });
      
      element.addEventListener('mouseleave', () => {
        element.style.transform = 'translate(0, 0)';
      });
    });
  }

  initializeAnimations() {
    // Add CSS for cursor blink
    const style = document.createElement('style');
    style.textContent = `
      .cursor {
        animation: blink 1s infinite;
      }
      
      @keyframes blink {
        0%, 50% { opacity: 1; }
        51%, 100% { opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }

  // Method to refresh observers when new elements are added
  refreshObservers() {
    // Disconnect existing observers
    this.observers.forEach(observer => observer.disconnect());
    this.observers = [];
    this.animatedElements = [];
    
    // Reinitialize
    this.setupIntersectionObserver();
  }

  // Destroy method for cleanup
  destroy() {
    this.observers.forEach(observer => observer.disconnect());
    this.observers = [];
    this.animatedElements = [];
  }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  window.cyberAnimations = new CyberAnimations();
});

// Refresh observers when new content is loaded
window.addEventListener('load', () => {
  if (window.cyberAnimations) {
    window.cyberAnimations.refreshObservers();
  }
});