// Core Interactions & State Management

document.addEventListener('DOMContentLoaded', () => {

    /* -------------------------------------------------------------
     * 1. Loading Screen & Initialization
     * ------------------------------------------------------------- 
     */
    const loader = document.getElementById('loader');
    const loaderProgress = document.getElementById('loader-progress');
    const mainContent = document.getElementById('main-content');

    if (loader && loaderProgress && mainContent) {
        // Simulate loading time
        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.random() * 25;
            if (progress > 100) progress = 100;
            loaderProgress.style.width = `${progress}%`;

            if (progress === 100) {
                clearInterval(interval);
                setTimeout(() => {
                    loader.style.opacity = '0';
                    setTimeout(() => {
                        loader.style.display = 'none';
                        mainContent.classList.remove('opacity-0');

                        // Initialize AOS after content is visible
                        if (typeof AOS !== 'undefined') {
                            AOS.init({
                                duration: 800,
                                offset: 100,
                                once: true,
                                easing: 'ease-out-cubic'
                            });
                        }
                    }, 500); // Wait for fade out
                }, 400); // Small delay at 100%
            }
        }, 150);
    } else {
        // Fallback if no loader
        if (typeof AOS !== 'undefined') AOS.init({ duration: 800, once: true });
    }

    /* -------------------------------------------------------------
     * 2. Dark Mode Toggle
     * ------------------------------------------------------------- 
     */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlObj = document.documentElement;

    // Check System Preference or saved Preference
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        htmlObj.classList.add('dark');
    } else {
        htmlObj.classList.remove('dark');
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            if (htmlObj.classList.contains('dark')) {
                htmlObj.classList.remove('dark');
                localStorage.setItem('theme', 'light');
            } else {
                htmlObj.classList.add('dark');
                localStorage.setItem('theme', 'dark');
            }
        });
    }

    /* -------------------------------------------------------------
     * 3. Sticky Navigation & Scroll Effects
     * ------------------------------------------------------------- 
     */
    const navbar = document.getElementById('navbar');
    // Reveal nav immediately after script load (if not handled by loader)
    setTimeout(() => {
        if (navbar) navbar.classList.remove('translate-y-[-100%]');
    }, 100);

    const handleScroll = () => {
        if (navbar) {
            const navInner = navbar.firstElementChild;
            if (window.scrollY > 20) {
                navInner.classList.add('scrolled');
                navInner.classList.remove('py-4');
                navInner.classList.add('py-2');
            } else {
                navInner.classList.remove('scrolled');
                navInner.classList.remove('py-2');
                navInner.classList.add('py-4');
            }
        }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Init

    /* -------------------------------------------------------------
     * 4. Mobile Menu Toggle
     * ------------------------------------------------------------- 
     */
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.querySelector('nav');

    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            // Very simple mobile menu implementation for the sake of completion
            // A more robust solution would involve a dedicated offcanvas menu element
            navLinks.classList.toggle('hidden');
            navLinks.classList.toggle('flex');
            navLinks.classList.toggle('flex-col');
            navLinks.classList.toggle('absolute');
            navLinks.classList.toggle('top-full');
            navLinks.classList.toggle('left-0');
            navLinks.classList.toggle('w-full');
            navLinks.classList.toggle('bg-white');
            navLinks.classList.toggle('dark:bg-slate-900');
            navLinks.classList.toggle('p-6');
            navLinks.classList.toggle('shadow-xl');

            const icon = mobileMenuBtn.querySelector('i');
            if (icon) {
                if (navLinks.classList.contains('flex')) {
                    icon.classList.replace('ph-list', 'ph-x');
                } else {
                    icon.classList.replace('ph-x', 'ph-list');
                }
            }
        });
    }

    /* -------------------------------------------------------------
     * 5. Button Ripple Effect
     * ------------------------------------------------------------- 
     */
    const buttons = document.querySelectorAll('button, .btn, a.bg-primary');
    buttons.forEach(btn => {
        btn.addEventListener('click', function (e) {
            // Ignore if it's icon toggle or something that shouldn't ripple
            if (this.id === 'theme-toggle' || this.id === 'mobile-menu-btn') return;

            if (!this.classList.contains('ripple')) this.classList.add('ripple');

            const circle = document.createElement('span');
            const diameter = Math.max(this.clientWidth, this.clientHeight);
            const radius = diameter / 2;

            const rect = this.getBoundingClientRect();
            circle.style.width = circle.style.height = `${diameter}px`;
            circle.style.left = `${e.clientX - rect.left - radius}px`;
            circle.style.top = `${e.clientY - rect.top - radius}px`;
            circle.classList.add('ripple-element');

            const existing = this.querySelector('.ripple-element');
            if (existing) {
                existing.remove();
            }
            this.appendChild(circle);
        });
    });

});
