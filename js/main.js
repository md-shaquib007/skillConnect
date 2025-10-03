document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const mobileNav = document.createElement('div');
    mobileNav.className = 'mobile-nav';
    document.body.appendChild(mobileNav);
    
    // Create mobile nav content
    mobileNav.innerHTML = `
        <div class="mobile-nav-close">
            <i class="fas fa-times"></i>
        </div>
        <ul class="mobile-nav-links">
            <li><a href="index.html">Home</a></li>
            <li><a href="skill-matching.html">Skill Matching</a></li>
            <li><a href="connections.html">Connections</a></li>
            <li><a href="messages.html">Messages</a></li>
        </ul>
        <div class="mobile-auth-buttons">
            <a href="login.html" class="btn btn-outline">Login</a>
            <a href="register.html" class="btn btn-primary">Register</a>
        </div>
    `;
    
    // Toggle mobile menu
    menuToggle.addEventListener('click', function() {
        mobileNav.classList.add('active');
    });
    
    // Close mobile menu
    const mobileNavClose = document.querySelector('.mobile-nav-close');
    mobileNavClose.addEventListener('click', function() {
        mobileNav.classList.remove('active');
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        if (!mobileNav.contains(event.target) && !menuToggle.contains(event.target)) {
            mobileNav.classList.remove('active');
        }
    });
    
    // Form validation
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(event) {
            let isValid = true;
            
            // Validate required fields
            const requiredFields = form.querySelectorAll('[required]');
            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    isValid = false;
                    showError(field, 'This field is required');
                } else {
                    clearError(field);
                }
            });
            
            // Validate email format
            const emailFields = form.querySelectorAll('input[type="email"]');
            emailFields.forEach(field => {
                if (field.value.trim() && !isValidEmail(field.value)) {
                    isValid = false;
                    showError(field, 'Please enter a valid email address');
                }
            });
            
            // Validate password length
            const passwordFields = form.querySelectorAll('input[type="password"]');
            passwordFields.forEach(field => {
                if (field.value.trim() && field.value.length < 8) {
                    isValid = false;
                    showError(field, 'Password must be at least 8 characters long');
                }
            });
            
            // Check if passwords match
            const password = form.querySelector('#password');
            const confirmPassword = form.querySelector('#confirmPassword');
            if (password && confirmPassword && password.value !== confirmPassword.value) {
                isValid = false;
                showError(confirmPassword, 'Passwords do not match');
            }
            
            if (!isValid) {
                event.preventDefault();
            }
        });
    });
    
    // Helper functions for form validation
    function showError(field, message) {
        // Clear any existing error
        clearError(field);
        
        // Add error class to input
        field.classList.add('error');
        
        // Create and append error message
        const errorElement = document.createElement('div');
        errorElement.className = 'form-error';
        errorElement.textContent = message;
        
        // Insert error after the field
        field.parentNode.insertBefore(errorElement, field.nextSibling);
    }
    
    function clearError(field) {
        // Remove error class
        field.classList.remove('error');
        
        // Remove error message if it exists
        const errorElement = field.nextElementSibling;
        if (errorElement && errorElement.className === 'form-error') {
            errorElement.remove();
        }
    }
    
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // Authentication state management (simulated)
    const authState = {
        isLoggedIn: false,
        currentUser: null,
        
        login: function(email, password) {
            // In a real app, this would make an API call to authenticate
            // For demo purposes, we'll simulate successful login
            this.isLoggedIn = true;
            this.currentUser = {
                email: email,
                name: 'Demo User',
                skills: ['JavaScript', 'HTML', 'CSS']
            };
            
            // Store in localStorage to persist across page refreshes
            localStorage.setItem('authState', JSON.stringify({
                isLoggedIn: this.isLoggedIn,
                currentUser: this.currentUser
            }));
            
            return true;
        },
        
        register: function(userData) {
            // In a real app, this would make an API call to register the user
            // For demo purposes, we'll simulate successful registration
            this.isLoggedIn = true;
            this.currentUser = {
                email: userData.email,
                name: userData.name,
                skills: userData.skills || []
            };
            
            // Store in localStorage to persist across page refreshes
            localStorage.setItem('authState', JSON.stringify({
                isLoggedIn: this.isLoggedIn,
                currentUser: this.currentUser
            }));
            
            return true;
        },
        
        logout: function() {
            this.isLoggedIn = false;
            this.currentUser = null;
            
            // Remove from localStorage
            localStorage.removeItem('authState');
            
            // Redirect to home page
            window.location.href = 'index.html';
        },
        
        checkAuth: function() {
            // Check localStorage for auth state
            const storedAuth = localStorage.getItem('authState');
            if (storedAuth) {
                const parsedAuth = JSON.parse(storedAuth);
                this.isLoggedIn = parsedAuth.isLoggedIn;
                this.currentUser = parsedAuth.currentUser;
            }
            
            return this.isLoggedIn;
        },
        
        updateUserProfile: function(userData) {
            // Update user data
            if (this.currentUser) {
                this.currentUser = { ...this.currentUser, ...userData };
                
                // Update localStorage
                localStorage.setItem('authState', JSON.stringify({
                    isLoggedIn: this.isLoggedIn,
                    currentUser: this.currentUser
                }));
                
                return true;
            }
            
            return false;
        }
    };
    
    // Check authentication state on page load
    authState.checkAuth();
    
    // Update UI based on auth state
    updateAuthUI();
    
    function updateAuthUI() {
        const authButtons = document.querySelector('.auth-buttons');
        const mobileAuthButtons = document.querySelector('.mobile-auth-buttons');
        
        if (authState.isLoggedIn && authButtons) {
            // Replace login/register buttons with user menu
            authButtons.innerHTML = `
                <div class="user-menu">
                    <div class="user-menu-trigger">
                        <span>${authState.currentUser.name}</span>
                        <i class="fas fa-chevron-down"></i>
                    </div>
                    <div class="user-menu-dropdown">
                        <a href="profile.html">My Profile</a>
                        <a href="skill-matching.html">Skill Matching</a>
                        <a href="connections.html">My Connections</a>
                        <a href="messages.html">Messages</a>
                        <a href="#" id="logout-btn">Logout</a>
                    </div>
                </div>
            `;
            
            // Add event listener to logout button
            document.getElementById('logout-btn').addEventListener('click', function(e) {
                e.preventDefault();
                authState.logout();
            });
            
            // Toggle user menu dropdown
            const userMenuTrigger = document.querySelector('.user-menu-trigger');
            const userMenuDropdown = document.querySelector('.user-menu-dropdown');
            
            userMenuTrigger.addEventListener('click', function() {
                userMenuDropdown.classList.toggle('active');
            });
            
            // Close dropdown when clicking outside
            document.addEventListener('click', function(event) {
                if (!userMenuTrigger.contains(event.target) && !userMenuDropdown.contains(event.target)) {
                    userMenuDropdown.classList.remove('active');
                }
            });
        }
        
        // Update mobile menu auth buttons
        if (authState.isLoggedIn && mobileAuthButtons) {
            mobileAuthButtons.innerHTML = `
                <a href="profile.html" class="btn btn-outline">My Profile</a>
                <a href="#" id="mobile-logout-btn" class="btn btn-primary">Logout</a>
            `;
            
            // Add event listener to mobile logout button
            document.getElementById('mobile-logout-btn').addEventListener('click', function(e) {
                e.preventDefault();
                authState.logout();
            });
        }
    }
    
    // Handle login form submission
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            
            const success = authState.login(email, password);
            
            if (success) {
                // Redirect to profile page or dashboard
                window.location.href = 'profile.html';
            }
        });
    }
    
    // Handle registration form submission
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const userData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                skills: getSelectedSkills()
            };
            
            const success = authState.register(userData);
            
            if (success) {
                // Redirect to profile page
                window.location.href = 'profile.html';
            }
        });
    }
    
    // Helper function to get selected skills from checkboxes
    function getSelectedSkills() {
        const skillCheckboxes = document.querySelectorAll('input[name="skills"]:checked');
        return Array.from(skillCheckboxes).map(checkbox => checkbox.value);
    }
    
    // Handle profile form submission
    const profileForm = document.getElementById('profile-form');
    if (profileForm) {
        // Populate form with user data
        if (authState.isLoggedIn) {
            const user = authState.currentUser;
            
            if (document.getElementById('name')) {
                document.getElementById('name').value = user.name || '';
            }
            
            if (document.getElementById('email')) {
                document.getElementById('email').value = user.email || '';
            }
            
            // Set skills checkboxes
            if (user.skills && user.skills.length > 0) {
                user.skills.forEach(skill => {
                    const checkbox = document.querySelector(`input[name="skills"][value="${skill}"]`);
                    if (checkbox) {
                        checkbox.checked = true;
                    }
                });
            }
        }
        
        // Handle form submission
        profileForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const userData = {
                name: document.getElementById('name').value,
                skills: getSelectedSkills()
            };
            
            const success = authState.updateUserProfile(userData);
            
            if (success) {
                // Show success message
                const successMessage = document.createElement('div');
                successMessage.className = 'alert alert-success';
                successMessage.textContent = 'Profile updated successfully!';
                
                profileForm.prepend(successMessage);
                
                // Remove message after 3 seconds
                setTimeout(() => {
                    successMessage.remove();
                }, 3000);
            }
        });
    }
    
    // Protect routes that require authentication
    const protectedPages = ['profile.html', 'skill-matching.html', 'connections.html', 'messages.html'];
    const currentPage = window.location.pathname.split('/').pop();
    
    if (protectedPages.includes(currentPage) && !authState.isLoggedIn) {
        // Redirect to login page
        window.location.href = 'login.html';
    }
});