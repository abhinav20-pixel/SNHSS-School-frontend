// GSAP and Complex Scroll Animations

document.addEventListener('DOMContentLoaded', () => {
    // Make sure GSAP and ScrollTrigger are loaded
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

    gsap.registerPlugin(ScrollTrigger);

    // Initialize Swipers
    if (typeof Swiper !== 'undefined') {
        new Swiper('.heroSwiper', {
            effect: 'fade',
            speed: 1500,
            autoplay: {
                delay: 5000,
                disableOnInteraction: false,
            },
            loop: true,
            allowTouchMove: false
        });

        if (document.querySelector('.testimonialSwiper')) {
            new Swiper('.testimonialSwiper', {
                slidesPerView: 1,
                spaceBetween: 30,
                autoplay: {
                    delay: 4000,
                    disableOnInteraction: false,
                },
                pagination: {
                    el: ".swiper-pagination",
                    clickable: true,
                },
                breakpoints: {
                    640: {
                        slidesPerView: 1,
                    },
                    768: {
                        slidesPerView: 2,
                    },
                    1024: {
                        slidesPerView: 3,
                    },
                }
            });
        }
    }

    /* 
     * 1. Hero Text Reveal Animation
     */
    const heroTexts = document.querySelectorAll('.hero-anim');
    const heroBtns = document.querySelectorAll('.hero-anim-btn');

    // Trigger after loader finishes
    if (heroTexts.length > 0) {
        gsap.fromTo(heroTexts,
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, duration: 1.2, stagger: 0.2, ease: "power3.out", delay: 1.5 }
        );
        if (heroBtns.length > 0) {
            gsap.to(heroBtns, {
                opacity: 1,
                y: 0,
                duration: 1,
                ease: "power3.out",
                delay: 2.2
            });
        }
    }

    /* 
     * 2. Parallax Sections
     */
    const parallaxImages = document.querySelectorAll('.parallax-img');
    parallaxImages.forEach(img => {
        gsap.to(img, {
            yPercent: 20,
            ease: "none",
            scrollTrigger: {
                trigger: img.parentElement,
                start: "top bottom",
                end: "bottom top",
                scrub: true
            }
        });
    });

    /*
     * 3. Number Counter Animation
     */
    const counters = document.querySelectorAll('.counter-anim');
    counters.forEach(counter => {
        const targetNumber = parseInt(counter.getAttribute('data-target') || counter.innerText);

        // Initial state
        counter.innerText = '0';

        ScrollTrigger.create({
            trigger: counter,
            start: "top 80%",
            onEnter: () => {
                const countObject = { val: 0 };
                gsap.to(countObject, {
                    val: targetNumber,
                    duration: 2,
                    ease: "power2.out",
                    onUpdate: function () {
                        counter.innerText = Math.floor(countObject.val);
                    }
                });
            },
            once: true
        });
    });
});
