document.addEventListener('DOMContentLoaded', () => {
            
            // --- Preloader ---
            const preloader = document.getElementById('preloader');
            setTimeout(() => {
                preloader.style.opacity = '0';
                setTimeout(() => {
                    preloader.style.display = 'none';
                }, 500);
            }, 1500);

            // --- Custom Cursor ---
            const cursorDot = document.getElementById('cursor-dot');
            const cursorOutline = document.getElementById('cursor-outline');
            
            // Only show custom cursor on desktop
            if (window.matchMedia("(min-width: 900px)").matches) {
                window.addEventListener('mousemove', (e) => {
                    const posX = e.clientX;
                    const posY = e.clientY;

                    // Dot follows instantly
                    cursorDot.style.left = `${posX}px`;
                    cursorDot.style.top = `${posY}px`;

                    // Outline follows with slight delay (animation in CSS helps smooth it, but we set position here)
                    cursorOutline.animate({
                        left: `${posX}px`,
                        top: `${posY}px`
                    }, { duration: 500, fill: "forwards" });
                });

                // Hover interactions
                const hoverTargets = document.querySelectorAll('.hover-target, a, button');
                
                hoverTargets.forEach(el => {
                    el.addEventListener('mouseenter', () => {
                        document.body.classList.add('hovering');
                    });
                    el.addEventListener('mouseleave', () => {
                        document.body.classList.remove('hovering');
                    });
                });
            }

            // --- Scroll Reveal Animation ---
            const revealElements = document.querySelectorAll('.reveal');

            const revealOnScroll = () => {
                const windowHeight = window.innerHeight;
                const elementVisible = 150;

                revealElements.forEach((reveal) => {
                    const elementTop = reveal.getBoundingClientRect().top;
                    if (elementTop < windowHeight - elementVisible) {
                        reveal.classList.add('active');
                    }
                });
            };

            window.addEventListener('scroll', revealOnScroll);
            // Trigger once on load
            revealOnScroll();

            // --- Header Background on Scroll ---
            const header = document.getElementById('header');
            window.addEventListener('scroll', () => {
                if (window.scrollY > 50) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }
            });
        });