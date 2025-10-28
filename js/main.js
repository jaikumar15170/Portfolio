// Enhanced Portfolio JavaScript with Complete Animations
document.addEventListener('DOMContentLoaded', function () {
    // Create simple loading screen
    function createSimpleLoadingScreen() {
        const loadingScreen = document.createElement('div');
        loadingScreen.className = 'loading-screen';
        loadingScreen.id = 'loadingScreen';

        // Grid background
        const gridBackground = document.createElement('div');
        gridBackground.className = 'loading-grid';

        // Floating particles
        const particles = document.createElement('div');
        particles.className = 'loading-particles';

        // Create particles
        for (let i = 0; i < 15; i++) {
            const particle = document.createElement('div');
            particle.className = 'loading-particle';

            const size = Math.random() * 4 + 2;
            particle.style.width = size + 'px';
            particle.style.height = size + 'px';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 6 + 's';
            particle.style.animationDuration = (Math.random() * 3 + 3) + 's';

            particles.appendChild(particle);
        }

        // Main loading content
        const loadingContent = document.createElement('div');
        loadingContent.className = 'loading-content';
        loadingContent.innerHTML = `
            <div class="loading-logo">JAI KUMAR</div>
            <div class="loading-subtitle">Portfolio Loading</div>
            <div class="loading-bar-container">
                <div class="loading-progress" id="loadingProgress"></div>
            </div>
            <div class="loading-text" id="loadingText">Please Wait</div>
            <div class="loading-percentage" id="loadingPercentage">0%</div>
            <div class="loading-dots">
                <div class="loading-dot"></div>
                <div class="loading-dot"></div>
                <div class="loading-dot"></div>
            </div>
        `;

        // Assemble loading screen
        loadingScreen.appendChild(gridBackground);
        loadingScreen.appendChild(particles);
        loadingScreen.appendChild(loadingContent);

        document.body.appendChild(loadingScreen);

        return loadingScreen;
    }

    // Create and show loading screen
    const loadingScreen = createSimpleLoadingScreen();
    const progressBar = loadingScreen.querySelector('.loading-progress');
    const percentageText = loadingScreen.querySelector('.loading-percentage');
    const loadingText = loadingScreen.querySelector('.loading-text');

    // Loading messages
    const loadingMessages = [
        'Please Wait',
        'Loading Components',
        'Preparing Interface',
        'Almost Ready',
        'Complete'
    ];

    let currentProgress = 0;
    let messageIndex = 0;

    // Animate progress bar and percentage
    const progressInterval = setInterval(() => {
        currentProgress += Math.random() * 8 + 3;

        if (currentProgress >= 100) {
            currentProgress = 100;
            clearInterval(progressInterval);

            // Final message
            loadingText.textContent = loadingMessages[loadingMessages.length - 1];
            percentageText.textContent = '100%';
            progressBar.style.width = '100%';

            // Remove loading screen
            setTimeout(() => {
                loadingScreen.style.opacity = '0';
                setTimeout(() => {
                    loadingScreen.remove();
                    initializePortfolio();
                }, 500);
            }, 800);

        } else {
            percentageText.textContent = Math.floor(currentProgress) + '%';
            progressBar.style.width = currentProgress + '%';

            // Update loading message
            const messageStep = Math.floor(currentProgress / 25);
            if (messageStep > messageIndex && messageIndex < loadingMessages.length - 2) {
                messageIndex = messageStep;
                loadingText.textContent = loadingMessages[messageIndex];
            }
        }
    }, 150);

    // Initialize portfolio after loading
    function initializePortfolio() {
        // Add entrance animation to body
        document.body.style.animation = 'fadeInPortfolio 1s ease-out';

        // Initialize main functionality
        initializeMainFeatures();
    }

    // Initialize main portfolio features
    function initializeMainFeatures() {
        // Custom Cursor
        createCustomCursor();

        // Navigation
        initializeNavigation();

        // Smooth scrolling
        initializeSmoothScroll();

        // Animations
        initializeAnimations();

        // Skill bars animation
        initializeSkillBars();

        // Stats counter animation
        initializeStatsCounter();

        // Initialize floating particles
        initializeFloatingParticles();

        // Enhanced Profile Interactions
        initializeProfileAnimations();

        console.log('✨ Enhanced Portfolio Loading Complete!');
    }

    // Custom Cursor
    function createCustomCursor() {
        const cursor = document.createElement('div');
        cursor.className = 'cursor';
        cursor.style.cssText = `
            position: fixed;
            width: 20px;
            height: 20px;
            background: radial-gradient(circle, #bf5af2 0%, transparent 70%);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            mix-blend-mode: screen;
            transition: transform 0.1s ease;
        `;
        document.body.appendChild(cursor);

        const cursorFollower = document.createElement('div');
        cursorFollower.className = 'cursor-follower';
        cursorFollower.style.cssText = `
            position: fixed;
            width: 40px;
            height: 40px;
            border: 2px solid #9d4edd;
            border-radius: 50%;
            pointer-events: none;
            z-index: 9998;
            transition: all 0.3s ease;
            opacity: 0.5;
        `;
        document.body.appendChild(cursorFollower);

        let mouseX = 0, mouseY = 0;
        let followerX = 0, followerY = 0;

        document.addEventListener('mousemove', function (e) {
            mouseX = e.clientX;
            mouseY = e.clientY;

            cursor.style.left = mouseX - 10 + 'px';
            cursor.style.top = mouseY - 10 + 'px';
        });

        function animateFollower() {
            followerX += (mouseX - followerX) * 0.1;
            followerY += (mouseY - followerY) * 0.1;

            cursorFollower.style.left = followerX - 20 + 'px';
            cursorFollower.style.top = followerY - 20 + 'px';

            requestAnimationFrame(animateFollower);
        }
        animateFollower();
    }

    // Navigation
    function initializeNavigation() {
        const hamburger = document.getElementById('hamburger');
        const navMenu = document.getElementById('nav-menu');
        const navbar = document.getElementById('navbar');

        if (hamburger && navMenu) {
            hamburger.addEventListener('click', function () {
                hamburger.classList.toggle('active');
                navMenu.classList.toggle('active');
            });

            // Close menu when clicking on nav links
            document.querySelectorAll('.nav-link').forEach(link => {
                link.addEventListener('click', () => {
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('active');
                });
            });
        }

        // Navbar scroll effect
        window.addEventListener('scroll', function () {
            if (navbar) {
                if (window.scrollY > 100) {
                    navbar.classList.add('scrolled');
                } else {
                    navbar.classList.remove('scrolled');
                }
            }
        });
    }

    // Smooth scrolling
    function initializeSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    const offsetTop = target.getBoundingClientRect().top + window.pageYOffset - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    // Enhanced Animations
    function initializeAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver(function (entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate');

                    // Special handling for different elements
                    if (entry.target.classList.contains('stat-item')) {
                        animateStatsCounter(entry.target);
                    }

                    if (entry.target.classList.contains('skill-progress')) {
                        animateSkillBar(entry.target);
                    }
                }
            });
        }, observerOptions);

        // Observe all animatable elements
        const elementsToObserve = [
            '.section-title',
            '.about-intro',
            '.detail-item',
            '.stat-item',
            '.timeline-item',
            '.exp-card',
            '.project-card',
            '.skill-item',
            '.contact-item',
            '.skill-category',
            '.expertise-section'
        ];

        elementsToObserve.forEach(selector => {
            document.querySelectorAll(selector).forEach(item => {
                observer.observe(item);
            });
        });
    }

    // Skill bars animation
    function initializeSkillBars() {
        const skillObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const skillProgress = entry.target.querySelector('.skill-progress');
                    if (skillProgress) {
                        const width = skillProgress.getAttribute('data-width');
                        setTimeout(() => {
                            skillProgress.style.width = width + '%';
                        }, 300);
                    }
                }
            });
        }, { threshold: 0.5 });

        document.querySelectorAll('.skill-item').forEach(item => {
            skillObserver.observe(item);
        });
    }

    // Stats counter animation
    function initializeStatsCounter() {
        function animateStatsCounter(statItem) {
            const numberElement = statItem.querySelector('.stat-number');
            const target = parseInt(numberElement.getAttribute('data-target'));
            let current = 0;
            const increment = target / 50;
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                numberElement.textContent = Math.floor(current);
            }, 40);
        }

        // This function will be called by the intersection observer
        window.animateStatsCounter = animateStatsCounter;
    }

    // Floating particles for hero section
    function initializeFloatingParticles() {
        const particlesContainer = document.querySelector('.floating-particles');
        if (particlesContainer) {
            for (let i = 0; i < 20; i++) {
                const particle = document.createElement('div');
                particle.className = 'particle';

                const size = Math.random() * 6 + 2;
                particle.style.width = size + 'px';
                particle.style.height = size + 'px';
                particle.style.left = Math.random() * 100 + '%';
                particle.style.top = Math.random() * 100 + '%';
                particle.style.animationDelay = Math.random() * 6 + 's';
                particle.style.animationDuration = (Math.random() * 10 + 8) + 's';

                particlesContainer.appendChild(particle);
            }
        }
    }

    // Add mobile navigation styles
    function addMobileStyles() {
        const mobileStyles = document.createElement('style');
        mobileStyles.textContent = `
            @media (max-width: 768px) {
                .nav-menu {
                    position: fixed;
                    left: -100%;
                    top: 70px;
                    flex-direction: column;
                    background: rgba(10, 10, 10, 0.98);
                    width: 100%;
                    text-align: center;
                    transition: 0.3s;
                    box-shadow: 0 10px 27px rgba(0, 0, 0, 0.05);
                    backdrop-filter: blur(20px);
                    border-top: 1px solid rgba(157, 78, 221, 0.2);
                    padding: 2rem 0;
                }

                .nav-menu.active {
                    left: 0;
                }

                .nav-menu li {
                    margin: 1rem 0;
                }

                .hamburger {
                    display: flex;
                }

                .hero-content {
                    grid-template-columns: 1fr;
                    text-align: center;
                    gap: 2rem;
                }

                .hero-image {
                    order: -1;
                }

                .profile-container {
                    width: 300px;
                    height: 300px;
                }

                .cursor, .cursor-follower {
                    display: none;
                }
            }
        `;
        document.head.appendChild(mobileStyles);
    }

    // Add portfolio entrance animation and other styles
    function addEnhancedStyles() {
        const portfolioStyle = document.createElement('style');
        portfolioStyle.textContent = `
            @keyframes fadeInPortfolio {
                0% { 
                    opacity: 0; 
                    transform: scale(0.98);
                }
                100% { 
                    opacity: 1; 
                    transform: scale(1);
                }
            }
            
            .cursor {
                position: fixed !important;
            }
            
            .cursor-follower {
                position: fixed !important;
            }

            /* Enhanced scroll progress indicator */
            .progress-indicator {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 4px;
                background: rgba(157, 78, 221, 0.2);
                z-index: 1001;
            }

            .progress-bar {
                height: 100%;
                background: linear-gradient(90deg, #9d4edd, #bf5af2, #c77dff);
                width: 0%;
                transition: width 0.3s ease;
            }
        `;
        document.head.appendChild(portfolioStyle);
    }

    // Initialize styles
    addMobileStyles();
    addEnhancedStyles();

    // Add scroll progress indicator
    function addScrollProgress() {
        const progressIndicator = document.createElement('div');
        progressIndicator.className = 'progress-indicator';
        progressIndicator.innerHTML = '<div class="progress-bar"></div>';
        document.body.appendChild(progressIndicator);

        const progressBar = progressIndicator.querySelector('.progress-bar');

        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset;
            const docHeight = document.body.scrollHeight - window.innerHeight;
            const scrollPercent = (scrollTop / docHeight) * 100;
            progressBar.style.width = scrollPercent + '%';
        });
    }

    // Add scroll progress after portfolio loads
    setTimeout(() => {
        addScrollProgress();
    }, 2000);

    // Enhanced Profile Interactions
    function initializeProfileAnimations() {
        const profileContainer = document.querySelector('.profile-container');
        const profileImg = document.querySelector('.profile-img');

        if (profileContainer && profileImg) {
            // Add click animation
            profileContainer.addEventListener('click', function () {
                // Create pulse effect
                const pulse = document.createElement('div');
                pulse.className = 'profile-pulse';
                profileContainer.appendChild(pulse);

                // Trigger pulse animation
                pulse.style.animation = 'pulseWave 0.6s ease-out';

                // Remove pulse element after animation
                setTimeout(() => {
                    if (pulse.parentNode) {
                        pulse.remove();
                    }
                }, 600);

                // Add temporary class for extra effects
                profileImg.classList.add('profile-clicked');
                setTimeout(() => {
                    profileImg.classList.remove('profile-clicked');
                }, 600);
            });

            // Mouse move parallax effect
            profileContainer.addEventListener('mousemove', function (e) {
                const rect = profileContainer.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;
                const deltaX = (e.clientX - centerX) / 15;
                const deltaY = (e.clientY - centerY) / 15;

                profileImg.style.transform = `translate(${deltaX}px, ${deltaY}px) scale(1.1)`;
            });

            // Reset on mouse leave
            profileContainer.addEventListener('mouseleave', function () {
                profileImg.style.transform = '';
            });

            // Add random sparkle generation
            setInterval(() => {
                if (profileContainer.matches(':hover')) {
                    createRandomSparkle(profileContainer);
                }
            }, 800);
        }
    }

    // Create random sparkle effect
    function createRandomSparkle(container) {
        const sparkle = document.createElement('div');
        sparkle.className = 'temp-sparkle';
        sparkle.style.cssText = `
            position: absolute;
            width: 6px;
            height: 6px;
            background: var(--neon-purple);
            border-radius: 50%;
            box-shadow: 0 0 10px var(--neon-purple);
            pointer-events: none;
            z-index: 10;
            animation: sparkleTemp 1.5s ease-out forwards;
        `;

        // Random position
        const angle = Math.random() * 360;
        const distance = 200 + Math.random() * 50;
        const x = Math.cos(angle * Math.PI / 180) * distance;
        const y = Math.sin(angle * Math.PI / 180) * distance;

        sparkle.style.left = '50%';
        sparkle.style.top = '50%';
        sparkle.style.transform = `translate(-50%, -50%)`;

        container.appendChild(sparkle);

        // Animate to final position
        setTimeout(() => {
            sparkle.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(0)`;
            sparkle.style.opacity = '0';
        }, 10);

        // Remove after animation
        setTimeout(() => {
            if (sparkle.parentNode) {
                sparkle.remove();
            }
        }, 1500);
    }

    // Add the sparkle animation keyframe
    const sparkleStyle = document.createElement('style');
    sparkleStyle.textContent = `
        @keyframes sparkleTemp {
            0% {
                opacity: 1;
                transform: translate(-50%, -50%) scale(0);
            }
            50% {
                opacity: 1;
                transform: translate(-50%, -50%) scale(1);
            }
            100% {
                opacity: 0;
                transform: translate(-50%, -50%) scale(0);
            }
        }
        
        .profile-clicked {
            animation: profileClick 0.6s ease !important;
        }
        
        @keyframes profileClick {
            0% { transform: scale(1.1); }
            25% { transform: scale(1.2) rotate(2deg); }
            50% { transform: scale(1.15) rotate(-1deg); }
            75% { transform: scale(1.18) rotate(1deg); }
            100% { transform: scale(1.1) rotate(0deg); }
        }
    `;
    document.head.appendChild(sparkleStyle);
});