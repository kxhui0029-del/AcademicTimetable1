/**
 * Authentication Module
 * Handles login, registration, and session management
 */

const Auth = {
    // Initialize auth module
    init() {
        this.setupEventListeners();
        this.checkExistingSession();
    },

    // Setup event listeners
    setupEventListeners() {
        const loginForm = document.getElementById('loginForm');
        const registerForm = document.getElementById('registerForm');
        const showRegisterBtn = document.getElementById('showRegister');
        const showLoginBtn = document.getElementById('showLogin');

        if (loginForm) {
            loginForm.addEventListener('submit', (e) => this.handleLogin(e));
        }

        if (registerForm) {
            registerForm.addEventListener('submit', (e) => this.handleRegister(e));
        }

        if (showRegisterBtn) {
            showRegisterBtn.addEventListener('click', () => this.toggleForms('register'));
        }

        if (showLoginBtn) {
            showLoginBtn.addEventListener('click', () => this.toggleForms('login'));
        }
    },

    // Toggle between login and register forms
    toggleForms(formType) {
        const loginSection = document.getElementById('loginSection');
        const registerSection = document.getElementById('registerSection');

        if (formType === 'register') {
            loginSection.classList.add('hidden');
            registerSection.classList.remove('hidden');
        } else {
            registerSection.classList.add('hidden');
            loginSection.classList.remove('hidden');
        }
    },

    // Handle login
    handleLogin(e) {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const email = formData.get('email');
        const password = formData.get('password');

        try {
            // Clear previous errors
            Validator.clearFormErrors();

            // Validate inputs
            const errors = {};

            if (!email || !password) {
                errorHandler.error('Please enter both email and password');
                return;
            }

            // Validate email format
            const emailValidation = Validator.validateEmail(email);
            if (!emailValidation.valid) {
                errorHandler.error(emailValidation.error);
                return;
            }

            // Find user
            const user = DataStore.getUserByEmail(email);

            if (!user) {
                errorHandler.error('Invalid credentials. Please try again.');
                return;
            }

            if (user.password !== password) {
                errorHandler.error('Invalid credentials. Please try again.');
                return;
            }

            // Set current user
            const setResult = DataStore.setCurrentUser(user);

            if (!setResult || !setResult.success) {
                errorHandler.error('Failed to save session. Please try again.');
                return;
            }

            errorHandler.success(`Welcome back, ${user.name}!`);

            // Redirect to dashboard
            setTimeout(() => {
                Utils.redirectToDashboard(user.role);
            }, 1000);

        } catch (error) {
            errorHandler.handleError(error, 'Login');
        }
    },

    // Handle registration
    handleRegister(e) {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);

        try {
            const userData = {
                name: formData.get('name'),
                email: formData.get('email'),
                password: formData.get('password'),
                role: formData.get('role') || 'student'
            };

            const confirmPassword = formData.get('confirmPassword');

            Validator.clearFormErrors();

            // Validate
            const errors = {};

            const nameValidation = Validator.validateRequired(userData.name, 'Name');
            if (!nameValidation.valid) errors.name = nameValidation.error;

            const emailValidation = Validator.validateEmail(userData.email);
            if (!emailValidation.valid) errors.email = emailValidation.error;

            if (!userData.password) {
                errors.password = 'Password is required';
            } else if (userData.password.length < 6) {
                errors.password = 'Password must be at least 6 characters';
            }

            if (userData.password !== confirmPassword) {
                errors.confirmPassword = 'Passwords do not match';
            }

            if (Object.keys(errors).length > 0) {
                Validator.showFormErrors(errors);
                errorHandler.error('Please fix the errors in the form');
                return;
            }

            // Check if email already exists
            if (DataStore.getUserByEmail(userData.email)) {
                errorHandler.error('Email already registered. Please use a different email.');
                return;
            }

            // Create user
            const newUser = DataStore.addUser(userData);

            if (!newUser) {
                errorHandler.error('Failed to create account. Please try again.');
                return;
            }

            errorHandler.success('Registration successful! Please login.');

            // Switch to login form
            form.reset();
            setTimeout(() => {
                this.toggleForms('login');
            }, 1500);

        } catch (error) {
            errorHandler.handleError(error, 'Registration');
        }
    },

    // Check existing session
    checkExistingSession() {
        try {
            const currentUser = DataStore.getCurrentUser();
            if (currentUser) {
                Utils.redirectToDashboard(currentUser.role);
            }
        } catch (error) {
            console.error('Session check failed:', error);
            // Clear corrupted session
            DataStore.logout();
        }
    },

    // Logout
    logout() {
        try {
            DataStore.logout();
            errorHandler.success('Logged out successfully');
            setTimeout(() => {
                window.location.href = '/index.html';
            }, 1000);
        } catch (error) {
            errorHandler.handleError(error, 'Logout');
        }
    }
};

// Initialize on page load
if (typeof window !== 'undefined') {
    window.addEventListener('DOMContentLoaded', () => {
        if (document.getElementById('loginForm') || document.getElementById('registerForm')) {
            Auth.init();
        }
    });
}
