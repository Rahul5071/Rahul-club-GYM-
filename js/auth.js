// Authentication and User Management for Rahul Club

document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const loginBtn = document.getElementById('loginBtn');
    const userProfileBtn = document.getElementById('userProfileBtn');
    const userName = document.getElementById('userName');
    
    const loginModal = document.getElementById('loginModal');
    const registerModal = document.getElementById('registerModal');
    const classesModal = document.getElementById('classesModal');
    
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    const loginError = document.getElementById('loginError');
    const registerError = document.getElementById('registerError');
    
    const showRegisterLink = document.getElementById('showRegister');
    const showLoginLink = document.getElementById('showLogin');
    
    const closeModalButtons = document.querySelectorAll('.close-modal');
    
    // Check if user is already logged in
    function checkAuthStatus() {
        if (window.rahulClubApi.auth.isLoggedIn()) {
            const user = window.rahulClubApi.auth.getUser();
            showLoggedInUI(user);
        } else {
            showLoggedOutUI();
        }
    }
    
    // Update UI for logged in user
    function showLoggedInUI(user) {
        loginBtn.classList.add('hidden');
        userProfileBtn.classList.remove('hidden');
        userName.textContent = user.name;
    }
    
    // Update UI for logged out user
    function showLoggedOutUI() {
        loginBtn.classList.remove('hidden');
        userProfileBtn.classList.add('hidden');
    }
    
    // Open modal
    function openModal(modal) {
        loginModal.style.display = 'none';
        registerModal.style.display = 'none';
        classesModal.style.display = 'none';
        
        modal.style.display = 'flex';
    }
    
    // Close all modals
    function closeAllModals() {
        loginModal.style.display = 'none';
        registerModal.style.display = 'none';
        classesModal.style.display = 'none';
    }
    
    // Event Listeners
    loginBtn.addEventListener('click', function(e) {
        e.preventDefault();
        openModal(loginModal);
    });
    
    userProfileBtn.addEventListener('click', function(e) {
        e.preventDefault();
        // Show user profile or dropdown menu
        // For now, let's just log out the user when clicking on profile
        if (confirm('Do you want to log out?')) {
            window.rahulClubApi.auth.logout();
            showLoggedOutUI();
        }
    });
    
    showRegisterLink.addEventListener('click', function(e) {
        e.preventDefault();
        openModal(registerModal);
    });
    
    showLoginLink.addEventListener('click', function(e) {
        e.preventDefault();
        openModal(loginModal);
    });
    
    closeModalButtons.forEach(button => {
        button.addEventListener('click', closeAllModals);
    });
    
    // Close modal when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target === loginModal || e.target === registerModal || e.target === classesModal) {
            closeAllModals();
        }
    });
    
    // Handle login form submission
    loginForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        
        loginError.textContent = '';
        
        try {
            const result = await window.rahulClubApi.auth.login(email, password);
            
            if (result.success) {
                closeAllModals();
                showLoggedInUI(result.user);
                alert('Login successful!');
            }
        } catch (error) {
            loginError.textContent = error.message || 'Login failed. Please try again.';
        }
    });
    
    // Handle register form submission
    registerForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const name = document.getElementById('registerName').value;
        const email = document.getElementById('registerEmail').value;
        const password = document.getElementById('registerPassword').value;
        
        registerError.textContent = '';
        
        try {
            const result = await window.rahulClubApi.auth.register(name, email, password);
            
            if (result.success) {
                alert('Registration successful! Please login.');
                openModal(loginModal);
            }
        } catch (error) {
            registerError.textContent = error.message || 'Registration failed. Please try again.';
        }
    });
    
    // Load and display classes
    async function loadClasses() {
        const classesList = document.getElementById('classesList');
        
        try {
            const classes = await window.rahulClubApi.classes.getAll();
            
            if (classes && classes.length > 0) {
                classesList.innerHTML = '';
                
                classes.forEach(classItem => {
                    const classCard = document.createElement('div');
                    classCard.className = 'class-card';
                    
                    const availabilityClass = classItem.available > 5 ? 'available' : 
                                            classItem.available > 0 ? 'limited' : 'full';
                    
                    classCard.innerHTML = `
                        <div class="class-header">
                            <h3>${classItem.name}</h3>
                            <span class="class-availability ${availabilityClass}">
                                ${classItem.available} spots left
                            </span>
                        </div>
                        <div class="class-details">
                            <p><strong>Trainer:</strong> ${classItem.trainer}</p>
                            <p><strong>Time:</strong> ${classItem.time}</p>
                            <p><strong>Days:</strong> ${classItem.day}</p>
                            <p>${classItem.description || ''}</p>
                        </div>
                        <button class="btn btn-primary book-class-btn" data-class-id="${classItem._id}" 
                            ${classItem.available <= 0 ? 'disabled' : ''}>
                            ${classItem.available <= 0 ? 'Class Full' : 'Book Now'}
                        </button>
                    `;
                    
                    classesList.appendChild(classCard);
                });
                
                // Add event listeners to book buttons
                document.querySelectorAll('.book-class-btn').forEach(btn => {
                    btn.addEventListener('click', async function() {
                        if (!window.rahulClubApi.auth.isLoggedIn()) {
                            alert('Please login to book a class');
                            openModal(loginModal);
                            return;
                        }
                        
                        const classId = this.getAttribute('data-class-id');
                        
                        try {
                            const result = await window.rahulClubApi.bookings.bookClass(classId);
                            
                            if (result.success) {
                                // Redirect to booking payment page instead of showing alert
                                window.location.href = `booking-payment.html?classId=${classId}`;
                            }
                        } catch (error) {
                            alert(error.message || 'Failed to book class. Please try again.');
                        }
                    });
                });
            } else {
                classesList.innerHTML = '<p>No classes available at the moment.</p>';
            }
        } catch (error) {
            classesList.innerHTML = `<p>Error loading classes: ${error.message}</p>`;
        }
    }
    
    // Add event listeners to program cards to show classes
    document.querySelectorAll('.program-card .btn-secondary').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            openModal(classesModal);
            loadClasses();
        });
    });
    
    // Initialize
    checkAuthStatus();
});