// Resume Page JavaScript
document.addEventListener('DOMContentLoaded', function () {
    // Initialize navigation
    initializeNavigation();

    // Add scroll animations
    initializeScrollAnimations();

    // Add smooth scrolling
    addSmoothScrolling();
});

// Navigation functionality
function initializeNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navbar = document.getElementById('navbar');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function () {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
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

// Download resume function
function downloadResume() {
    // You can implement actual PDF download here
    // For now, we'll trigger print dialog
    if (confirm('Would you like to print/save the resume as PDF?')) {
        window.print();
    }

    // Alternative: You can create a PDF download link
    // const link = document.createElement('a');
    // link.href = 'assets/Jai_Kumar_Mallah_Resume.pdf';
    // link.download = 'Jai_Kumar_Mallah_Resume.pdf';
    // link.click();
}

// Print resume function
function printResume() {
    window.print();
}

// Scroll animations
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
            }
        });
    }, observerOptions);

    // Observe resume sections
    document.querySelectorAll('.resume-section').forEach(section => {
        observer.observe(section);
    });
}

// Smooth scrolling
function addSmoothScrolling() {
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

// Add download function to main portfolio
window.downloadResume = downloadResume;