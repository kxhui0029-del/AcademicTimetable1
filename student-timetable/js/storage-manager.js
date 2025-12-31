/**
 * Storage Manager
 * Safe localStorage wrapper with error handling and fallbacks
 */

class StorageManager {
    constructor() {
        this.storage = this.initStorage();
        this.storageType = this.detectStorageType();
    }

    /**
     * Detect and initialize best available storage
     */
    initStorage() {
        // Try localStorage
        if (this.isStorageAvailable('localStorage')) {
            return localStorage;
        }

        // Fallback to sessionStorage
        if (this.isStorageAvailable('sessionStorage')) {
            console.warn('localStorage unavailable, using sessionStorage');
            if (window.errorHandler) {
                errorHandler.warning('Data will only persist for this session');
            }
            return sessionStorage;
        }

        // Fallback to memory storage
        console.error('No storage available, using memory storage');
        if (window.errorHandler) {
            errorHandler.warning('Data will not persist after page reload');
        }
        return this.createMemoryStorage();
    }

    /**
     * Check if storage is available
     */
    isStorageAvailable(type) {
        try {
            const storage = window[type];
            const test = '__storage_test__';
            storage.setItem(test, test);
            storage.removeItem(test);
            return true;
        } catch (e) {
            return false;
        }
    }

    /**
     * Detect storage type
     */
    detectStorageType() {
        if (this.storage === localStorage) return 'localStorage';
        if (this.storage === sessionStorage) return 'sessionStorage';
        return 'memory';
    }

    /**
     * Create in-memory storage fallback
     */
    createMemoryStorage() {
        const memoryStorage = {};
        return {
            getItem: (key) => memoryStorage[key] || null,
            setItem: (key, value) => { memoryStorage[key] = value; },
            removeItem: (key) => { delete memoryStorage[key]; },
            clear: () => { Object.keys(memoryStorage).forEach(key => delete memoryStorage[key]); },
            get length() { return Object.keys(memoryStorage).length; },
            key: (index) => Object.keys(memoryStorage)[index] || null
        };
    }

    /**
     * Get item safely
     */
    getItem(key) {
        try {
            const value = this.storage.getItem(key);
            return value;
        } catch (error) {
            console.error(`Error reading ${key} from storage:`, error);
            if (window.errorHandler) {
                errorHandler.handleError(error, 'Storage Read');
            }
            return null;
        }
    }

    /**
     * Set item safely with quota handling
     */
    setItem(key, value) {
        try {
            this.storage.setItem(key, value);
            return { success: true };
        } catch (error) {
            // Handle quota exceeded
            if (error.name === 'QuotaExceededError') {
                console.warn('Storage quota exceeded, attempting cleanup...');

                // Try to compress or cleanup
                const cleaned = this.cleanupOldData();

                if (cleaned) {
                    try {
                        this.storage.setItem(key, value);
                        if (window.errorHandler) {
                            errorHandler.warning('Storage was full, old data cleaned up');
                        }
                        return { success: true };
                    } catch (retryError) {
                        return this.handleStorageFull(key, value);
                    }
                } else {
                    return this.handleStorageFull(key, value);
                }
            }

            console.error(`Error writing ${key} to storage:`, error);
            if (window.errorHandler) {
                errorHandler.handleError(error, 'Storage Write');
            }
            return { success: false, error: error.message };
        }
    }

    /**
     * Handle storage full scenario
     */
    handleStorageFull(key, value) {
        if (window.errorHandler) {
            errorHandler.error('Storage limit exceeded. Please clear some data or use a different browser.');
        }

        // Try to save to sessionStorage as last resort
        try {
            sessionStorage.setItem(key, value);
            errorHandler.warning('Saved to session storage (temporary)');
            return { success: true, warning: 'temporary' };
        } catch (sessionError) {
            return { success: false, error: 'Storage full and cleanup failed' };
        }
    }

    /**
     * Cleanup old or unnecessary data
     */
    cleanupOldData() {
        try {
            // Remove old timetables (keep only last 3)
            const timetables = this.getJSON('timetables') || [];
            if (timetables.length > 3) {
                timetables.splice(0, timetables.length - 3);
                this.setJSON('timetables', timetables);
                return true;
            }

            // Remove any temporary data
            const keysToRemove = [];
            for (let i = 0; i < this.storage.length; i++) {
                const key = this.storage.key(i);
                if (key && key.startsWith('temp_')) {
                    keysToRemove.push(key);
                }
            }

            keysToRemove.forEach(key => this.removeItem(key));
            return keysToRemove.length > 0;
        } catch (error) {
            console.error('Cleanup failed:', error);
            return false;
        }
    }

    /**
     * Remove item safely
     */
    removeItem(key) {
        try {
            this.storage.removeItem(key);
            return { success: true };
        } catch (error) {
            console.error(`Error removing ${key} from storage:`, error);
            if (window.errorHandler) {
                errorHandler.handleError(error, 'Storage Remove');
            }
            return { success: false, error: error.message };
        }
    }

    /**
     * Clear storage safely
     */
    clear() {
        try {
            this.storage.clear();
            return { success: true };
        } catch (error) {
            console.error('Error clearing storage:', error);
            if (window.errorHandler) {
                errorHandler.handleError(error, 'Storage Clear');
            }
            return { success: false, error: error.message };
        }
    }

    /**
     * Get JSON safely
     */
    getJSON(key) {
        try {
            const value = this.getItem(key);
            if (!value) return null;
            return JSON.parse(value);
        } catch (error) {
            console.error(`Error parsing JSON for ${key}:`, error);
            // Return null for corrupted data
            return null;
        }
    }

    /**
     * Set JSON safely
     */
    setJSON(key, value) {
        try {
            const jsonString = JSON.stringify(value);
            return this.setItem(key, jsonString);
        } catch (error) {
            console.error(`Error stringifying JSON for ${key}:`, error);
            if (window.errorHandler) {
                errorHandler.error('Failed to save data: data format error');
            }
            return { success: false, error: error.message };
        }
    }

    /**
     * Get storage info
     */
    getStorageInfo() {
        try {
            let used = 0;
            for (let i = 0; i < this.storage.length; i++) {
                const key = this.storage.key(i);
                if (key) {
                    const value = this.storage.getItem(key);
                    used += key.length + (value ? value.length : 0);
                }
            }

            // Estimate quota (usually 5-10 MB)
            const quota = 5 * 1024 * 1024; // 5 MB estimate

            return {
                type: this.storageType,
                used: used,
                usedMB: (used / (1024 * 1024)).toFixed(2),
                quota: quota,
                quotaMB: (quota / (1024 * 1024)).toFixed(2),
                percentUsed: ((used / quota) * 100).toFixed(1)
            };
        } catch (error) {
            return {
                type: this.storageType,
                error: 'Unable to calculate storage info'
            };
        }
    }

    /**
     * Check if storage is healthy
     */
    healthCheck() {
        const test = '__health_check__';
        const setResult = this.setItem(test, 'test');
        const getResult = this.getItem(test);
        this.removeItem(test);

        return setResult.success && getResult === 'test';
    }
}

// Create global instance
const storageManager = new StorageManager();

// Export for use in other modules
if (typeof window !== 'undefined') {
    window.StorageManager = StorageManager;
    window.storageManager = storageManager;
}

// Log storage info on load
console.log('Storage Info:', storageManager.getStorageInfo());
