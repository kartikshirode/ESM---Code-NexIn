// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    // Feature data matching the original ESM 2
    const features = [
        {
            icon: '🛡️',
            title: "Enterprise-Grade Security",
            description: "Your data is protected with advanced security protocols and real-time monitoring."
        },
        {
            icon: '⚡',
            title: "High Performance", 
            description: "Access enterprise data instantly without delays. Experience lightning-fast performance."
        },
        {
            icon: '🖥️',
            title: "Modern & Intuitive Interface",
            description: "Enjoy a sleek, easy-to-use design that streamlines complex business operations."
        },
        {
            icon: '📱',
            title: "Accessible Anywhere",
            description: "Fully responsive for mobile, tablet, and desktop. Manage your enterprise from anywhere."
        }
    ];    // Render feature cards dynamically
    function renderFeatureCards() {
        const container = document.getElementById('featuresContainer');
        if (!container) return;

        container.innerHTML = ''; // Clear existing content

        features.forEach((feature, index) => {
            const featureCard = document.createElement('div');
            featureCard.className = `feature-card hover-lift fade-in-up delay-${index + 1}`;
            
            featureCard.innerHTML = `
                <div class="feature-icon pulse-soft">${feature.icon}</div>
                <h3 class="feature-title">${feature.title}</h3>
                <p class="feature-description">${feature.description}</p>
            `;
            
            container.appendChild(featureCard);
        });
    }

    // Call function to render feature cards
    renderFeatureCards();

    // Login button functionality
    const loginBtn = document.getElementById('loginBtn');
    if (loginBtn) {
        loginBtn.addEventListener('click', function(e) {
            e.preventDefault();
            showToast('Logging in to ESM Platform...', 'success');
            // In a real application, this would redirect to a login page
            setTimeout(() => {
                // Simulate redirect
                console.log('Redirecting to login page...');
            }, 1500);
        });
    }

    // Register button functionality
    const registerBtn = document.getElementById('registerBtn');
    if (registerBtn) {
        registerBtn.addEventListener('click', function(e) {
            e.preventDefault();
            showToast('Redirecting to registration page...', 'success');
            // In a real application, this would redirect to a registration page
            setTimeout(() => {
                // Simulate redirect
                console.log('Redirecting to registration page...');
            }, 1500);
        });
    }

    // Support email link functionality
    const supportEmail = document.querySelector('a[href="mailto:esm-support@codenexin.com"]');
    if (supportEmail) {
        supportEmail.addEventListener('click', function(e) {
            showToast(`Opening email client for: ${this.textContent}`, 'info');
        });
    }

    // Quick links functionality
    const quickLinks = document.querySelectorAll('.container .space-y-3 a');
    quickLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const linkText = this.textContent.trim();
            showToast(`Navigating to: ${linkText}`, 'info');
        });
    });

    // Toast notification system (similar to Sonner/Toaster in original)
    function showToast(message, type = 'info') {
        const toastContainer = document.getElementById('toaster');
        if (!toastContainer) return;

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;

        toastContainer.appendChild(toast);

        // Remove toast after 3 seconds
        setTimeout(() => {
            toast.remove();
        }, 3000);
    }

    // Scroll to top functionality for smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Add animation when elements come into view
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe feature cards
    document.querySelectorAll('.feature-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });

    // Initialize page animations
    function initializeAnimations() {
        // Add loaded class to body for smooth entrance
        document.body.classList.add('loaded');
        
        // Animate elements when they come into view
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);

        // Observe all fade-in elements
        document.querySelectorAll('.fade-in, .fade-in-up, .fade-in-left, .fade-in-right').forEach(el => {
            observer.observe(el);
        });
    }

    // Initialize animations after content loads
    setTimeout(initializeAnimations, 100);
    
    // Initialize the page
    console.log('🚀 ESM - Code NexIn Platform loaded successfully!');
    console.log('✨ Animations initialized');
    console.log('📊 Features:', features);
});

// Add a simple performance monitoring function
function measurePerformance() {
    if ('performance' in window) {
        window.addEventListener('load', function() {
            setTimeout(function() {
                const perfData = performance.getEntriesByType('navigation')[0];
                console.log('Page load time:', perfData.loadEventEnd - perfData.fetchStart, 'ms');
            }, 0);
        });
    }
}

measurePerformance();

// Theme toggle functionality (could be expanded)
function toggleTheme() {
    const body = document.body;
    body.classList.toggle('dark-theme');
}