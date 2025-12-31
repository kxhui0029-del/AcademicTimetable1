/**
 * Data Store - Central Data Management using localStorage
 * Handles all CRUD operations for the timetable system
 */

const DataStore = {
    // Storage keys
    KEYS: {
        USERS: 'timetable_users',
        LECTURERS: 'timetable_lecturers',
        SUBJECTS: 'timetable_subjects',
        COURSES: 'timetable_courses',
        CLASSES: 'timetable_classes',
        CLASS_SUBJECTS: 'timetable_class_subjects',
        TIMESLOTS: 'timetable_timeslots',
        ROOMS: 'timetable_rooms',
        TIMETABLES: 'timetable_timetables',
        CURRENT_USER: 'timetable_current_user'
    },

    // Initialize data with sample data
    init() {
        if (!this.get(this.KEYS.USERS)) {
            this.initSampleData();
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
        this.set(this.KEYS.CURRENT_USER, user);
    },

    getCurrentUser() {
        return this.get(this.KEYS.CURRENT_USER);
    },

    logout() {
        localStorage.removeItem(this.KEYS.CURRENT_USER);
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

    // CRUD for Courses
    getCourses() {
        return this.get(this.KEYS.COURSES) || [];
    },

    addCourse(course) {
        const courses = this.getCourses();
        course.id = course.id || this.generateId();
        course.createdAt = new Date().toISOString();
        courses.push(course);
        this.set(this.KEYS.COURSES, courses);
        return course;
    },

    updateCourse(id, updates) {
        const courses = this.getCourses();
        const index = courses.findIndex(c => c.id === id);
        if (index !== -1) {
            courses[index] = { ...courses[index], ...updates, updatedAt: new Date().toISOString() };
            this.set(this.KEYS.COURSES, courses);
            return courses[index];
        }
        return null;
    },

    deleteCourse(id) {
        const courses = this.getCourses().filter(c => c.id !== id);
        this.set(this.KEYS.COURSES, courses);
    },

    getCourseById(id) {
        return this.getCourses().find(c => c.id === id);
    },

    // CRUD for Classes
    getClasses() {
        return this.get(this.KEYS.CLASSES) || [];
    },

    addClass(classItem) {
        const classes = this.getClasses();
        classItem.id = classItem.id || this.generateId();
        classItem.createdAt = new Date().toISOString();
        classes.push(classItem);
        this.set(this.KEYS.CLASSES, classes);
        return classItem;
    },

    updateClass(id, updates) {
        const classes = this.getClasses();
        const index = classes.findIndex(c => c.id === id);
        if (index !== -1) {
            classes[index] = { ...classes[index], ...updates, updatedAt: new Date().toISOString() };
            this.set(this.KEYS.CLASSES, classes);
            return classes[index];
        }
        return null;
    },

    deleteClass(id) {
        const classes = this.getClasses().filter(c => c.id !== id);
        this.set(this.KEYS.CLASSES, classes);
    },

    getClassById(id) {
        return this.getClasses().find(c => c.id === id);
    },

    getClassesByCourseId(courseId) {
        return this.getClasses().filter(c => c.courseId === courseId);
    },

    // Get total student count
    getTotalStudentCount() {
        return this.getClasses().reduce((sum, cls) => sum + (cls.studentCount || 0), 0);
    },

    // CRUD for Class-Subject Enrollments
    getClassSubjects() {
        return this.get(this.KEYS.CLASS_SUBJECTS) || [];
    },

    addClassSubject(classSubject) {
        const items = this.getClassSubjects();
        classSubject.id = classSubject.id || this.generateId();
        classSubject.createdAt = new Date().toISOString();
        items.push(classSubject);
        this.set(this.KEYS.CLASS_SUBJECTS, items);
        return classSubject;
    },

    updateClassSubject(id, updates) {
        const items = this.getClassSubjects();
        const index = items.findIndex(cs => cs.id === id);
        if (index !== -1) {
            items[index] = { ...items[index], ...updates, updatedAt: new Date().toISOString() };
            this.set(this.KEYS.CLASS_SUBJECTS, items);
            return items[index];
        }
        return null;
    },

    deleteClassSubject(id) {
        const items = this.getClassSubjects().filter(cs => cs.id !== id);
        this.set(this.KEYS.CLASS_SUBJECTS, items);
    },

    getClassSubjectById(id) {
        return this.getClassSubjects().find(cs => cs.id === id);
    },

    getClassSubjectsByClassId(classId) {
        return this.getClassSubjects().filter(cs => cs.classId === classId);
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

        // Users
        SeedData.users.forEach(user => this.addUser(user));

        // Lecturers
        SeedData.lecturers.forEach(lec => this.addLecturer(lec));

        // Courses
        SeedData.courses.forEach(course => this.addCourse(course));

        // Classes
        SeedData.classes.forEach(cls => this.addClass(cls));

        // Subjects
        SeedData.subjects.forEach(sub => this.addSubject(sub));

        // Class-Subject Enrollments
        SeedData.classSubjects.forEach(cs => this.addClassSubject(cs));

        // Timeslots
        const timeslots = SeedData.generateTimeslots();
        timeslots.forEach(ts => this.addTimeslot(ts));

        // Rooms
        SeedData.rooms.forEach(room => this.addRoom(room));

        console.log('✅ Real UTeM FTMK data initialized successfully from SeedData');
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
