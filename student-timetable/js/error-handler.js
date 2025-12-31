/**
 * Error Handler & Toast Notification System
 * Central error handling utility for Student Timetable System
 */

class ErrorHandler {
    constructor() {
        this.toastContainer = null;
        this.isHandlingError = false; // Prevent infinite loop
        this.initToastContainer();
    }

    /**
     * Initialize toast container
     */
    initToastContainer() {
        try {
            if (!document.getElementById('toast-container')) {
                const container = document.createElement('div');
                container.id = 'toast-container';
                container.className = 'toast-container';
                document.body.appendChild(container);
                this.toastContainer = container;
            } else {
                this.toastContainer = document.getElementById('toast-container');
            }
        } catch (error) {
            console.error('Failed to initialize toast container:', error);
        }
    }

    /**
     * Show toast notification
     * @param {string} message - Message to display
     * @param {string} type - success, error, warning, info
     * @param {number} duration - Duration in ms (default: 5000)
     */
    showToast(message, type = 'info', duration = 5000) {
        try {
            if (!this.toastContainer) {
                console.error('Toast container not initialized');
                return null;
            }

            const toast = document.createElement('div');
            toast.className = `toast toast-${type}`;

            // Icon based on type
            const icons = {
                success: '✓',
                error: '✗',
                warning: '⚠',
                info: 'ℹ'
            };

            toast.innerHTML = `
                <span class="toast-icon">${icons[type]}</span>
                <span class="toast-message">${message}</span>
                <button class="toast-close" onclick="this.parentElement.remove()">×</button>
            `;

            this.toastContainer.appendChild(toast);

            // Trigger animation
            setTimeout(() => toast.classList.add('show'), 10);

            // Auto dismiss
            if (duration > 0) {
                setTimeout(() => {
                    toast.classList.remove('show');
                    setTimeout(() => toast.remove(), 300);
                }, duration);
            }

            return toast;
        } catch (error) {
            console.error('Failed to show toast:', error);
            return null;
        }
    }

    /**
     * Success message
     */
    success(message, duration = 5000) {
        return this.showToast(message, 'success', duration);
    }

    /**
     * Error message
     */
    error(message, duration = 7000) {
        return this.showToast(message, 'error', duration);
    }

    /**
     * Warning message
     */
    warning(message, duration = 6000) {
        return this.showToast(message, 'warning', duration);
    }

    /**
     * Info message
     */
    info(message, duration = 5000) {
        return this.showToast(message, 'info', duration);
    }

    /**
     * Handle errors with user-friendly messages
     */
    handleError(error, context = '') {
        // Prevent infinite loop
        if (this.isHandlingError) {
            console.error('Error handler recursion prevented:', error);
            return 'Error handling in progress';
        }

        this.isHandlingError = true;

        try {
            console.error(`[${context}]`, error);

            let message = 'An unexpected error occurred';

            // Map technical errors to user-friendly messages
            if (error && error.message) {
                const errorMap = {
                    'QuotaExceededError': 'Storage limit exceeded. Please clear some data.',
                    'NetworkError': 'Network connection issue. Please check your internet.',
                    'localStorage': 'Unable to save data. Please check browser settings.',
                    'undefined': 'Invalid data provided.',
                    'null': 'Required data is missing.',
                    'duplicate': 'This entry already exists.',
                    'not found': 'Record not found.',
                    'invalid': 'Invalid data format.'
                };

                for (const [key, value] of Object.entries(errorMap)) {
                    if (error.message.toLowerCase().includes(key.toLowerCase())) {
                        message = value;
                        break;
                    }
                }
            }

            this.error(message);
            return message;
        } catch (handlingError) {
            console.error('Error in error handler:', handlingError);
            return 'Critical error occurred';
        } finally {
            this.isHandlingError = false;
        }
    }

    /**
     * Validate operation result
     */
    handleOperationResult(result, successMessage, errorMessage) {
        if (result && result.success) {
            this.success(successMessage);
            return true;
        } else {
            const msg = result?.error || errorMessage;
            this.error(msg);
            return false;
        }
    }

    /**
     * Clear all toasts
     */
    clearAll() {
        if (!this.toastContainer) return;

        const toasts = this.toastContainer.querySelectorAll('.toast');
        toasts.forEach(toast => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        });
    }

    /**
     * Confirmation dialog with promise
     */
    async confirm(message, title = 'Confirm Action') {
        return new Promise((resolve) => {
            const modal = document.createElement('div');
            modal.className = 'modal';
            modal.innerHTML = `
                <div class="modal-content confirm-dialog">
                    <h3>${title}</h3>
                    <p>${message}</p>
                    <div class="modal-actions">
                        <button class="btn btn-secondary" id="confirmCancel">Cancel</button>
                        <button class="btn btn-primary" id="confirmOk">OK</button>
                    </div>
                </div>
            `;

            document.body.appendChild(modal);

            const cleanup = () => {
                modal.classList.add('hiding');
                setTimeout(() => modal.remove(), 300);
            };

            document.getElementById('confirmOk').onclick = () => {
                cleanup();
                resolve(true);
            };

            document.getElementById('confirmCancel').onclick = () => {
                cleanup();
                resolve(false);
            };

            modal.onclick = (e) => {
                if (e.target === modal) {
                    cleanup();
                    resolve(false);
                }
            };
        });
    }

    /**
     * Show loading overlay
     */
    showLoading(message = 'Loading...') {
        let overlay = document.getElementById('loading-overlay');
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.id = 'loading-overlay';
            overlay.className = 'loading-overlay';
            document.body.appendChild(overlay);
        }

        overlay.innerHTML = `
            <div class="loading-content">
                <div class="loading-spinner"></div>
                <p>${message}</p>
            </div>
        `;
        overlay.style.display = 'flex';
        return overlay;
    }

    /**
     * Hide loading overlay
     */
    hideLoading() {
        const overlay = document.getElementById('loading-overlay');
        if (overlay) {
            overlay.style.display = 'none';
        }
    }
}

// Create global instance
const errorHandler = new ErrorHandler();

// Export for use in other modules
if (typeof window !== 'undefined') {
    window.ErrorHandler = ErrorHandler;
    window.errorHandler = errorHandler;
}

// Catch all unhandled errors - but with safety
window.addEventListener('error', (event) => {
    // Prevent handling errors from error handler itself
    if (event.filename && event.filename.includes('error-handler.js')) {
        console.error('Error in error handler, skipping to prevent loop');
        return;
    }

    if (errorHandler && !errorHandler.isHandlingError) {
        errorHandler.handleError(event.error, 'Global Error');
    }
});

window.addEventListener('unhandledrejection', (event) => {
    if (errorHandler && !errorHandler.isHandlingError) {
        errorHandler.handleError(event.reason, 'Unhandled Promise');
    }
});
