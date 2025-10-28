// Enhanced Loading Screen JavaScript
document.addEventListener('DOMContentLoaded', function () {
    const loadingScreen = document.getElementById('loadingScreen');
    const progressBar = document.getElementById('loadingProgress');
    const percentageText = document.getElementById('loadingPercentage');
    const loadingText = document.getElementById('loadingText');

    // Create floating particles
    function createParticles() {
        const particlesContainer = document.querySelector('.loading-particles');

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

            particlesContainer.appendChild(particle);
        }
    }

    // Create particles
    createParticles();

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
                    loadingScreen.style.display = 'none';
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
    }, 120);

    // Initialize portfolio after loading
    function initializePortfolio() {
        // Add entrance animation to body
        document.body.style.animation = 'fadeInPortfolio 1s ease-out';

        // Initialize main functionality
        initializeMainFeatures();
    }

    // Initialize main portfolio features
    function initializeMainFeatures() {
        // Navigation
        initializeNavigation();

        // Smooth scrolling
        initializeSmoothScroll();

        // Animations
        initializeAnimations();

        console.log('✨ Portfolio Loading Complete!');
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

    // Stats counter animation
    function animateStatsCounter(statItem) {
        const numberElement = statItem.querySelector('.stat-number');
        if (numberElement) {
            const target = parseInt(numberElement.getAttribute('data-target')) || parseInt(numberElement.textContent);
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
    }

    // Skill bar animation
    function animateSkillBar(skillProgress) {
        const width = skillProgress.getAttribute('data-width');
        if (width) {
            setTimeout(() => {
                skillProgress.style.width = width + '%';
            }, 300);
        }
    }

    // Add portfolio entrance animation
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
    `;
    document.head.appendChild(portfolioStyle);

    console.log('🚀 Loading Screen Initialized!');
});