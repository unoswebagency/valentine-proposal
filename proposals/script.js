// ========================================
// ROMANTIC PROPOSAL WEBSITE - JAVASCRIPT
// ========================================

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function () {

    // Get all elements
    const startScreen = document.getElementById('startScreen');
    const startBtn = document.getElementById('startBtn');
    const videoContainer = document.getElementById('videoContainer');
    const skipBtn = document.getElementById('skipBtn');
    const mainContent = document.getElementById('mainContent');
    const musicToggle = document.getElementById('musicToggle');
    const bgMusic = document.getElementById('bgMusic');
    const yesBtn = document.getElementById('yesBtn');
    const maybeBtn = document.getElementById('maybeBtn');
    const celebrationModal = document.getElementById('celebrationModal');
    const closeModal = document.getElementById('closeModal');
    const floatingHearts = document.getElementById('floatingHearts');

    // Dialogue elements
    const dialogues = [
        document.getElementById('dialogue1'),
        document.getElementById('dialogue2'),
        document.getElementById('dialogue3'),
        document.getElementById('dialogue4'),
        document.getElementById('dialogue5'),
        document.getElementById('dialogue6')
    ];

    // ========================================
    // START EXPERIENCE
    // ========================================
    startBtn.addEventListener('click', function () {
        // Fade out start screen
        startScreen.style.opacity = '0';
        startScreen.style.transition = 'opacity 1s ease';

        setTimeout(() => {
            startScreen.classList.add('hidden');
            const introContainer = document.getElementById('introContainer');
            introContainer.classList.remove('hidden');
            startIntroAnimation();

            // Try to play music (may be blocked by browser)
            playMusic();
        }, 1000);
    });

    // ========================================
    // ANIMATED INTRODUCTION SEQUENCE
    // ========================================
    function startIntroAnimation() {
        const introMusic = document.getElementById('introMusic');
        const introTexts = [
            document.getElementById('introText1'),
            document.getElementById('introText2'),
            document.getElementById('introText3'),
            document.getElementById('introText4'),
            document.getElementById('introText5'),
            document.getElementById('introText6')
        ];

        // Start background music if available
        if (introMusic && introMusic.querySelector('source')) {
            introMusic.volume = 0.4;
            introMusic.play().catch(error => {
                console.log('Music autoplay prevented:', error);
            });
        }

        // Create floating hearts
        createIntroHearts();

        // Create particle effects
        createIntroParticles();

        // Create sparkle effects
        createIntroSparkles();

        // Animate text sequence
        const timings = [500, 3500, 6500, 9500, 12500, 15000]; // When each text appears
        const durations = [3000, 3000, 3000, 3000, 2500, 5000]; // How long each text stays

        introTexts.forEach((text, index) => {
            // Show text
            setTimeout(() => {
                text.classList.add('show');
                // Add extra sparkles when text appears
                if (index === 5) { // Final text
                    createBurstSparkles();
                }
            }, timings[index]);

            // Hide text (except the last one)
            if (index < introTexts.length - 1) {
                setTimeout(() => {
                    text.classList.add('hide');
                    text.classList.remove('show');
                }, timings[index] + durations[index]);
            }
        });

        // Transition to main content after all animations
        setTimeout(() => {
            // Fade out music
            if (introMusic && !introMusic.paused) {
                fadeOutAudio(introMusic, 1500);
            }

            // Transition
            setTimeout(() => {
                transitionToMainContent();
            }, 1000);
        }, 20000); // Total intro duration: 20 seconds
    }

    // Create floating hearts for intro
    function createIntroHearts() {
        const container = document.querySelector('.intro-hearts');
        if (!container) return;

        setInterval(() => {
            const heart = document.createElement('div');
            heart.innerHTML = ['❤️', '💕', '💖', '💗'][Math.floor(Math.random() * 4)];
            heart.style.position = 'absolute';
            heart.style.fontSize = (1 + Math.random() * 2) + 'rem';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.bottom = '-50px';
            heart.style.opacity = '0.7';
            heart.style.animation = `floatUp ${8 + Math.random() * 4}s linear`;
            heart.style.pointerEvents = 'none';

            container.appendChild(heart);

            setTimeout(() => heart.remove(), 12000);
        }, 800);
    }

    // Create particle effects for intro
    function createIntroParticles() {
        const introContainer = document.getElementById('introContainer');
        if (!introContainer) return;

        const particleContainer = document.createElement('div');
        particleContainer.className = 'intro-particles';
        introContainer.appendChild(particleContainer);

        // Create 50 particles
        for (let i = 0; i < 50; i++) {
            setTimeout(() => {
                const particle = document.createElement('div');
                particle.className = 'particle';
                particle.style.left = Math.random() * 100 + '%';
                particle.style.setProperty('--tx', (Math.random() - 0.5) * 200 + 'px');
                particle.style.animationDelay = Math.random() * 5 + 's';
                particle.style.animationDuration = (10 + Math.random() * 10) + 's';

                particleContainer.appendChild(particle);
            }, i * 100);
        }
    }

    // Create sparkle effects
    function createIntroSparkles() {
        const introContainer = document.getElementById('introContainer');
        if (!introContainer) return;

        const sparkleContainer = document.createElement('div');
        sparkleContainer.className = 'sparkle-container';
        introContainer.appendChild(sparkleContainer);

        setInterval(() => {
            const sparkle = document.createElement('div');
            sparkle.className = 'sparkle';
            sparkle.innerHTML = '✨';
            sparkle.style.left = Math.random() * 100 + '%';
            sparkle.style.top = Math.random() * 100 + '%';
            sparkle.style.animationDelay = Math.random() * 1 + 's';

            sparkleContainer.appendChild(sparkle);

            setTimeout(() => sparkle.remove(), 2000);
        }, 500);
    }

    // Create burst of sparkles for final text
    function createBurstSparkles() {
        const introContainer = document.getElementById('introContainer');
        if (!introContainer) return;

        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                const sparkle = document.createElement('div');
                sparkle.innerHTML = '✨';
                sparkle.style.position = 'absolute';
                sparkle.style.fontSize = '2rem';
                sparkle.style.left = '50%';
                sparkle.style.top = '50%';
                sparkle.style.zIndex = '15';
                sparkle.style.pointerEvents = 'none';

                const angle = (Math.PI * 2 * i) / 20;
                const distance = 100 + Math.random() * 100;
                const tx = Math.cos(angle) * distance;
                const ty = Math.sin(angle) * distance;

                introContainer.appendChild(sparkle);

                sparkle.animate([
                    {
                        transform: 'translate(-50%, -50%) scale(0) rotate(0deg)',
                        opacity: 0
                    },
                    {
                        transform: `translate(calc(-50% + ${tx}px), calc(-50% + ${ty}px)) scale(1) rotate(360deg)`,
                        opacity: 1,
                        offset: 0.5
                    },
                    {
                        transform: `translate(calc(-50% + ${tx * 1.5}px), calc(-50% + ${ty * 1.5}px)) scale(0) rotate(720deg)`,
                        opacity: 0
                    }
                ], {
                    duration: 2000,
                    easing: 'cubic-bezier(0.4, 0.0, 0.2, 1)'
                });

                setTimeout(() => sparkle.remove(), 2000);
            }, i * 50);
        }
    }

    // Smooth audio fade out function
    function fadeOutAudio(audio, duration) {
        const steps = 20;
        const stepTime = duration / steps;
        const volumeStep = audio.volume / steps;

        const fadeInterval = setInterval(() => {
            if (audio.volume > volumeStep) {
                audio.volume -= volumeStep;
            } else {
                audio.volume = 0;
                audio.pause();
                clearInterval(fadeInterval);
            }
        }, stepTime);
    }

    // Skip button functionality
    skipBtn.addEventListener('click', function () {
        const introContainer = document.getElementById('introContainer');
        const introMusic = document.getElementById('introMusic');

        // Stop music
        if (introMusic && !introMusic.paused) {
            fadeOutAudio(introMusic, 500);
        }

        // Transition immediately
        transitionToMainContent();
    });

    function transitionToMainContent() {
        const introContainer = document.getElementById('introContainer');

        if (introContainer) {
            introContainer.style.opacity = '0';
            introContainer.style.transition = 'opacity 1s ease';
        }

        setTimeout(() => {
            if (introContainer) {
                introContainer.classList.add('hidden');
            }
            mainContent.classList.remove('hidden');

            // Start floating hearts animation
            startFloatingHearts();

            // Trigger scroll animations
            observeElements();
        }, 1000);
    }

    // ========================================
    // MUSIC CONTROLS
    // ========================================
    let isMusicPlaying = false;

    function playMusic() {
        // Note: Background music file needs to be added
        // For now, this is a placeholder
        if (bgMusic.src) {
            bgMusic.play().then(() => {
                isMusicPlaying = true;
                musicToggle.classList.add('playing');
                musicToggle.classList.remove('paused');
            }).catch(error => {
                console.log('Music autoplay prevented:', error);
                isMusicPlaying = false;
                musicToggle.classList.add('paused');
                musicToggle.classList.remove('playing');
            });
        }
    }

    musicToggle.addEventListener('click', function () {
        if (isMusicPlaying) {
            bgMusic.pause();
            isMusicPlaying = false;
            musicToggle.classList.add('paused');
            musicToggle.classList.remove('playing');
        } else {
            bgMusic.play().then(() => {
                isMusicPlaying = true;
                musicToggle.classList.add('playing');
                musicToggle.classList.remove('paused');
            }).catch(error => {
                console.log('Music play prevented:', error);
            });
        }
    });

    // ========================================
    // FLOATING HEARTS ANIMATION
    // ========================================
    function startFloatingHearts() {
        setInterval(() => {
            createFloatingHeart();
        }, 2000); // Create a heart every 2 seconds
    }

    function createFloatingHeart() {
        const heart = document.createElement('div');
        heart.classList.add('floating-heart');
        heart.innerHTML = '❤️';

        // Random horizontal position
        heart.style.left = Math.random() * 100 + '%';

        // Random animation duration
        const duration = 8 + Math.random() * 4; // 8-12 seconds
        heart.style.animationDuration = duration + 's';

        // Random delay
        heart.style.animationDelay = Math.random() * 2 + 's';

        floatingHearts.appendChild(heart);

        // Remove heart after animation
        setTimeout(() => {
            heart.remove();
        }, (duration + 2) * 1000);
    }

    // ========================================
    // SCROLL ANIMATIONS
    // ========================================
    function observeElements() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, observerOptions);

        // Observe all animated elements
        const animatedElements = document.querySelectorAll(
            '.message-card, .reason-card, .timeline-item, .cta-card'
        );

        animatedElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            observer.observe(el);
        });
    }

    // ========================================
    // CTA BUTTONS
    // ========================================
    yesBtn.addEventListener('click', function () {
        // Show celebration modal
        celebrationModal.classList.remove('hidden');

        // Create heart explosion
        createHeartExplosion();

        // Play celebration sound (if available)
        // celebrationSound.play();
    });

    maybeBtn.addEventListener('click', function () {
        // Cute response for "maybe"
        alert("Take your time, my love! But I hope it's a yes! 💕");
    });

    closeModal.addEventListener('click', function () {
        celebrationModal.classList.add('hidden');
    });

    // ========================================
    // HEART EXPLOSION EFFECT
    // ========================================
    function createHeartExplosion() {
        const colors = ['❤️', '💕', '💖', '💗', '💝', '💞'];

        for (let i = 0; i < 30; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.style.position = 'fixed';
                heart.style.fontSize = '2rem';
                heart.style.zIndex = '3000';
                heart.innerHTML = colors[Math.floor(Math.random() * colors.length)];

                // Start from center
                heart.style.left = '50%';
                heart.style.top = '50%';
                heart.style.transform = 'translate(-50%, -50%)';

                document.body.appendChild(heart);

                // Animate outward
                const angle = (Math.PI * 2 * i) / 30;
                const velocity = 200 + Math.random() * 200;
                const tx = Math.cos(angle) * velocity;
                const ty = Math.sin(angle) * velocity;

                heart.animate([
                    {
                        transform: 'translate(-50%, -50%) scale(1)',
                        opacity: 1
                    },
                    {
                        transform: `translate(calc(-50% + ${tx}px), calc(-50% + ${ty}px)) scale(0)`,
                        opacity: 0
                    }
                ], {
                    duration: 1500,
                    easing: 'cubic-bezier(0.4, 0.0, 0.2, 1)'
                });

                setTimeout(() => heart.remove(), 1500);
            }, i * 50);
        }
    }

    // ========================================
    // PARTICLE EFFECTS FOR HERO SECTION
    // ========================================
    function createHeroParticles() {
        const heroSection = document.querySelector('.hero-section');
        if (!heroSection) return;

        for (let i = 0; i < 20; i++) {
            const particle = document.createElement('div');
            particle.style.position = 'absolute';
            particle.style.width = '4px';
            particle.style.height = '4px';
            particle.style.background = 'rgba(255, 255, 255, 0.6)';
            particle.style.borderRadius = '50%';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.animation = `twinkle ${2 + Math.random() * 3}s ease-in-out infinite`;
            particle.style.animationDelay = Math.random() * 2 + 's';

            heroSection.appendChild(particle);
        }
    }

    // Add twinkle animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes twinkle {
            0%, 100% { opacity: 0; transform: scale(0); }
            50% { opacity: 1; transform: scale(1); }
        }
    `;
    document.head.appendChild(style);

    // Create particles when main content is shown
    setTimeout(() => {
        if (!mainContent.classList.contains('hidden')) {
            createHeroParticles();
        }
    }, 1000);

    // ========================================
    // SMOOTH SCROLLING
    // ========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ========================================
    // PARALLAX EFFECT ON SCROLL
    // ========================================
    let ticking = false;

    window.addEventListener('scroll', function () {
        if (!ticking) {
            window.requestAnimationFrame(function () {
                const scrolled = window.pageYOffset;
                const parallaxElements = document.querySelectorAll('.hero-content');

                parallaxElements.forEach(el => {
                    const speed = 0.5;
                    el.style.transform = `translateY(${scrolled * speed}px)`;
                });

                ticking = false;
            });

            ticking = true;
        }
    });

    // ========================================
    // CURSOR TRAIL EFFECT (OPTIONAL)
    // ========================================
    let cursorTrail = [];
    const trailLength = 10;

    document.addEventListener('mousemove', function (e) {
        // Create a small heart at cursor position
        if (Math.random() > 0.95) { // Only occasionally
            const trail = document.createElement('div');
            trail.innerHTML = '💕';
            trail.style.position = 'fixed';
            trail.style.left = e.clientX + 'px';
            trail.style.top = e.clientY + 'px';
            trail.style.fontSize = '0.8rem';
            trail.style.pointerEvents = 'none';
            trail.style.zIndex = '9999';
            trail.style.opacity = '0.6';
            trail.style.transition = 'all 1s ease';

            document.body.appendChild(trail);

            setTimeout(() => {
                trail.style.opacity = '0';
                trail.style.transform = 'translateY(-30px) scale(0)';
            }, 100);

            setTimeout(() => trail.remove(), 1100);
        }
    });

    // ========================================
    // INITIALIZE FLOATING HEARTS ON START SCREEN
    // ========================================
    function createStartScreenHearts() {
        const container = document.querySelector('.floating-hearts-bg');
        if (!container) return;

        for (let i = 0; i < 15; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.innerHTML = '❤️';
                heart.style.position = 'absolute';
                heart.style.fontSize = '2rem';
                heart.style.left = Math.random() * 100 + '%';
                heart.style.bottom = '-50px';
                heart.style.opacity = '0.6';
                heart.style.animation = `floatUp ${8 + Math.random() * 4}s linear infinite`;
                heart.style.animationDelay = Math.random() * 5 + 's';

                container.appendChild(heart);
            }, i * 200);
        }
    }

    createStartScreenHearts();

    // ========================================
    // RESPONSIVE MENU (IF NEEDED)
    // ========================================
    // Add any additional interactive features here

    console.log('💕 Romantic Proposal Website Loaded Successfully! 💕');
});

// ========================================
// ADDITIONAL UTILITY FUNCTIONS
// ========================================

// Prevent right-click (optional - to protect the special moment)
// document.addEventListener('contextmenu', e => e.preventDefault());

// Add loading animation
window.addEventListener('load', function () {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});
