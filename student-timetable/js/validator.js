/**
 * Form Validation Utilities
 * Comprehensive validation for UTeM FTMK data
 */

class Validator {
    /**
     * Validate email format (RFC 5322 compliant)
     */
    static validateEmail(email) {
        if (!email || typeof email !== 'string') {
            return { valid: false, error: 'Email is required' };
        }

        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!emailRegex.test(email)) {
            return { valid: false, error: 'Invalid email format' };
        }

        return { valid: true };
    }

    /**
     * Validate Malaysian phone number
     */
    static validatePhone(phone) {
        if (!phone) {
            return { valid: true }; // Phone is optional
        }

        // Remove spaces and dashes
        const cleaned = phone.replace(/[\s-]/g, '');

        // Malaysian phone: 01X-XXXXXXX or 0X-XXXXXXX
        const phoneRegex = /^(01[0-9]|0[2-9])[0-9]{7,8}$/;
        if (!phoneRegex.test(cleaned)) {
            return { valid: false, error: 'Invalid phone number format (e.g., 012-3456789)' };
        }

        return { valid: true };
    }

    /**
     * Validate UTeM matric number (B######)
     */
    static validateMatricNo(matricNo) {
        if (!matricNo || typeof matricNo !== 'string') {
            return { valid: false, error: 'Matric number is required' };
        }

        const matricRegex = /^B\d{9}$/;
        if (!matricRegex.test(matricNo)) {
            return { valid: false, error: 'Invalid matric number format (e.g., B022110001)' };
        }

        return { valid: true };
    }

    /**
     * Validate staff ID (L###)
     */
    static validateStaffId(staffId) {
        if (!staffId || typeof staffId !== 'string') {
            return { valid: false, error: 'Staff ID is required' };
        }

        const staffRegex = /^L\d{3}$/;
        if (!staffRegex.test(staffId)) {
            return { valid: false, error: 'Invalid staff ID format (e.g., L001)' };
        }

        return { valid: true };
    }

    /**
     * Validate credit hours (1-4)
     */
    static validateCredits(credits) {
        const num = parseInt(credits);
        if (isNaN(num) || num < 1 || num > 4) {
            return { valid: false, error: 'Credit hours must be between 1 and 4' };
        }

        return { valid: true };
    }

    /**
     * Validate room capacity (1-200)
     */
    static validateCapacity(capacity) {
        const num = parseInt(capacity);
        if (isNaN(num) || num < 1 || num > 200) {
            return { valid: false, error: 'Room capacity must be between 1 and 200' };
        }

        return { valid: true };
    }

    /**
     * Validate required field
     */
    static validateRequired(value, fieldName) {
        if (!value || (typeof value === 'string' && value.trim() === '')) {
            return { valid: false, error: `${fieldName} is required` };
        }

        return { valid: true };
    }

    /**
     * Validate year (1-4)
     */
    static validateYear(year) {
        const num = parseInt(year);
        if (isNaN(num) || num < 1 || num > 4) {
            return { valid: false, error: 'Year must be between 1 and 4' };
        }

        return { valid: true };
    }

    /**
     * Validate time format (HH:MM)
     */
    static validateTime(time) {
        if (!time) {
            return { valid: false, error: 'Time is required' };
        }

        const timeRegex = /^([0-1][0-9]|2[0-3]):[0-5][0-9]$/;
        if (!timeRegex.test(time)) {
            return { valid: false, error: 'Invalid time format (e.g., 08:00)' };
        }

        return { valid: true };
    }

    /**
     * Validate time range (start before end)
     */
    static validateTimeRange(startTime, endTime) {
        const startResult = this.validateTime(startTime);
        if (!startResult.valid) return startResult;

        const endResult = this.validateTime(endTime);
        if (!endResult.valid) return endResult;

        const start = new Date(`2000-01-01T${startTime}`);
        const end = new Date(`2000-01-01T${endTime}`);

        if (start >= end) {
            return { valid: false, error: 'Start time must be before end time' };
        }

        return { valid: true };
    }

    /**
     * Validate form data
     */
    static validateForm(formData, rules) {
        const errors = {};

        for (const [field, rule] of Object.entries(rules)) {
            const value = formData[field];
            let result;

            switch (rule.type) {
                case 'email':
                    result = this.validateEmail(value);
                    break;
                case 'phone':
                    result = this.validatePhone(value);
                    break;
                case 'matricNo':
                    result = this.validateMatricNo(value);
                    break;
                case 'staffId':
                    result = this.validateStaffId(value);
                    break;
                case 'credits':
                    result = this.validateCredits(value);
                    break;
                case 'capacity':
                    result = this.validateCapacity(value);
                    break;
                case 'year':
                    result = this.validateYear(value);
                    break;
                case 'time':
                    result = this.validateTime(value);
                    break;
                case 'required':
                    result = this.validateRequired(value, rule.label || field);
                    break;
                default:
                    result = { valid: true };
            }

            if (!result.valid) {
                errors[field] = result.error;
            }
        }

        return {
            valid: Object.keys(errors).length === 0,
            errors
        };
    }

    /**
     * Add real-time validation to input field
     */
    static addRealTimeValidation(input, validationType, errorElement) {
        input.addEventListener('blur', () => {
            let result;

            switch (validationType) {
                case 'email':
                    result = this.validateEmail(input.value);
                    break;
                case 'phone':
                    result = this.validatePhone(input.value);
                    break;
                case 'matricNo':
                    result = this.validateMatricNo(input.value);
                    break;
                case 'staffId':
                    result = this.validateStaffId(input.value);
                    break;
                case 'credits':
                    result = this.validateCredits(input.value);
                    break;
                case 'capacity':
                    result = this.validateCapacity(input.value);
                    break;
                case 'year':
                    result = this.validateYear(input.value);
                    break;
                case 'time':
                    result = this.validateTime(input.value);
                    break;
            }

            if (result && !result.valid) {
                input.classList.add('input-error');
                if (errorElement) {
                    errorElement.textContent = result.error;
                    errorElement.style.display = 'block';
                }
            } else {
                input.classList.remove('input-error');
                if (errorElement) {
                    errorElement.style.display = 'none';
                }
            }
        });

        // Clear error on input
        input.addEventListener('input', () => {
            input.classList.remove('input-error');
            if (errorElement) {
                errorElement.style.display = 'none';
            }
        });
    }

    /**
     * Show validation errors in form
     */
    static showFormErrors(errors) {
        for (const [field, error] of Object.entries(errors)) {
            const input = document.getElementById(field) || document.querySelector(`[name="${field}"]`);
            if (input) {
                input.classList.add('input-error');

                // Create or update error message
                let errorDiv = input.parentElement.querySelector('.error-message');
                if (!errorDiv) {
                    errorDiv = document.createElement('div');
                    errorDiv.className = 'error-message';
                    input.parentElement.appendChild(errorDiv);
                }
                errorDiv.textContent = error;
                errorDiv.style.display = 'block';
            }
        }
    }

    /**
     * Clear form errors
     */
    static clearFormErrors() {
        document.querySelectorAll('.input-error').forEach(input => {
            input.classList.remove('input-error');
        });
        document.querySelectorAll('.error-message').forEach(msg => {
            msg.style.display = 'none';
        });
    }
}

// Export for use in other modules
if (typeof window !== 'undefined') {
    window.Validator = Validator;
}
