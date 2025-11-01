document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const navButtons = document.querySelector('.nav-buttons');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            navButtons.classList.toggle('active');
            this.classList.toggle('active');
        });
    }
    
    // Testimonial Slider
    const testimonialSlider = document.querySelector('.testimonial-slider');
    const testimonials = document.querySelectorAll('.testimonial');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;
    
    function showSlide(index) {
        if (testimonialSlider) {
            testimonialSlider.style.transform = `translateX(-${index * 100}%)`;
            
            // Update active dot
            dots.forEach(dot => dot.classList.remove('active'));
            if (dots[index]) {
                dots[index].classList.add('active');
            }
            
            currentSlide = index;
        }
    }
    
    // Add click event to dots
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
        });
    });
    
    // Auto slide testimonials
    function autoSlide() {
        if (testimonials.length > 1) {
            currentSlide = (currentSlide + 1) % testimonials.length;
            showSlide(currentSlide);
        }
    }
    
    // Set interval for auto sliding
    if (testimonials.length > 1) {
        setInterval(autoSlide, 5000);
    }
    
    // Program Card Hover Effect
    const programCards = document.querySelectorAll('.program-card');
    
    programCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.classList.add('hovered');
        });
        
        card.addEventListener('mouseleave', function() {
            this.classList.remove('hovered');
        });
    });
    
    // Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Sticky Header Effect
    const header = document.querySelector('header');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            // Scrolling down
            header.classList.add('hide');
        } else {
            // Scrolling up
            header.classList.remove('hide');
        }
        
        lastScrollTop = scrollTop;
    });
    
    // Form Validation for Contact Form
    const contactForm = document.querySelector('.contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simple validation
            let isValid = true;
            const requiredFields = contactForm.querySelectorAll('[required]');
            
            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    isValid = false;
                    field.classList.add('error');
                } else {
                    field.classList.remove('error');
                }
            });
            
            // Email validation
            const emailField = contactForm.querySelector('input[type="email"]');
            if (emailField && emailField.value.trim()) {
                const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailPattern.test(emailField.value)) {
                    isValid = false;
                    emailField.classList.add('error');
                }
            }
            
            if (isValid) {
                // Simulate form submission
                const submitBtn = contactForm.querySelector('button[type="submit"]');
                if (submitBtn) {
                    submitBtn.disabled = true;
                    submitBtn.textContent = 'Sending...';
                    
                    // Simulate API call
                    setTimeout(() => {
                        contactForm.reset();
                        submitBtn.disabled = false;
                        submitBtn.textContent = 'Send Message';
                        
                        // Show success message
                        const successMessage = document.createElement('div');
                        successMessage.className = 'success-message';
                        successMessage.textContent = 'Your message has been sent successfully!';
                        contactForm.appendChild(successMessage);
                        
                        setTimeout(() => {
                            successMessage.remove();
                        }, 3000);
                    }, 1500);
                }
            }
        });
    }
    
    // Membership Plan Selection
    const membershipCards = document.querySelectorAll('.membership-card');
    const choosePlanBtns = document.querySelectorAll('.membership-card .btn');
    
    choosePlanBtns.forEach((btn, index) => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Reset all cards
            membershipCards.forEach(card => {
                card.classList.remove('selected');
            });
            
            // Select current card
            membershipCards[index].classList.add('selected');
            
            // Simulate plan selection
            const planName = membershipCards[index].querySelector('h3').textContent;
            
            // Show confirmation modal (if it exists)
            const modal = document.querySelector('.modal');
            if (modal) {
                const modalPlanName = modal.querySelector('.plan-name');
                if (modalPlanName) {
                    modalPlanName.textContent = planName;
                }
                
                modal.classList.add('active');
            } else {
                // Alert if no modal exists
                alert(`You have selected the ${planName} plan. Proceed to checkout.`);
            }
        });
    });
    
    // Close Modal
    const closeModalBtns = document.querySelectorAll('.close-modal');
    
    closeModalBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const modal = this.closest('.modal');
            if (modal) {
                modal.classList.remove('active');
            }
        });
    });
    
    // Backend API Mock
    window.RahulClubAPI = {
        // Mock login function
        login: function(email, password) {
            return new Promise((resolve, reject) => {
                setTimeout(() => {
                    if (email && password) {
                        resolve({
                            success: true,
                            user: {
                                name: 'Test User',
                                email: email,
                                membership: 'Basic'
                            },
                            token: 'mock-jwt-token'
                        });
                    } else {
                        reject({
                            success: false,
                            message: 'Invalid credentials'
                        });
                    }
                }, 1000);
            });
        },
        
        // Mock registration function
        register: function(name, email, password) {
            return new Promise((resolve, reject) => {
                setTimeout(() => {
                    if (name && email && password) {
                        resolve({
                            success: true,
                            message: 'Registration successful'
                        });
                    } else {
                        reject({
                            success: false,
                            message: 'Please fill all required fields'
                        });
                    }
                }, 1000);
            });
        },
        
        // Mock function to get available classes
        getClasses: function() {
            return new Promise((resolve) => {
                setTimeout(() => {
                    resolve([
                        {
                            id: 1,
                            name: 'Yoga Basics',
                            trainer: 'Priya Sharma',
                            time: '6:00 AM - 7:00 AM',
                            day: 'Monday, Wednesday, Friday',
                            capacity: 20,
                            available: 8
                        },
                        {
                            id: 2,
                            name: 'HIIT Workout',
                            trainer: 'Rahul Mehta',
                            time: '7:00 PM - 8:00 PM',
                            day: 'Tuesday, Thursday',
                            capacity: 15,
                            available: 5
                        },
                        {
                            id: 3,
                            name: 'Zumba Dance',
                            trainer: 'Neha Singh',
                            time: '6:00 PM - 7:00 PM',
                            day: 'Monday, Wednesday, Friday',
                            capacity: 25,
                            available: 12
                        },
                        {
                            id: 4,
                            name: 'Strength Training',
                            trainer: 'Vikram Khanna',
                            time: '8:00 AM - 9:00 AM',
                            day: 'Tuesday, Thursday, Saturday',
                            capacity: 15,
                            available: 3
                        }
                    ]);
                }, 800);
            });
        },
        
        // Mock function to book a class
        bookClass: function(classId, userId) {
            return new Promise((resolve) => {
                setTimeout(() => {
                    resolve({
                        success: true,
                        message: 'Class booked successfully',
                        bookingId: 'BK' + Math.floor(Math.random() * 10000)
                    });
                }, 1200);
            });
        },
        
        // Mock function to get user profile
        getUserProfile: function(userId) {
            return new Promise((resolve) => {
                setTimeout(() => {
                    resolve({
                        name: 'Test User',
                        email: 'test@example.com',
                        membership: 'Basic',
                        joinDate: '2023-01-15',
                        upcomingClasses: [
                            {
                                id: 1,
                                name: 'Yoga Basics',
                                time: '6:00 AM - 7:00 AM',
                                day: 'Monday, Wednesday, Friday'
                            }
                        ],
                        stats: {
                            classesAttended: 12,
                            totalWorkoutHours: 18,
                            averageRating: 4.5
                        }
                    });
                }, 1000);
            });
        }
    };
    
    // Initialize any login/register forms with the mock API
    const loginForm = document.querySelector('.login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = this.querySelector('input[type="email"]').value;
            const password = this.querySelector('input[type="password"]').value;
            
            window.RahulClubAPI.login(email, password)
                .then(response => {
                    // Store user data in localStorage
                    localStorage.setItem('user', JSON.stringify(response.user));
                    localStorage.setItem('token', response.token);
                    
                    // Redirect to dashboard or home page
                    window.location.href = 'dashboard.html';
                })
                .catch(error => {
                    // Show error message
                    const errorElement = document.createElement('div');
                    errorElement.className = 'error-message';
                    errorElement.textContent = error.message;
                    loginForm.appendChild(errorElement);
                    
                    setTimeout(() => {
                        errorElement.remove();
                    }, 3000);
                });
        });
    }
});