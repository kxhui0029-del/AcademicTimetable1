/* ===============================
   API Client
   Frontend helper for PHP API calls
================================ */

const API = {
    // Base URL for API endpoints
    baseUrl: '/student-timetable/api',

    // Generic fetch wrapper
    async request(endpoint, options = {}) {
        const url = `${this.baseUrl}/${endpoint}`;

        const config = {
            headers: {
                'Content-Type': 'application/json',
            },
            ...options
        };

        try {
            const response = await fetch(url, config);
            const data = await response.json();

            if (!data.success) {
                throw new Error(data.error || 'API Error');
            }

            return data.data;
        } catch (error) {
            console.error(`API Error (${endpoint}):`, error);
            throw error;
        }
    },

    // ========== COURSES ==========
    courses: {
        async getAll() {
            return API.request('courses.php');
        },
        async getById(id) {
            return API.request(`courses.php?id=${id}`);
        },
        async create(data) {
            return API.request('courses.php', {
                method: 'POST',
                body: JSON.stringify(data)
            });
        },
        async update(id, data) {
            return API.request('courses.php', {
                method: 'PUT',
                body: JSON.stringify({ id, ...data })
            });
        },
        async delete(id) {
            return API.request(`courses.php?id=${id}`, { method: 'DELETE' });
        }
    },

    // ========== CLASSES ==========
    classes: {
        async getAll() {
            return API.request('classes.php');
        },
        async getById(id) {
            return API.request(`classes.php?id=${id}`);
        },
        async getByCourse(courseId, year = null) {
            let url = `classes.php?courseId=${courseId}`;
            if (year) url += `&year=${year}`;
            return API.request(url);
        },
        async create(data) {
            return API.request('classes.php', {
                method: 'POST',
                body: JSON.stringify(data)
            });
        },
        async update(id, data) {
            return API.request('classes.php', {
                method: 'PUT',
                body: JSON.stringify({ id, ...data })
            });
        },
        async delete(id) {
            return API.request(`classes.php?id=${id}`, { method: 'DELETE' });
        }
    },

    // ========== SUBJECTS ==========
    subjects: {
        async getAll() {
            return API.request('subjects.php');
        },
        async getById(id) {
            return API.request(`subjects.php?id=${id}`);
        },
        async getByCode(code) {
            return API.request(`subjects.php?code=${encodeURIComponent(code)}`);
        },
        async create(data) {
            return API.request('subjects.php', {
                method: 'POST',
                body: JSON.stringify(data)
            });
        },
        async update(id, data) {
            return API.request('subjects.php', {
                method: 'PUT',
                body: JSON.stringify({ id, ...data })
            });
        },
        async delete(id) {
            return API.request(`subjects.php?id=${id}`, { method: 'DELETE' });
        }
    },

    // ========== CLASS SUBJECTS ==========
    classSubjects: {
        async getAll() {
            return API.request('class-subjects.php');
        },
        async getById(id) {
            return API.request(`class-subjects.php?id=${id}`);
        },
        async getByClass(classId) {
            return API.request(`class-subjects.php?classId=${classId}`);
        },
        async create(data) {
            return API.request('class-subjects.php', {
                method: 'POST',
                body: JSON.stringify(data)
            });
        },
        async update(id, data) {
            return API.request('class-subjects.php', {
                method: 'PUT',
                body: JSON.stringify({ id, ...data })
            });
        },
        async delete(id) {
            return API.request(`class-subjects.php?id=${id}`, { method: 'DELETE' });
        }
    },

    // ========== LECTURERS ==========
    lecturers: {
        async getAll() {
            return API.request('lecturers.php');
        },
        async getById(id) {
            return API.request(`lecturers.php?id=${id}`);
        },
        async getByStaffId(staffId) {
            return API.request(`lecturers.php?staffId=${staffId}`);
        }
    },

    // ========== ROOMS ==========
    rooms: {
        async getAll() {
            return API.request('rooms.php');
        },
        async getById(id) {
            return API.request(`rooms.php?id=${id}`);
        },
        async create(data) {
            return API.request('rooms.php', {
                method: 'POST',
                body: JSON.stringify(data)
            });
        },
        async update(id, data) {
            return API.request('rooms.php', {
                method: 'PUT',
                body: JSON.stringify({ id, ...data })
            });
        },
        async delete(id) {
            return API.request(`rooms.php?id=${id}`, { method: 'DELETE' });
        }
    },

    // ========== TIMESLOTS ==========
    timeslots: {
        async getAll() {
            return API.request('timeslots.php');
        },
        async getById(id) {
            return API.request(`timeslots.php?id=${id}`);
        },
        async create(data) {
            return API.request('timeslots.php', {
                method: 'POST',
                body: JSON.stringify(data)
            });
        },
        async update(id, data) {
            return API.request('timeslots.php', {
                method: 'PUT',
                body: JSON.stringify({ id, ...data })
            });
        },
        async delete(id) {
            return API.request(`timeslots.php?id=${id}`, { method: 'DELETE' });
        }
    }
};

// Export for modules or make global
if (typeof module !== 'undefined' && module.exports) {
    module.exports = API;
} else {
    window.API = API;
}
