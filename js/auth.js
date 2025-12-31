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

        Utils.clearFormErrors(form);

        // Validate
        const errors = {};
        if (!email) errors.email = 'Email is required';
        if (!password) errors.password = 'Password is required';

        if (Object.keys(errors).length > 0) {
            Utils.showFormErrors(errors);
            return;
        }

        // Find user
        const user = DataStore.getUserByEmail(email);

        if (!user) {
            Utils.showNotification('User not found', 'error');
            return;
        }

        if (user.password !== password) {
            Utils.showNotification('Invalid password', 'error');
            return;
        }

        // Set current user
        DataStore.setCurrentUser(user);
        Utils.showNotification(`Welcome back, ${user.name}!`, 'success');

        // Redirect to dashboard
        setTimeout(() => {
            Utils.redirectToDashboard(user.role);
        }, 1000);
    },

    // Handle registration
    handleRegister(e) {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);

        const userData = {
            name: formData.get('name'),
            email: formData.get('email'),
            password: formData.get('password'),
            role: formData.get('role') || 'student'
        };

        const confirmPassword = formData.get('confirmPassword');

        Utils.clearFormErrors(form);

        // Validate
        const errors = {};
        if (!userData.name) errors.name = 'Name is required';
        if (!userData.email) errors.email = 'Email is required';
        if (!Utils.validateEmail(userData.email)) errors.email = 'Invalid email format';
        if (!userData.password) errors.password = 'Password is required';
        if (userData.password.length < 6) errors.password = 'Password must be at least 6 characters';
        if (userData.password !== confirmPassword) errors.confirmPassword = 'Passwords do not match';

        if (Object.keys(errors).length > 0) {
            Utils.showFormErrors(errors);
            return;
        }

        // Check if email already exists
        if (DataStore.getUserByEmail(userData.email)) {
            Utils.showNotification('Email already registered', 'error');
            return;
        }

        // Create user
        const newUser = DataStore.addUser(userData);
        Utils.showNotification('Registration successful! Please login.', 'success');

        // Switch to login form
        form.reset();
        setTimeout(() => {
            this.toggleForms('login');
        }, 1500);
    },

    // Check existing session
    checkExistingSession() {
        const currentUser = DataStore.getCurrentUser();
        if (currentUser) {
            Utils.redirectToDashboard(currentUser.role);
        }
    },

    // Logout
    logout() {
        DataStore.logout();
        Utils.showNotification('Logged out successfully', 'success');
        setTimeout(() => {
            // Get base URL dynamically
            const pathParts = window.location.pathname.split('/');
            const projectIndex = pathParts.findIndex(p => p === 'student-timetable');
            const basePath = pathParts.slice(0, projectIndex + 1).join('/');
            window.location.href = basePath + '/index.php';
        }, 1000);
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
