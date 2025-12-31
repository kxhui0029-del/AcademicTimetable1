/**
 * Utility Functions for Timetable System
 */

const Utils = {
    // Format date to readable string
    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-MY', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    },

    // Format time to 12-hour format
    formatTime(time24) {
        const [hours, minutes] = time24.split(':');
        const hour = parseInt(hours);
        const ampm = hour >= 12 ? 'PM' : 'AM';
        const hour12 = hour % 12 || 12;
        return `${hour12}:${minutes} ${ampm}`;
    },

    // Format time range
    formatTimeRange(start, end) {
        return `${this.formatTime(start)} - ${this.formatTime(end)}`;
    },

    // Show notification
    showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type} fade-in`;
        notification.textContent = message;

        notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      padding: 1rem 1.5rem;
      background: ${type === 'success' ? '#52b788' : type === 'error' ? '#d62828' : '#0077b6'};
      color: white;
      border-radius: 0.5rem;
      box-shadow: 0 10px 25px rgba(0,0,0,0.15);
      z-index: 10000;
      font-weight: 500;
      max-width: 400px;
    `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateX(100%)';
            notification.style.transition = 'all 0.3s ease-out';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    },

    // Validate email
    validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    },

    // Validate required fields
    validateForm(formData, requiredFields) {
        const errors = {};
        requiredFields.forEach(field => {
            if (!formData[field] || formData[field].trim() === '') {
                errors[field] = `${field} is required`;
            }
        });
        return errors;
    },

    // Show form errors
    showFormErrors(errors) {
        Object.keys(errors).forEach(field => {
            const input = document.querySelector(`[name="${field}"]`);
            if (input) {
                input.classList.add('error');
                const errorDiv = document.createElement('div');
                errorDiv.className = 'form-error';
                errorDiv.textContent = errors[field];
                input.parentNode.appendChild(errorDiv);
            }
        });
    },

    // Clear form errors
    clearFormErrors(form) {
        form.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
        form.querySelectorAll('.form-error').forEach(el => el.remove());
    },

    // Confirm dialog
    confirm(message, callback) {
        if (window.confirm(message)) {
            callback();
        }
    },

    // Search/filter array of objects
    searchObjects(objects, searchTerm, searchFields) {
        if (!searchTerm) return objects;

        const term = searchTerm.toLowerCase();
        return objects.filter(obj => {
            return searchFields.some(field => {
                const value = this.getNestedProperty(obj, field);
                return value && value.toString().toLowerCase().includes(term);
            });
        });
    },

    // Get nested property from object
    getNestedProperty(obj, path) {
        return path.split('.').reduce((current, prop) => current?.[prop], obj);
    },

    // Sort array of objects
    sortObjects(objects, field, direction = 'asc') {
        return [...objects].sort((a, b) => {
            const aVal = this.getNestedProperty(a, field);
            const bVal = this.getNestedProperty(b, field);

            if (aVal < bVal) return direction === 'asc' ? -1 : 1;
            if (aVal > bVal) return direction === 'asc' ? 1 : -1;
            return 0;
        });
    },

    // Debounce function
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    // Export to CSV
    exportToCSV(data, filename) {
        if (!data || data.length === 0) {
            this.showNotification('No data to export', 'error');
            return;
        }

        const headers = Object.keys(data[0]);
        const csvContent = [
            headers.join(','),
            ...data.map(row => headers.map(header => {
                const cell = row[header] || '';
                return `"${cell.toString().replace(/"/g, '""')}"`;
            }).join(','))
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `${filename}_${new Date().toISOString().split('T')[0]}.csv`;
        link.click();

        this.showNotification('Data exported successfully', 'success');
    },

    // Print timetable
    printTimetable() {
        window.print();
    },

    // Get base path dynamically (for MAMP compatibility)
    getBasePath() {
        const pathParts = window.location.pathname.split('/');
        const projectIndex = pathParts.findIndex(p => p === 'student-timetable');
        return pathParts.slice(0, projectIndex + 1).join('/');
    },

    // Check authentication
    requireAuth() {
        const currentUser = DataStore.getCurrentUser();
        if (!currentUser) {
            window.location.href = this.getBasePath() + '/index.php';
            return null;
        }
        return currentUser;
    },

    // Check role authorization
    requireRole(allowedRoles) {
        const currentUser = this.requireAuth();
        if (!currentUser) return false;

        if (!allowedRoles.includes(currentUser.role)) {
            this.showNotification('You do not have permission to access this page', 'error');
            setTimeout(() => {
                this.redirectToDashboard(currentUser.role);
            }, 2000);
            return false;
        }
        return true;
    },

    // Redirect to admin dashboard (only admin module active)
    redirectToDashboard(role) {
        const basePath = this.getBasePath();
        // All users go to admin dashboard
        window.location.href = basePath + '/pages/admin/dashboard.html';
    },

    // Load component HTML
    async loadComponent(componentPath, targetElement) {
        try {
            const response = await fetch(componentPath);
            const html = await response.text();
            if (targetElement) {
                targetElement.innerHTML = html;
            }
            return html;
        } catch (error) {
            console.error('Error loading component:', error);
            return '';
        }
    },

    // Detect time conflicts
    hasTimeConflict(slot1, slot2) {
        if (slot1.day !== slot2.day) return false;

        const start1 = this.timeToMinutes(slot1.startTime);
        const end1 = this.timeToMinutes(slot1.endTime);
        const start2 = this.timeToMinutes(slot2.startTime);
        const end2 = this.timeToMinutes(slot2.endTime);

        return (start1 < end2 && end1 > start2);
    },

    // Convert time string to minutes
    timeToMinutes(timeStr) {
        const [hours, minutes] = timeStr.split(':').map(Number);
        return hours * 60 + minutes;
    },

    // Generate color from string (for consistent subject colors)
    stringToColor(str) {
        const colors = [
            '#2d6a4f', '#40916c', '#52b788', '#74c69d',
            '#0077b6', '#d62828', '#f77f00', '#6a4c93',
            '#bc6c25', '#219ebc'
        ];
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            hash = str.charCodeAt(i) + ((hash << 5) - hash);
        }
        return colors[Math.abs(hash) % colors.length];
    },

    // Create initials from name
    getInitials(name) {
        return name
            .split(' ')
            .map(word => word[0])
            .join('')
            .toUpperCase()
            .substring(0, 2);
    },

    // Format phone number
    formatPhone(phone) {
        const cleaned = phone.replace(/\D/g, '');
        const match = cleaned.match(/^(\d{2,3})(\d{3,4})(\d{4})$/);
        if (match) {
            return `${match[1]}-${match[2]}${match[3]}`;
        }
        return phone;
    },

    // Calculate duration between two times
    calculateDuration(startTime, endTime) {
        const start = this.timeToMinutes(startTime);
        const end = this.timeToMinutes(endTime);
        const duration = end - start;
        const hours = Math.floor(duration / 60);
        const minutes = duration % 60;
        return `${hours}h ${minutes}m`;
    },

    // Generate random ID
    generateId() {
        return DataStore.generateId();
    }
};
