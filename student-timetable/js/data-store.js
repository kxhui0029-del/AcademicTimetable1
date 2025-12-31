/**
 * Data Store - Central Data Management using localStorage
 * Handles all CRUD operations for the timetable system
 */

const DataStore = {
    // Storage keys
    KEYS: {
        USERS: 'timetable_users',
        LECTURERS: 'timetable_lecturers',
        STUDENTS: 'timetable_students',
        SUBJECTS: 'timetable_subjects',
        TIMESLOTS: 'timetable_timeslots',
        ROOMS: 'timetable_rooms',
        TIMETABLES: 'timetable_timetables',
        CURRENT_USER: 'timetable_current_user'
    },

    // Initialize data with sample data
    init() {
        // Only initialize if no data exists
        // Check multiple keys to ensure clean initialization
        const hasUsers = this.get(this.KEYS.USERS);
        const hasLecturers = this.get(this.KEYS.LECTURERS);
        const hasStudents = this.get(this.KEYS.STUDENTS);

        if (!hasUsers && !hasLecturers && !hasStudents) {
            console.log('🔄 Initializing data for first time...');
            this.initSampleData();
        } else {
            console.log('✅ Data already exists, skipping initialization');
        }
    },

    // Generic get from localStorage
    get(key) {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : null;
        } catch (e) {
            console.error('Error getting data:', e);
            return null;
        }
    },

    // Generic set to localStorage
    set(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (e) {
            console.error('Error setting data:', e);
            return false;
        }
    },

    // CRUD for Users
    getUsers() {
        return this.get(this.KEYS.USERS) || [];
    },

    addUser(user) {
        const users = this.getUsers();
        user.id = this.generateId();
        user.createdAt = new Date().toISOString();
        users.push(user);
        this.set(this.KEYS.USERS, users);
        return user;
    },

    updateUser(id, updates) {
        const users = this.getUsers();
        const index = users.findIndex(u => u.id === id);
        if (index !== -1) {
            users[index] = { ...users[index], ...updates, updatedAt: new Date().toISOString() };
            this.set(this.KEYS.USERS, users);
            return users[index];
        }
        return null;
    },

    deleteUser(id) {
        const users = this.getUsers().filter(u => u.id !== id);
        this.set(this.KEYS.USERS, users);
    },

    getUserByEmail(email) {
        return this.getUsers().find(u => u.email.toLowerCase() === email.toLowerCase());
    },

    // Current User Session
    setCurrentUser(user) {
        try {
            this.set(this.KEYS.CURRENT_USER, user);
            return { success: true };
        } catch (error) {
            console.error('Error setting current user:', error);
            return { success: false, error: error.message };
        }
    },

    getCurrentUser() {
        try {
            return this.get(this.KEYS.CURRENT_USER);
        } catch (error) {
            console.error('Error getting current user:', error);
            return null;
        }
    },

    logout() {
        try {
            localStorage.removeItem(this.KEYS.CURRENT_USER);
        } catch (error) {
            console.error('Error logging out:', error);
        }
    },

    // CRUD for Lecturers
    getLecturers() {
        return this.get(this.KEYS.LECTURERS) || [];
    },

    addLecturer(lecturer) {
        const lecturers = this.getLecturers();
        lecturer.id = this.generateId();
        lecturer.createdAt = new Date().toISOString();
        lecturers.push(lecturer);
        this.set(this.KEYS.LECTURERS, lecturers);
        return lecturer;
    },

    updateLecturer(id, updates) {
        const lecturers = this.getLecturers();
        const index = lecturers.findIndex(l => l.id === id);
        if (index !== -1) {
            lecturers[index] = { ...lecturers[index], ...updates, updatedAt: new Date().toISOString() };
            this.set(this.KEYS.LECTURERS, lecturers);
            return lecturers[index];
        }
        return null;
    },

    deleteLecturer(id) {
        const lecturers = this.getLecturers().filter(l => l.id !== id);
        this.set(this.KEYS.LECTURERS, lecturers);
    },

    getLecturerById(id) {
        return this.getLecturers().find(l => l.id === id);
    },

    // CRUD for Students
    getStudents() {
        return this.get(this.KEYS.STUDENTS) || [];
    },

    addStudent(student) {
        const students = this.getStudents();
        student.id = this.generateId();
        student.createdAt = new Date().toISOString();
        students.push(student);
        this.set(this.KEYS.STUDENTS, students);
        return student;
    },

    updateStudent(id, updates) {
        const students = this.getStudents();
        const index = students.findIndex(s => s.id === id);
        if (index !== -1) {
            students[index] = { ...students[index], ...updates, updatedAt: new Date().toISOString() };
            this.set(this.KEYS.STUDENTS, students);
            return students[index];
        }
        return null;
    },

    deleteStudent(id) {
        const students = this.getStudents().filter(s => s.id !== id);
        this.set(this.KEYS.STUDENTS, students);
    },

    getStudentById(id) {
        return this.getStudents().find(s => s.id === id);
    },

    // CRUD for Subjects
    getSubjects() {
        return this.get(this.KEYS.SUBJECTS) || [];
    },

    addSubject(subject) {
        const subjects = this.getSubjects();
        subject.id = this.generateId();
        subject.createdAt = new Date().toISOString();
        subjects.push(subject);
        this.set(this.KEYS.SUBJECTS, subjects);
        return subject;
    },

    updateSubject(id, updates) {
        const subjects = this.getSubjects();
        const index = subjects.findIndex(s => s.id === id);
        if (index !== -1) {
            subjects[index] = { ...subjects[index], ...updates, updatedAt: new Date().toISOString() };
            this.set(this.KEYS.SUBJECTS, subjects);
            return subjects[index];
        }
        return null;
    },

    deleteSubject(id) {
        const subjects = this.getSubjects().filter(s => s.id !== id);
        this.set(this.KEYS.SUBJECTS, subjects);
    },

    getSubjectById(id) {
        return this.getSubjects().find(s => s.id === id);
    },

    // CRUD for Timeslots
    getTimeslots() {
        return this.get(this.KEYS.TIMESLOTS) || [];
    },

    addTimeslot(timeslot) {
        const timeslots = this.getTimeslots();
        timeslot.id = this.generateId();
        timeslot.createdAt = new Date().toISOString();
        timeslots.push(timeslot);
        this.set(this.KEYS.TIMESLOTS, timeslots);
        return timeslot;
    },

    updateTimeslot(id, updates) {
        const timeslots = this.getTimeslots();
        const index = timeslots.findIndex(t => t.id === id);
        if (index !== -1) {
            timeslots[index] = { ...timeslots[index], ...updates, updatedAt: new Date().toISOString() };
            this.set(this.KEYS.TIMESLOTS, timeslots);
            return timeslots[index];
        }
        return null;
    },

    deleteTimeslot(id) {
        const timeslots = this.getTimeslots().filter(t => t.id !== id);
        this.set(this.KEYS.TIMESLOTS, timeslots);
    },

    // CRUD for Rooms
    getRooms() {
        return this.get(this.KEYS.ROOMS) || [];
    },

    addRoom(room) {
        const rooms = this.getRooms();
        room.id = this.generateId();
        room.createdAt = new Date().toISOString();
        rooms.push(room);
        this.set(this.KEYS.ROOMS, rooms);
        return room;
    },

    updateRoom(id, updates) {
        const rooms = this.getRooms();
        const index = rooms.findIndex(r => r.id === id);
        if (index !== -1) {
            rooms[index] = { ...rooms[index], ...updates, updatedAt: new Date().toISOString() };
            this.set(this.KEYS.ROOMS, rooms);
            return rooms[index];
        }
        return null;
    },

    deleteRoom(id) {
        const rooms = this.getRooms().filter(r => r.id !== id);
        this.set(this.KEYS.ROOMS, rooms);
    },

    getRoomById(id) {
        return this.getRooms().find(r => r.id === id);
    },

    // CRUD for Timetables
    getTimetables() {
        return this.get(this.KEYS.TIMETABLES) || [];
    },

    saveTimetable(timetable) {
        const timetables = this.getTimetables();
        timetable.id = timetable.id || this.generateId();
        timetable.createdAt = timetable.createdAt || new Date().toISOString();
        timetable.updatedAt = new Date().toISOString();

        const index = timetables.findIndex(t => t.id === timetable.id);
        if (index !== -1) {
            timetables[index] = timetable;
        } else {
            timetables.push(timetable);
        }
        this.set(this.KEYS.TIMETABLES, timetables);
        return timetable;
    },

    getTimetableById(id) {
        return this.getTimetables().find(t => t.id === id);
    },

    getActiveTimetable() {
        return this.getTimetables().find(t => t.active) || this.getTimetables()[0];
    },

    // Helper: Generate unique ID
    generateId() {
        return 'id_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    },

    // Initialize sample data with REAL UTeM FTMK data from SeedData
    initSampleData() {
        if (typeof SeedData === 'undefined') {
            console.error('SeedData not found! Make sure seed-data.js is loaded.');
            return;
        }

        // Users - Auto-generate from lecturers
        const userAccounts = SeedData.getUserAccounts();
        userAccounts.forEach(user => this.addUser(user));

        // Lecturers
        SeedData.lecturers.forEach(lec => this.addLecturer(lec));

        // Students
        const students = SeedData.generateStudents();
        students.forEach(std => this.addStudent(std));

        // Subjects
        SeedData.subjects.forEach(sub => this.addSubject(sub));

        // Timeslots
        const timeslots = SeedData.generateTimeslots();
        timeslots.forEach(ts => this.addTimeslot(ts));

        // Rooms
        SeedData.rooms.forEach(room => this.addRoom(room));

        console.log('✅ Real UTeM FTMK data initialized successfully from SeedData');
        console.log(`✅ ${userAccounts.length} user accounts created (including all ${SeedData.lecturers.length} lecturers)`);
    },

    // Clear all data
    clearAll() {
        Object.values(this.KEYS).forEach(key => {
            localStorage.removeItem(key);
        });
    }
};

// Initialize on load
if (typeof window !== 'undefined') {
    DataStore.init();
}
