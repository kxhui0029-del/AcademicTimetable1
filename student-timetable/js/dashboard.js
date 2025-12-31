/**
 * Common Dashboard Functions
 */

const Dashboard = {
    // Initialize dashboard
    init() {
        this.checkAuth();
        this.setupMobileMenu();
        this.setupLogout();
        this.updateUserInfo();
    },

    // Check authentication
    checkAuth() {
        const currentUser = Utils.requireAuth();
        if (!currentUser) return;

        // Store for later use
        this.currentUser = currentUser;
    },

    // Setup mobile menu toggle
    setupMobileMenu() {
        const toggleBtn = document.getElementById('mobileMenuToggle');
        const sidebar = document.querySelector('.sidebar');

        if (toggleBtn && sidebar) {
            toggleBtn.addEventListener('click', () => {
                sidebar.classList.toggle('mobile-open');
            });

            // Close sidebar when clicking outside on mobile
            document.addEventListener('click', (e) => {
                if (window.innerWidth <= 1024) {
                    if (!sidebar.contains(e.target) && !toggleBtn.contains(e.target)) {
                        sidebar.classList.remove('mobile-open');
                    }
                }
            });
        }
    },

    // Setup logout
    setupLogout() {
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', (e) => {
                e.preventDefault();
                Utils.confirm('Are you sure you want to logout?', () => {
                    Auth.logout();
                });
            });
        }
    },

    // Update user info in sidebar
    updateUserInfo() {
        const currentUser = DataStore.getCurrentUser();
        if (!currentUser) return;

        const userName = document.getElementById('userName');
        const userRole = document.getElementById('userRole');
        const userAvatar = document.getElementById('userAvatar');

        if (userName) userName.textContent = currentUser.name;
        if (userRole) userRole.textContent = currentUser.role;
        if (userAvatar) userAvatar.textContent = Utils.getInitials(currentUser.name);
    },

    // Render stats cards
    renderStatsCards(stats, containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;

        container.innerHTML = stats.map(stat => `
      <div class="stat-card">
        <div class="stat-header">
          <div class="stat-icon">${stat.icon}</div>
        </div>
        <div class="stat-value">${stat.value}</div>
        <div class="stat-label">${stat.label}</div>
      </div>
    `).join('');
    },

    // Open modal
    openModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    },

    // Close modal
    closeModal(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    },

    // Setup modal close handlers
    setupModal(modalId) {
        const modal = document.getElementById(modalId);
        if (!modal) return;

        const closeBtn = modal.querySelector('.modal-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => this.closeModal(modalId));
        }

        // Close on backdrop click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.closeModal(modalId);
            }
        });

        // Close on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('active')) {
                this.closeModal(modalId);
            }
        });
    }
};

// Initialize on load
if (typeof window !== 'undefined') {
    window.addEventListener('DOMContentLoaded', () => {
        if (document.querySelector('.dashboard-layout')) {
            Dashboard.init();
        }
    });
}
