/**
 * Shared Components System for Futuristic Website
 */

class ComponentManager {
  constructor() {
    this.components = {};
    this.init();
  }

  async init() {
    await this.loadComponents();
    this.setupNavigation();
    this.setupScrollProgress();
  }

  async loadComponents() {
    try {
      // Load header
      const headerResponse = await fetch('./partials/header.html');
      if (headerResponse.ok) {
        this.components.header = await headerResponse.text();
        this.injectHeader();
      }

      // Load footer
      const footerResponse = await fetch('./partials/footer.html');
      if (footerResponse.ok) {
        this.components.footer = await footerResponse.text();
        this.injectFooter();
      }
    } catch (error) {
      console.warn('Could not load shared components:', error);
      // Fallback to inline components if partials don't exist
      this.createInlineComponents();
    }
  }

  injectHeader() {
    const headerContainer = document.getElementById('header-container');
    if (headerContainer && this.components.header) {
      headerContainer.innerHTML = this.components.header;
    }
  }

  injectFooter() {
    const footerContainer = document.getElementById('footer-container');
    if (footerContainer && this.components.footer) {
      footerContainer.innerHTML = this.components.footer;
    }
  }

  createInlineComponents() {
    // This method creates components if partials are not available
    this.createInlineHeader();
    this.createInlineFooter();
  }

  createInlineHeader() {
    const headerContainer = document.getElementById('header-container');
    if (headerContainer) {
      headerContainer.innerHTML = `
        <nav class="fixed w-full top-0 z-50 glass-card border-b border-cyan-500/20">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between items-center h-20">
              <div class="flex-shrink-0">
                <h1 class="text-2xl font-bold holo-text font-mono">CYBER ACADEMY</h1>
              </div>
              <div class="hidden md:block">
                <div class="ml-10 flex items-baseline space-x-8">
                  <a href="index.html" class="nav-link" data-page="home">HOME</a>
                  <a href="about.html" class="nav-link" data-page="about">ABOUT</a>
                  <a href="services.html" class="nav-link" data-page="services">SERVICES</a>
                  <a href="courses.html" class="nav-link" data-page="courses">COURSES</a>
                  <a href="testimonials.html" class="nav-link" data-page="testimonials">TESTIMONIALS</a>
                  <a href="contact.html" class="nav-link" data-page="contact">CONTACT</a>
                </div>
              </div>
              <div class="md:hidden">
                <button id="mobile-menu-btn" class="text-cyan-400 hover:text-cyan-300 focus:outline-none">
                  <i class="fas fa-bars text-xl"></i>
                </button>
              </div>
            </div>
            <div id="mobile-menu" class="hidden md:hidden pb-4">
              <div class="space-y-1">
                <a href="index.html" class="nav-link-mobile" data-page="home">HOME</a>
                <a href="about.html" class="nav-link-mobile" data-page="about">ABOUT</a>
                <a href="services.html" class="nav-link-mobile" data-page="services">SERVICES</a>
                <a href="courses.html" class="nav-link-mobile" data-page="courses">COURSES</a>
                <a href="testimonials.html" class="nav-link-mobile" data-page="testimonials">TESTIMONIALS</a>
                <a href="contact.html" class="nav-link-mobile" data-page="contact">CONTACT</a>
              </div>
            </div>
          </div>
          <div id="scroll-progress" class="h-1 bg-gradient-to-r from-cyan-500 to-purple-500 transform scale-x-0 origin-left transition-transform duration-300"></div>
        </nav>
      `;
    }
  }

  createInlineFooter() {
    const footerContainer = document.getElementById('footer-container');
    if (footerContainer) {
      footerContainer.innerHTML = `
        <footer class="bg-gray-900/50 backdrop-blur-md border-t border-cyan-500/20 py-16">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <h3 class="text-xl font-bold holo-text mb-6">CYBER ACADEMY</h3>
                <p class="text-gray-400 mb-6">Advancing human potential through cutting-edge education and neural-enhanced learning protocols.</p>
                <div class="flex space-x-4">
                  <a href="#" class="text-cyan-400 hover:text-cyan-300 text-xl transition-colors">
                    <i class="fab fa-facebook"></i>
                  </a>
                  <a href="#" class="text-cyan-400 hover:text-cyan-300 text-xl transition-colors">
                    <i class="fab fa-twitter"></i>
                  </a>
                  <a href="#" class="text-cyan-400 hover:text-cyan-300 text-xl transition-colors">
                    <i class="fab fa-linkedin"></i>
                  </a>
                  <a href="#" class="text-cyan-400 hover:text-cyan-300 text-xl transition-colors">
                    <i class="fab fa-instagram"></i>
                  </a>
                </div>
              </div>
              <div>
                <h4 class="text-lg font-semibold text-cyan-400 mb-6">NEURAL LINKS</h4>
                <ul class="space-y-3 text-gray-400">
                  <li><a href="index.html" class="hover:text-cyan-400 transition-colors">Home Base</a></li>
                  <li><a href="about.html" class="hover:text-cyan-400 transition-colors">Mission Brief</a></li>
                  <li><a href="services.html" class="hover:text-cyan-400 transition-colors">Tech Arsenal</a></li>
                  <li><a href="courses.html" class="hover:text-cyan-400 transition-colors">Training Modules</a></li>
                </ul>
              </div>
              <div>
                <h4 class="text-lg font-semibold text-cyan-400 mb-6">DATA STREAMS</h4>
                <ul class="space-y-3 text-gray-400">
                  <li><a href="#" class="hover:text-cyan-400 transition-colors">System Status</a></li>
                  <li><a href="#" class="hover:text-cyan-400 transition-colors">Privacy Protocol</a></li>
                  <li><a href="#" class="hover:text-cyan-400 transition-colors">Terms Matrix</a></li>
                  <li><a href="contact.html" class="hover:text-cyan-400 transition-colors">Comm Channel</a></li>
                </ul>
              </div>
              <div>
                <h4 class="text-lg font-semibold text-cyan-400 mb-6">NEURAL NETWORK</h4>
                <p class="text-gray-400 mb-4">Subscribe to receive encrypted transmissions and system updates.</p>
                <div class="flex">
                  <input type="email" placeholder="neural.link@example.com" class="flex-1 px-4 py-2 bg-gray-800/50 text-white border border-cyan-500/30 rounded-l-lg focus:outline-none focus:border-cyan-400">
                  <button class="cyber-btn px-4 py-2 rounded-r-lg border-l-0">
                    <i class="fas fa-paper-plane"></i>
                  </button>
                </div>
              </div>
            </div>
            <div class="border-t border-gray-700 mt-12 pt-8 text-center text-gray-400">
              <p>&copy; 2025 Cyber Academy. All neural patterns reserved. | Powered by Quantum Computing</p>
            </div>
          </div>
        </footer>
      `;
    }
  }

  setupNavigation() {
    // Mobile menu toggle
    document.addEventListener('click', (e) => {
      if (e.target.id === 'mobile-menu-btn' || e.target.closest('#mobile-menu-btn')) {
        const mobileMenu = document.getElementById('mobile-menu');
        if (mobileMenu) {
          mobileMenu.classList.toggle('hidden');
        }
      }
    });

    // Add navigation styles
    this.addNavigationStyles();
    this.setActiveNavLink();
  }

  addNavigationStyles() {
    const style = document.createElement('style');
    style.textContent = `
      .nav-link {
        color: #9ca3af;
        font-weight: 600;
        font-family: 'Orbitron', monospace;
        font-size: 0.875rem;
        letter-spacing: 1px;
        padding: 0.5rem 1rem;
        position: relative;
        transition: all 0.3s ease;
        text-decoration: none;
        border: 1px solid transparent;
      }

      .nav-link:hover {
        color: #00e5ff;
        text-shadow: 0 0 10px #00e5ff;
      }

      .nav-link.active {
        color: #00e5ff;
        border-color: #00e5ff;
        background: rgba(0, 229, 255, 0.1);
        border-radius: 4px;
      }

      .nav-link-mobile {
        display: block;
        color: #9ca3af;
        font-weight: 600;
        font-family: 'Orbitron', monospace;
        padding: 0.75rem 1rem;
        text-decoration: none;
        border-left: 2px solid transparent;
        transition: all 0.3s ease;
      }

      .nav-link-mobile:hover,
      .nav-link-mobile.active {
        color: #00e5ff;
        border-left-color: #00e5ff;
        background: rgba(0, 229, 255, 0.1);
      }
    `;
    document.head.appendChild(style);
  }

  setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop().split('.')[0] || 'index';
    const normalizedPage = currentPage === 'index' ? 'home' : currentPage;
    
    // Set active state for navigation links
    document.querySelectorAll('.nav-link, .nav-link-mobile').forEach(link => {
      const linkPage = link.getAttribute('data-page');
      if (linkPage === normalizedPage) {
        link.classList.add('active');
      }
    });
  }

  setupScrollProgress() {
    const progressBar = document.getElementById('scroll-progress');
    if (!progressBar) return;

    window.addEventListener('scroll', () => {
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (winScroll / height);
      
      progressBar.style.transform = `scaleX(${scrolled})`;
    });
  }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  window.componentManager = new ComponentManager();
});

// Page transition effects (simple fade)
class PageTransitions {
  static fadeIn() {
    document.body.style.opacity = '0';
    window.addEventListener('load', () => {
      document.body.style.transition = 'opacity 0.5s ease';
      document.body.style.opacity = '1';
    });
  }

  static init() {
    this.fadeIn();
  }
}

// Initialize page transitions
PageTransitions.init();