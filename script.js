// DOM Ready
document.addEventListener('DOMContentLoaded', function() {
    
    // ===== SET CURRENT YEAR IN FOOTER =====
    const currentYearElement = document.getElementById('currentYear');
    if (currentYearElement) {
        currentYearElement.textContent = new Date().getFullYear();
    }
    
    // ===== UPDATE HEADER HEIGHT CSS VARIABLE =====
    function updateHeaderHeight() {
        const header = document.querySelector('.main-header');
        if (header) {
            const headerHeight = header.offsetHeight;
            document.documentElement.style.setProperty('--header-height', `${headerHeight}px`);
        }
    }
    
    // Update initially and on resize
    updateHeaderHeight();
    window.addEventListener('resize', updateHeaderHeight);
    
    // ===== MOBILE MENU TOGGLE =====
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mainNav = document.querySelector('.main-nav');
    const phoneLink = document.querySelector('.phone-link');
    
    if (mobileMenuBtn && mainNav) {
        // Initialize mobile menu state
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        mobileMenuBtn.setAttribute('aria-label', 'Open navigation menu');
        
        mobileMenuBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            
            // Toggle menu visibility
            mainNav.classList.toggle('active');
            
            // Update button state and aria attributes
            this.setAttribute('aria-expanded', !isExpanded);
            this.setAttribute('aria-label', !isExpanded ? 'Close navigation menu' : 'Open navigation menu');
            
            // Add mobile phone link to nav if it doesn't exist
            if (!isExpanded && !document.querySelector('.mobile-phone-link')) {
                const mobilePhoneLink = phoneLink ? phoneLink.cloneNode(true) : createMobilePhoneLink();
                mobilePhoneLink.classList.add('mobile-phone-link');
                mobilePhoneLink.style.display = 'flex';
                mainNav.appendChild(mobilePhoneLink);
            }
            
            // Prevent body scroll when menu is open
            document.body.style.overflow = !isExpanded ? 'hidden' : '';
            
            // Close menu when clicking a link
            if (!isExpanded) {
                const navLinks = mainNav.querySelectorAll('a');
                navLinks.forEach(link => {
                    link.addEventListener('click', function() {
                        mobileMenuBtn.click();
                    });
                });
            }
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (mainNav.classList.contains('active') && 
                !mainNav.contains(event.target) && 
                !mobileMenuBtn.contains(event.target)) {
                mobileMenuBtn.click();
            }
        });
        
        // Close menu on escape key
        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape' && mainNav.classList.contains('active')) {
                mobileMenuBtn.click();
            }
        });
        
        // Close menu on window resize to desktop
        window.addEventListener('resize', function() {
            if (window.innerWidth > 768 && mainNav.classList.contains('active')) {
                mobileMenuBtn.click();
                updateHeaderHeight();
            }
        });
    }
    
    // Helper function to create mobile phone link
    function createMobilePhoneLink() {
        const link = document.createElement('a');
        link.href = 'tel:409-939-4196';
        link.className = 'phone-link';
        link.innerHTML = `
            <i class="fas fa-phone"></i>
            <div>
                <span class="call-label">Call for Free Estimate</span>
                <div class="phone-number">(409) 939-4196</div>
            </div>
        `;
        return link;
    }
    
    // ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip empty or JavaScript links
            if (href === '#' || href === '#!' || href.includes('javascript:')) return;
            
            const targetElement = document.querySelector(href);
            if (targetElement) {
                e.preventDefault();
                
                // Close mobile menu if open
                if (window.innerWidth <= 768 && mobileMenuBtn && 
                    mobileMenuBtn.getAttribute('aria-expanded') === 'true') {
                    mobileMenuBtn.click();
                }
                
                // Get header height for offset
                const headerHeight = document.querySelector('.main-header')?.offsetHeight || 80;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
                const offsetPosition = targetPosition - headerHeight - 20;
                
                // Smooth scroll to target
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
                
                // Update URL without page jump
                if (history.pushState) {
                    history.pushState(null, null, href);
                }
            }
        });
    });
    
    // ===== STICKY HEADER ON SCROLL =====
    const mainHeader = document.querySelector('.main-header');
    if (mainHeader) {
        let lastScrollTop = 0;
        const headerHeight = mainHeader.offsetHeight;
        
        window.addEventListener('scroll', function() {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            if (scrollTop > 100) {
                mainHeader.classList.add('scrolled');
                
                if (scrollTop > lastScrollTop && scrollTop > 200) {
                    // Scrolling down - hide header
                    mainHeader.style.transform = 'translateY(-100%)';
                } else {
                    // Scrolling up - show header
                    mainHeader.style.transform = 'translateY(0)';
                }
            } else {
                // At top of page
                mainHeader.classList.remove('scrolled');
                mainHeader.style.transform = 'translateY(0)';
            }
            
            lastScrollTop = scrollTop;
        });
    }
    
    // ===== INTERACTIVE SERVICE GUIDE =====
    const guideOptions = document.querySelectorAll('.guide-option');
    const guideBackButtons = document.querySelectorAll('.guide-back');
    const guideResult = document.getElementById('guideResult');
    
    if (guideOptions.length > 0 && guideResult) {
        // Guide results configuration
        const guideResults = {
            'residential': {
                title: 'Perfect! Residential Lawn Care Plan',
                description: 'Our most popular plan for standard yards. Includes precision mowing, edging, blowing, and a seasonal fertilization schedule.',
                recommendation: 'We recommend our <strong>Weekly or Biweekly Residential Package</strong>.',
                cta: 'Schedule a free lawn analysis',
                icon: 'fa-home'
            },
            'acreage': {
                title: 'Great! Large Property Care Solution',
                description: 'Specialized equipment and efficient scheduling for properties over 1 acre. We handle big jobs with the same attention to detail.',
                recommendation: 'Our <strong>Custom Acreage Maintenance Plan</strong> is designed for your needs.',
                cta: 'Get a custom quote for your land',
                icon: 'fa-mountain'
            },
            'commercial': {
                title: 'Excellent! Commercial Property Maintenance',
                description: 'Professional, reliable service for businesses, HOA common areas, and rental properties. We work around your business hours.',
                recommendation: 'A <strong>Tailored Commercial Contract</strong> ensures your property always looks its best.',
                cta: 'Discuss commercial contract options',
                icon: 'fa-building'
            },
            'tree': {
                title: 'Tree & Palm Care Service',
                description: 'Expert assessment, trimming, and health care for your trees. Safety and aesthetics combined.',
                recommendation: 'Schedule a <strong>Tree Health Inspection</strong> with our certified arborist.',
                cta: 'Book a tree inspection',
                icon: 'fa-tree'
            },
            'fence': {
                title: 'Fence Building & Repair',
                description: 'From classic wood privacy fences to durable chain-link, we build to last with quality materials.',
                recommendation: 'Start with a <strong>Free On-Site Fence Consultation</strong>.',
                cta: 'Arrange a fence consultation',
                icon: 'fa-grip-lines'
            },
            'clean': {
                title: 'Seasonal Clean-Up & Specialty Service',
                description: 'Leaf removal, gutter cleaning, pressure washing, and overall property rejuvenation.',
                recommendation: 'Our <strong>Seasonal Refresh Package</strong> will have your property looking brand new.',
                cta: 'Plan your seasonal clean-up',
                icon: 'fa-broom'
            }
        };
        
        // Handle guide option clicks
        guideOptions.forEach(option => {
            option.addEventListener('click', function() {
                const resultKey = this.getAttribute('data-result');
                
                if (resultKey && guideResults[resultKey]) {
                    showGuideResult(resultKey);
                }
            });
        });
        
        // Handle back buttons
        guideBackButtons.forEach(button => {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                resetGuide();
            });
        });
        
        // Function to display guide result
        function showGuideResult(key) {
            const result = guideResults[key];
            if (!result) return;
            
            // Hide all steps if they exist
            const guideSteps = document.querySelectorAll('.guide-step');
            if (guideSteps.length > 0) {
                guideSteps.forEach(step => {
                    step.classList.remove('active');
                });
            }
            
            // Build and show result HTML
            guideResult.innerHTML = `
                <div class="result-content fade-in">
                    <div style="text-align: center; margin-bottom: var(--space-md);">
                        <i class="fas ${result.icon}" style="font-size: 3rem; color: var(--accent-gold); margin-bottom: var(--space-sm);"></i>
                        <h3 style="color: var(--primary-green);">${result.title}</h3>
                    </div>
                    <p style="margin-bottom: var(--space-md); color: var(--neutral-gray);">${result.description}</p>
                    <div style="background: var(--neutral-lighter); padding: var(--space-md); border-radius: var(--radius-md); margin-bottom: var(--space-lg);">
                        <p style="margin-bottom: 0; color: var(--neutral-dark);"><strong style="color: var(--primary-green);">Recommendation:</strong> ${result.recommendation}</p>
                    </div>
                    <div class="result-actions" style="display: flex; flex-wrap: wrap; gap: var(--space-sm); justify-content: center;">
                        <a href="#lead-section" class="btn btn-primary" onclick="scrollToLeadSection()" style="flex: 1; min-width: 200px;">
                            <i class="fas fa-calendar-check"></i> ${result.cta}
                        </a>
                        <a href="tel:409-939-4196" class="btn btn-secondary" style="flex: 1; min-width: 200px;">
                            <i class="fas fa-phone"></i> Call Now: (409) 939-4196
                        </a>
                        <button class="guide-back btn btn-outline" onclick="resetGuide()" style="flex: 1; min-width: 200px;">
                            <i class="fas fa-redo"></i> Start Over
                        </button>
                    </div>
                </div>
            `;
            
            guideResult.style.display = 'block';
            guideResult.classList.add('fade-in');
            
            // Scroll to result
            setTimeout(() => {
                guideResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }, 100);
        }
        
        // Make reset function globally available
        window.resetGuide = function() {
            const guideSteps = document.querySelectorAll('.guide-step');
            if (guideSteps.length > 0) {
                guideSteps.forEach(step => {
                    step.classList.remove('active');
                });
                document.getElementById('step1').classList.add('active');
            }
            guideResult.style.display = 'none';
            guideResult.classList.remove('fade-in');
        };
        
        // Helper function to scroll to lead section
        window.scrollToLeadSection = function() {
            const leadSection = document.getElementById('lead-section');
            if (leadSection) {
                const headerHeight = document.querySelector('.main-header')?.offsetHeight || 80;
                const targetPosition = leadSection.getBoundingClientRect().top + window.pageYOffset;
                const offsetPosition = targetPosition - headerHeight;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        };
    }
    
    // ===== MAP DOT INTERACTIONS =====
    const mapDots = document.querySelectorAll('.map-dot');
    if (mapDots.length > 0) {
        mapDots.forEach(dot => {
            dot.addEventListener('mouseenter', function() {
                // Add a subtle pulse effect
                this.style.animation = 'pulseDot 1.5s infinite';
            });
            
            dot.addEventListener('mouseleave', function() {
                this.style.animation = '';
            });
            
            dot.addEventListener('click', function() {
                const area = this.getAttribute('data-area') || 'this area';
                showAreaAlert(area);
            });
        });
        
        function showAreaAlert(area) {
            // Remove existing alerts
            document.querySelectorAll('.area-alert, .area-alert-overlay').forEach(el => el.remove());
            
            // Create overlay
            const overlay = document.createElement('div');
            overlay.className = 'area-alert-overlay';
            overlay.style.animation = 'fadeIn 0.3s ease';
            
            // Create alert
            const alert = document.createElement('div');
            alert.className = 'area-alert';
            alert.innerHTML = `
                <div style="text-align: center;">
                    <i class="fas fa-map-marker-alt" style="font-size: 3rem; color: var(--accent-gold); margin-bottom: var(--space-sm);"></i>
                    <h3 style="color: var(--primary-green); margin-bottom: var(--space-sm);">Service Available in ${area}!</h3>
                    <p style="margin-bottom: var(--space-md); color: var(--neutral-gray);">
                        We provide comprehensive lawn care and property maintenance services in ${area}. 
                        Call us for a neighborhood-specific quote.
                    </p>
                    <div style="display: flex; flex-direction: column; gap: var(--space-sm);">
                        <a href="tel:409-939-4196" class="btn btn-primary">
                            <i class="fas fa-phone"></i> Call (409) 939-4196
                        </a>
                        <button onclick="closeAreaAlert()" class="btn btn-outline">
                            <i class="fas fa-times"></i> Close
                        </button>
                    </div>
                </div>
            `;
            
            // Add to document
            document.body.appendChild(overlay);
            document.body.appendChild(alert);
            
            // Close on overlay click
            overlay.addEventListener('click', closeAreaAlert);
            
            // Close on escape key
            document.addEventListener('keydown', function closeOnEscape(e) {
                if (e.key === 'Escape') {
                    closeAreaAlert();
                    document.removeEventListener('keydown', closeOnEscape);
                }
            });
            
            // Prevent scrolling
            document.body.style.overflow = 'hidden';
        }
        
        window.closeAreaAlert = function() {
            document.querySelectorAll('.area-alert, .area-alert-overlay').forEach(el => el.remove());
            document.body.style.overflow = '';
        };
    }
    
    // ===== LAZY LOADING FOR IMAGES =====
    if ('IntersectionObserver' in window) {
        const lazyImages = document.querySelectorAll('img[loading="lazy"]');
        
        if (lazyImages.length > 0) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        
                        // Load the actual image
                        if (img.dataset.src) {
                            img.src = img.dataset.src;
                        }
                        
                        // Load srcset if available
                        if (img.dataset.srcset) {
                            img.srcset = img.dataset.srcset;
                        }
                        
                        // Remove data attributes
                        img.removeAttribute('data-src');
                        img.removeAttribute('data-srcset');
                        
                        // Add loaded class for fade-in effect
                        img.classList.add('loaded');
                        
                        // Stop observing
                        observer.unobserve(img);
                    }
                });
            }, {
                rootMargin: '50px 0px',
                threshold: 0.1
            });
            
            lazyImages.forEach(img => imageObserver.observe(img));
        }
    }
    
    // ===== FORM VALIDATION FOR LEAD CAPTURE =====
    const leadForm = document.querySelector('.lead-form form');
    if (leadForm) {
        leadForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let isValid = true;
            const inputs = this.querySelectorAll('input[required], select[required], textarea[required]');
            
            // Basic validation
            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    showError(input, 'This field is required');
                } else {
                    clearError(input);
                }
            });
            
            // Email validation
            const emailInput = this.querySelector('input[type="email"]');
            if (emailInput && emailInput.value) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(emailInput.value)) {
                    isValid = false;
                    showError(emailInput, 'Please enter a valid email address');
                }
            }
            
            // Phone validation
            const phoneInput = this.querySelector('input[type="tel"]');
            if (phoneInput && phoneInput.value) {
                const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
                const cleanedPhone = phoneInput.value.replace(/\D/g, '');
                if (!phoneRegex.test(cleanedPhone)) {
                    isValid = false;
                    showError(phoneInput, 'Please enter a valid phone number');
                }
            }
            
            if (isValid) {
                // Show loading state
                const submitBtn = this.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerHTML;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
                submitBtn.disabled = true;
                
                // Simulate form submission (replace with actual AJAX call)
                setTimeout(() => {
                    showFormSuccess(this);
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                }, 1500);
            }
        });
        
        // Add real-time validation
        const formInputs = leadForm.querySelectorAll('input, select, textarea');
        formInputs.forEach(input => {
            input.addEventListener('blur', function() {
                if (this.hasAttribute('required') && !this.value.trim()) {
                    showError(this, 'This field is required');
                } else {
                    clearError(this);
                }
            });
            
            // Clear error on input
            input.addEventListener('input', function() {
                clearError(this);
            });
        });
        
        function showError(input, message) {
            clearError(input);
            input.style.borderColor = '#dc3545';
            
            const errorDiv = document.createElement('div');
            errorDiv.className = 'form-error';
            errorDiv.style.color = '#dc3545';
            errorDiv.style.fontSize = '0.85rem';
            errorDiv.style.marginTop = '0.25rem';
            errorDiv.textContent = message;
            
            input.parentNode.appendChild(errorDiv);
        }
        
        function clearError(input) {
            input.style.borderColor = '';
            const errorDiv = input.parentNode.querySelector('.form-error');
            if (errorDiv) {
                errorDiv.remove();
            }
        }
        
        function showFormSuccess(form) {
            const successMessage = document.createElement('div');
            successMessage.className = 'form-success fade-in';
            successMessage.innerHTML = `
                <div style="
                    background: linear-gradient(135deg, var(--primary-green-light), var(--primary-green));
                    color: var(--white);
                    padding: var(--space-lg);
                    border-radius: var(--radius-lg);
                    text-align: center;
                    margin-top: var(--space-md);
                    animation: fadeIn 0.5s ease;
                ">
                    <i class="fas fa-check-circle" style="font-size: 3rem; margin-bottom: var(--space-sm);"></i>
                    <h3 style="color: var(--white); margin-bottom: var(--space-sm);">Thank You!</h3>
                    <p style="margin-bottom: var(--space-md); opacity: 0.9;">
                        Your request has been submitted. We'll contact you within 24 hours.
                        For immediate assistance, call (409) 939-4196.
                    </p>
                    <button onclick="resetForm(this)" class="btn btn-outline" style="background: rgba(255,255,255,0.1); color: var(--white);">
                        <i class="fas fa-plus"></i> Submit Another Request
                    </button>
                </div>
            `;
            
            form.style.display = 'none';
            form.parentNode.insertBefore(successMessage, form.nextSibling);
            
            // Scroll to success message
            setTimeout(() => {
                successMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }, 100);
        }
        
        window.resetForm = function(button) {
            const form = button.closest('.lead-form').querySelector('form');
            const successMessage = button.closest('.form-success');
            
            if (form && successMessage) {
                form.reset();
                form.style.display = 'block';
                successMessage.remove();
                
                // Clear any remaining errors
                form.querySelectorAll('.form-error').forEach(error => error.remove());
                form.querySelectorAll('input, select, textarea').forEach(input => {
                    input.style.borderColor = '';
                });
            }
        };
    }
    
    // ===== ANIMATE ELEMENTS ON SCROLL =====
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.service-card, .detail, .area-group');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;
            
            if (elementPosition < screenPosition) {
                element.classList.add('animated');
            }
        });
    };
    
    // Run on load and scroll
    window.addEventListener('load', animateOnScroll);
    window.addEventListener('scroll', animateOnScroll);
    
    // ===== ADD VISUAL FEEDBACK TO INTERACTIVE ELEMENTS =====
    const interactiveElements = document.querySelectorAll('.service-card, .guide-option, .map-dot, .btn:not(.btn-nav-cta)');
    
    interactiveElements.forEach(element => {
        element.addEventListener('mousedown', function() {
            this.style.transform = 'scale(0.98)';
        });
        
        element.addEventListener('mouseup', function() {
            this.style.transform = '';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
    
    // ===== BACK TO TOP BUTTON =====
    const backToTop = document.createElement('button');
    backToTop.innerHTML = '<i class="fas fa-chevron-up"></i>';
    backToTop.style.position = 'fixed';
    backToTop.style.bottom = '20px';
    backToTop.style.right = '20px';
    backToTop.style.width = '50px';
    backToTop.style.height = '50px';
    backToTop.style.borderRadius = '50%';
    backToTop.style.backgroundColor = 'var(--accent-gold)';
    backToTop.style.color = 'var(--white)';
    backToTop.style.border = 'none';
    backToTop.style.cursor = 'pointer';
    backToTop.style.boxShadow = '0 4px 12px var(--shadow-medium)';
    backToTop.style.zIndex = '1000';
    backToTop.style.opacity = '0';
    backToTop.style.visibility = 'hidden';
    backToTop.style.transition = 'all 0.3s ease';
    backToTop.setAttribute('aria-label', 'Back to top');
    backToTop.classList.add('back-to-top');
    
    document.body.appendChild(backToTop);
    
    backToTop.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 500) {
            backToTop.style.opacity = '1';
            backToTop.style.visibility = 'visible';
        } else {
            backToTop.style.opacity = '0';
            backToTop.style.visibility = 'hidden';
        }
    });
    
    // ===== ENHANCE ACCESSIBILITY =====
    // Add focus styles for keyboard navigation
    document.addEventListener('keyup', function(e) {
        if (e.key === 'Tab') {
            const focusedElement = document.activeElement;
            if (focusedElement && focusedElement.classList) {
                focusedElement.classList.add('keyboard-focus');
                
                focusedElement.addEventListener('blur', function() {
                    this.classList.remove('keyboard-focus');
                }, { once: true });
            }
        }
    });
    
    // Add CSS for keyboard focus
    const keyboardFocusStyle = document.createElement('style');
    keyboardFocusStyle.textContent = `
        .keyboard-focus {
            outline: 3px solid var(--accent-gold) !important;
            outline-offset: 2px !important;
        }
    `;
    document.head.appendChild(keyboardFocusStyle);
    
    // ===== INITIALIZE ANIMATIONS =====
    // Add transition delays for staggered animations
    document.querySelectorAll('.service-card').forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.1}s`;
    });
    
    document.querySelectorAll('.detail').forEach((detail, index) => {
        detail.style.transitionDelay = `${index * 0.1}s`;
    });
    
    document.querySelectorAll('.area-group').forEach((group, index) => {
        group.style.transitionDelay = `${index * 0.1}s`;
    });
});