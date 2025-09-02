// Main JavaScript for Intelligent Solutions

document.addEventListener('DOMContentLoaded', function() {
    // Initialize tooltips
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });

    // Initialize popovers
    var popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
    var popoverList = popoverTriggerList.map(function (popoverTriggerEl) {
        return new bootstrap.Popover(popoverTriggerEl);
    });

    // Smooth scrolling for anchor links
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

    // Mobile menu toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            this.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', function() {
            if (navLinks) {
                navLinks.classList.remove('active');
            }
            if (mobileMenuBtn) {
                mobileMenuBtn.classList.remove('active');
            }
        });
    });

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // Hero typing effect
    const heroSubtitle = document.querySelector('.hero-subtitle');
    if (heroSubtitle) {
        const text = heroSubtitle.textContent;
        heroSubtitle.textContent = '';
        heroSubtitle.style.opacity = '1';
        
        let i = 0;
        function typeWriter() {
            if (i < text.length) {
                heroSubtitle.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            }
        }
        
        setTimeout(typeWriter, 1000);
    }

    // Initialize animation system
    function initAnimations() {
        const animatedElements = document.querySelectorAll('[data-animate]');
        
        // Set initial hidden state for animations
        animatedElements.forEach(el => {
            const animationType = el.getAttribute('data-animate');
            
            switch(animationType) {
                case 'fadeInLeft':
                    el.style.opacity = '0';
                    el.style.transform = 'translateX(-50px)';
                    break;
                case 'fadeInRight':
                    el.style.opacity = '0';
                    el.style.transform = 'translateX(50px)';
                    break;
                case 'fadeInUp':
                    el.style.opacity = '0';
                    el.style.transform = 'translateY(50px)';
                    break;
                case 'slideInUp':
                    el.style.opacity = '0';
                    el.style.transform = 'translateY(30px)';
                    break;
                case 'slideInLeft':
                    el.style.opacity = '0';
                    el.style.transform = 'translateX(-30px)';
                    break;
                case 'slideInRight':
                    el.style.opacity = '0';
                    el.style.transform = 'translateX(30px)';
                    break;
                case 'slideInDown':
                    el.style.opacity = '0';
                    el.style.transform = 'translateY(-30px)';
                    break;
                default:
                    el.style.opacity = '0';
                    el.style.transform = 'translateY(30px)';
            }
            
            el.style.transition = 'all 0.8s ease';
        });
    }

    // Animation observer
    const animationObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.getAttribute('data-delay') || 0;
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translate(0, 0)';
                    entry.target.classList.add('animate-in');
                }, delay);
                animationObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    // Initialize animations and start observing
    initAnimations();
    
    // Observe all animated elements
    document.querySelectorAll('[data-animate]').forEach(el => {
        animationObserver.observe(el);
    });

    // Progress bar animations for tech section
    function animateProgressBars() {
        const progressBars = document.querySelectorAll('.progress-bar');
        progressBars.forEach((bar, index) => {
            const width = bar.getAttribute('data-width');
            if (width) {
                setTimeout(() => {
                    bar.style.width = width + '%';
                }, index * 200);
            }
        });
    }

    // Trigger progress bars when tech section is visible
    const techSection = document.querySelector('#technologies');
    if (techSection) {
        const techObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setTimeout(animateProgressBars, 1000);
                    techObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        
        techObserver.observe(techSection);
    }

    // Quote slider functionality
    let currentQuote = 0;
    const quoteItems = document.querySelectorAll('.quote-item');
    const quoteNavBtns = document.querySelectorAll('.quote-nav-btn');

    function showQuote(index) {
        quoteItems.forEach(item => item.classList.remove('active'));
        quoteNavBtns.forEach(btn => btn.classList.remove('active'));
        
        if (quoteItems[index]) {
            quoteItems[index].classList.add('active');
        }
        if (quoteNavBtns[index]) {
            quoteNavBtns[index].classList.add('active');
        }
    }

    quoteNavBtns.forEach((btn, index) => {
        btn.addEventListener('click', function() {
            currentQuote = index;
            showQuote(currentQuote);
        });
    });

    // Auto-advance quotes
    if (quoteItems.length > 0) {
        setInterval(() => {
            currentQuote = (currentQuote + 1) % quoteItems.length;
            showQuote(currentQuote);
        }, 5000);
    }

    // Contact form functionality
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const submitBtn = this.querySelector('.submit-btn');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Отправляем...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                showNotification('Сообщение успешно отправлено! Мы свяжемся с вами в ближайшее время.', 'success');
                contactForm.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 2000);
        });

        // Phone formatting
        const phoneInput = contactForm.querySelector('#phone');
        if (phoneInput) {
            phoneInput.addEventListener('input', function(e) {
                let value = e.target.value.replace(/\D/g, '');
                if (value.length >= 2) {
                    value = value.substring(0, 2) + ' ' + value.substring(2);
                }
                if (value.length >= 6) {
                    value = value.substring(0, 6) + ' ' + value.substring(6);
                }
                if (value.length >= 9) {
                    value = value.substring(0, 9) + ' ' + value.substring(9, 11);
                }
                e.target.value = value;
            });
        }
    }

    // Initialize Yandex Map
    function initYandexMap() {
        if (typeof ymaps !== 'undefined') {
            ymaps.ready(function() {
                const map = new ymaps.Map('yandex-map', {
                    center: [41.311158, 69.279737],
                    zoom: 15,
                    controls: ['zoomControl', 'fullscreenControl']
                });

                const placemark = new ymaps.Placemark([41.311158, 69.279737], {
                    balloonContent: `
                        <div style="padding: 10px;">
                            <h4 style="margin: 0 0 10px 0; color: #2563eb;">Intelligent Solutions</h4>
                            <p style="margin: 0; color: #64748b;">
                                Чиланзарский район, МФУ Бешйогоч<br>
                                Чиланзарский 5-й микрорайон, дом 32, квартира 2
                            </p>
                        </div>
                    `
                }, {
                    preset: 'islands#blueIcon'
                });

                map.geoObjects.add(placemark);
            });
        }
    }

    // Initialize map when contact section is visible
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
        const mapObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setTimeout(initYandexMap, 1000);
                    mapObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        
        mapObserver.observe(contactSection);
    }

    // Scroll to top functionality
    function scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    // Show/hide back to top button based on scroll position
    window.addEventListener('scroll', function() {
        const backToTopBtn = document.querySelector('.back-to-top-btn');
        if (backToTopBtn) {
            if (window.pageYOffset > 300) {
                backToTopBtn.style.opacity = '1';
                backToTopBtn.style.visibility = 'visible';
            } else {
                backToTopBtn.style.opacity = '0';
                backToTopBtn.style.visibility = 'hidden';
            }
        }
    });

    // Newsletter form submission
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            if (email) {
                // Here you would typically send the email to your backend
                alert('Спасибо за подписку! Мы будем держать вас в курсе наших новостей.');
                this.querySelector('input[type="email"]').value = '';
            }
        });
    }

    // Utility functions
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
        notification.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
        notification.innerHTML = `
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 3000);
    }

    console.log('Intelligent Solutions website loaded successfully!');
});
