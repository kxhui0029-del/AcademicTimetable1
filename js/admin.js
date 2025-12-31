/**
 * Admin Module - Dashboard and Management Functions
 */

const Admin = {
    // Initialize admin module
    init() {
        // Check admin role
        if (!Utils.requireRole(['admin'])) return;

        // Initialize based on current page
        const page = this.getCurrentPage();

        switch (page) {
            case 'dashboard':
                this.initDashboard();
                break;
            case 'courses':
                this.initCourses();
                break;
            case 'classes':
                this.initClasses();
                break;
            case 'class-subjects':
                this.initClassSubjects();
                break;
            case 'subjects':
                this.initSubjects();
                break;
            case 'timeslots':
                this.initTimeslots();
                break;
            case 'rooms':
                this.initRooms();
                break;
        }
    },

    // Get current page from URL
    getCurrentPage() {
        const path = window.location.pathname;
        if (path.includes('dashboard.html')) return 'dashboard';
        if (path.includes('courses.html')) return 'courses';
        if (path.includes('class-subjects.html')) return 'class-subjects';
        if (path.includes('classes.html')) return 'classes';
        if (path.includes('subjects.html')) return 'subjects';
        if (path.includes('timeslots.html')) return 'timeslots';
        if (path.includes('rooms.html')) return 'rooms';
        return '';
    },

    // Initialize Dashboard
    initDashboard() {
        this.renderDashboardStats();
        this.renderRecentActivity();
    },

    // Render Dashboard Statistics
    renderDashboardStats() {
        const lecturers = DataStore.getLecturers();
        const courses = DataStore.getCourses();
        const classes = DataStore.getClasses();
        const subjects = DataStore.getSubjects();
        const rooms = DataStore.getRooms();
        const timeslots = DataStore.getTimeslots();
        const totalStudents = DataStore.getTotalStudentCount();

        const stats = [
            { icon: '👨‍🏫', value: lecturers.length, label: 'Total Lecturers' },
            { icon: '📖', value: courses.length, label: 'Total Courses' },
            { icon: '🏫', value: classes.length, label: 'Total Classes' },
            { icon: '👨‍🎓', value: totalStudents, label: 'Total Students' },
            { icon: '📚', value: subjects.length, label: 'Total Subjects' },
            { icon: '🏫', value: rooms.length, label: 'Total Rooms' }
        ];

        Dashboard.renderStatsCards(stats, 'statsContainer');
    },

    // Render Recent Activity
    renderRecentActivity() {
        const container = document.getElementById('recentActivity');
        if (!container) return;

        container.innerHTML = `
      <div style="color: var(--medium-gray); text-align: center; padding: 2rem;">
        <p>Activity tracking coming soon...</p>
      </div>
    `;
    },

    // ========== COURSES MANAGEMENT ==========
    initCourses() {
        this.renderCoursesTable();
        this.setupCourseHandlers();
    },

    renderCoursesTable(searchTerm = '') {
        const courses = DataStore.getCourses();
        const filtered = Utils.searchObjects(courses, searchTerm, ['code', 'name', 'faculty']);

        const tableBody = document.getElementById('coursesTableBody');
        if (!tableBody) return;

        if (filtered.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="6" class="empty-state">No courses found</td></tr>`;
            return;
        }

        tableBody.innerHTML = filtered.map(course => {
            const classes = DataStore.getClassesByCourseId(course.id);
            const totalStudents = classes.reduce((sum, c) => sum + (c.studentCount || 0), 0);
            return `
        <tr>
          <td><strong>${course.code}</strong></td>
          <td>${course.name}</td>
          <td>${course.faculty || 'FTMK'}</td>
          <td style="text-align: center;">${classes.length}</td>
          <td style="text-align: center; font-weight: 600; color: var(--primary-green);">${totalStudents}</td>
          <td>
            <div class="table-actions">
              <a href="classes.html?courseId=${course.id}" class="btn btn-primary" style="padding: 0.25rem 0.5rem; font-size: 0.875rem;">📋 View Classes</a>
              <button class="btn-icon-small btn-edit" onclick="Admin.editCourse('${course.id}')">✏️</button>
              <button class="btn-icon-small btn-delete" onclick="Admin.deleteCourse('${course.id}')">🗑️</button>
            </div>
          </td>
        </tr>
      `;
        }).join('');
    },

    setupCourseHandlers() {
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.addEventListener('input', Utils.debounce((e) => {
                this.renderCoursesTable(e.target.value);
            }, 300));
        }

        const addBtn = document.getElementById('addCourseBtn');
        if (addBtn) {
            addBtn.addEventListener('click', () => this.showCourseModal());
        }

        const form = document.getElementById('courseForm');
        if (form) {
            form.addEventListener('submit', (e) => this.saveCourse(e));
        }

        Dashboard.setupModal('courseModal');
    },

    showCourseModal(courseId = null) {
        const form = document.getElementById('courseForm');
        const title = document.getElementById('modalTitle');

        if (courseId) {
            const course = DataStore.getCourseById(courseId);
            if (course) {
                form.courseId.value = course.id;
                form.code.value = course.code || '';
                form.name.value = course.name;
                form.faculty.value = course.faculty || 'FTMK';
                title.textContent = 'Edit Course';
            }
        } else {
            form.reset();
            form.courseId.value = '';
            form.faculty.value = 'FTMK';
            title.textContent = 'Add New Course';
        }

        Dashboard.openModal('courseModal');
    },

    saveCourse(e) {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);

        const courseData = {
            code: formData.get('code'),
            name: formData.get('name'),
            faculty: formData.get('faculty') || 'FTMK'
        };

        const courseId = formData.get('courseId');

        if (courseId) {
            DataStore.updateCourse(courseId, courseData);
            Utils.showNotification('Course updated successfully', 'success');
        } else {
            DataStore.addCourse(courseData);
            Utils.showNotification('Course added successfully', 'success');
        }

        Dashboard.closeModal('courseModal');
        this.renderCoursesTable();
    },

    editCourse(id) {
        this.showCourseModal(id);
    },

    deleteCourse(id) {
        Utils.confirm('Are you sure you want to delete this course? All classes will also be deleted.', () => {
            // Delete all classes in this course
            const classes = DataStore.getClassesByCourseId(id);
            classes.forEach(c => DataStore.deleteClass(c.id));
            DataStore.deleteCourse(id);
            Utils.showNotification('Course deleted successfully', 'success');
            this.renderCoursesTable();
        });
    },

    // ========== CLASSES MANAGEMENT ==========
    initClasses() {
        const urlParams = new URLSearchParams(window.location.search);
        this.currentCourseId = urlParams.get('courseId');

        if (!this.currentCourseId) {
            window.location.href = 'courses.html';
            return;
        }

        const course = DataStore.getCourseById(this.currentCourseId);
        if (course) {
            document.getElementById('courseName').textContent = `${course.code} - ${course.name}`;
        }

        this.renderClassesTable();
        this.setupClassHandlers();
    },

    renderClassesTable(searchTerm = '') {
        const allClasses = DataStore.getClassesByCourseId(this.currentCourseId);
        const filtered = Utils.searchObjects(allClasses, searchTerm, ['name']);

        // Sort by Year first, then by Group name
        filtered.sort((a, b) => {
            if (a.year !== b.year) return a.year - b.year;
            return a.name.localeCompare(b.name);
        });

        const tableBody = document.getElementById('classesTableBody');
        if (!tableBody) return;

        // Update summary
        document.getElementById('totalClasses').textContent = allClasses.length;
        document.getElementById('totalStudents').textContent = allClasses.reduce((sum, c) => sum + (c.studentCount || 0), 0);

        if (filtered.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="4" class="empty-state">No classes found. Add a new class to get started.</td></tr>`;
            return;
        }

        // Group by year
        const byYear = {};
        filtered.forEach(cls => {
            if (!byYear[cls.year]) byYear[cls.year] = [];
            byYear[cls.year].push(cls);
        });

        let html = '';
        Object.keys(byYear).sort((a, b) => a - b).forEach(year => {
            html += `<tr style="background: var(--light-gray);"><td colspan="4" style="font-weight: 700; padding: 0.75rem;">📅 Year ${year}</td></tr>`;
            byYear[year].forEach(cls => {
                const subjectCount = DataStore.getClassSubjectsByClassId(cls.id).length;
                html += `
        <tr>
          <td style="padding-left: 2rem;"><strong>${cls.name}</strong></td>
          <td>Year ${cls.year}</td>
          <td style="text-align: center;">
            <span style="background: var(--primary-green); color: white; padding: 0.5rem 1rem; border-radius: 2rem; font-weight: 600; font-size: 1.1rem;">
              ${cls.studentCount || 0}
            </span>
          </td>
          <td>
            <div class="table-actions">
              <a href="class-subjects.html?classId=${cls.id}&courseId=${this.currentCourseId}" class="btn btn-primary" style="padding: 0.25rem 0.5rem; font-size: 0.875rem;">📚 Subjects (${subjectCount})</a>
              <button class="btn-icon-small btn-edit" onclick="Admin.editClass('${cls.id}')">✏️</button>
              <button class="btn-icon-small btn-delete" onclick="Admin.deleteClass('${cls.id}')">🗑️</button>
            </div>
          </td>
        </tr>
      `;
            });
        });

        tableBody.innerHTML = html;
    },

    setupClassHandlers() {
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.addEventListener('input', Utils.debounce((e) => {
                this.renderClassesTable(e.target.value);
            }, 300));
        }

        const addBtn = document.getElementById('addClassBtn');
        if (addBtn) {
            addBtn.addEventListener('click', () => this.showClassModal());
        }

        const form = document.getElementById('classForm');
        if (form) {
            form.addEventListener('submit', (e) => this.saveClass(e));
        }

        Dashboard.setupModal('classModal');
    },

    showClassModal(classId = null) {
        const form = document.getElementById('classForm');
        const title = document.getElementById('modalTitle');

        form.courseId.value = this.currentCourseId;

        if (classId) {
            const cls = DataStore.getClassById(classId);
            if (cls) {
                form.classId.value = cls.id;
                form.name.value = cls.name || '';
                form.year.value = cls.year || 1;
                form.studentCount.value = cls.studentCount || 0;
                title.textContent = 'Edit Class';
            }
        } else {
            form.reset();
            form.classId.value = '';
            form.courseId.value = this.currentCourseId;
            title.textContent = 'Add New Class';
        }

        Dashboard.openModal('classModal');
    },

    saveClass(e) {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);

        const classData = {
            name: formData.get('name'),
            courseId: formData.get('courseId'),
            year: parseInt(formData.get('year')),
            studentCount: parseInt(formData.get('studentCount')) || 0
        };

        const classId = formData.get('classId');

        if (classId) {
            DataStore.updateClass(classId, classData);
            Utils.showNotification('Class updated successfully', 'success');
        } else {
            DataStore.addClass(classData);
            Utils.showNotification('Class added successfully', 'success');
        }

        Dashboard.closeModal('classModal');
        this.renderClassesTable();
    },

    editClass(id) {
        this.showClassModal(id);
    },

    deleteClass(id) {
        Utils.confirm('Are you sure you want to delete this class?', () => {
            // Delete all class-subject enrollments for this class
            const classSubjects = DataStore.getClassSubjectsByClassId(id);
            classSubjects.forEach(cs => DataStore.deleteClassSubject(cs.id));
            DataStore.deleteClass(id);
            Utils.showNotification('Class deleted successfully', 'success');
            this.renderClassesTable();
        });
    },

    // ========== CLASS-SUBJECTS MANAGEMENT ==========
    initClassSubjects() {
        const urlParams = new URLSearchParams(window.location.search);
        this.currentClassId = urlParams.get('classId');
        this.currentCourseId = urlParams.get('courseId');

        if (!this.currentClassId) {
            window.location.href = 'courses.html';
            return;
        }

        const cls = DataStore.getClassById(this.currentClassId);
        const course = DataStore.getCourseById(this.currentCourseId);
        if (cls && course) {
            document.getElementById('className').textContent = `${course.code} - ${cls.name}`;
            document.getElementById('classTotal').textContent = cls.studentCount || 0;
            // Update back button with courseId
            document.getElementById('backBtn').href = `classes.html?courseId=${this.currentCourseId}`;
        }

        this.renderClassSubjectsTable();
        this.setupClassSubjectHandlers();
    },

    renderClassSubjectsTable(searchTerm = '') {
        const allClassSubjects = DataStore.getClassSubjectsByClassId(this.currentClassId);
        const subjects = DataStore.getSubjects();

        // Create lookup for subject names
        const subjectLookup = {};
        subjects.forEach(s => { subjectLookup[s.code] = s; });

        // Filter by search
        const filtered = allClassSubjects.filter(cs => {
            const subject = subjectLookup[cs.subjectCode];
            if (!subject) return cs.subjectCode.toLowerCase().includes(searchTerm.toLowerCase());
            return subject.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                subject.name.toLowerCase().includes(searchTerm.toLowerCase());
        });

        const tableBody = document.getElementById('classSubjectsTableBody');
        if (!tableBody) return;

        // Update summary
        document.getElementById('totalSubjects').textContent = allClassSubjects.length;

        if (filtered.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="4" class="empty-state">No subjects assigned. Add subjects to track student enrollment.</td></tr>`;
            return;
        }

        tableBody.innerHTML = filtered.map(cs => {
            const subject = subjectLookup[cs.subjectCode];
            const lecturers = DataStore.getLecturers();
            const lecturer = cs.lecturerId ? lecturers.find(l => l.staffId === cs.lecturerId) : null;
            return `
        <tr>
          <td><strong>${cs.subjectCode}</strong></td>
          <td>${subject ? subject.name : 'Unknown Subject'}</td>
          <td>${lecturer ? lecturer.name : '<span style="color: var(--warning-color);">Not Assigned</span>'}</td>
          <td style="text-align: center;">
            <span style="background: var(--primary-blue, #457b9d); color: white; padding: 0.5rem 1rem; border-radius: 2rem; font-weight: 600; font-size: 1.1rem;">
              ${cs.studentCount || 0}
            </span>
          </td>
          <td>
            <div class="table-actions">
              <button class="btn-icon-small btn-edit" onclick="Admin.editClassSubject('${cs.id}')">✏️</button>
              <button class="btn-icon-small btn-delete" onclick="Admin.deleteClassSubject('${cs.id}')">🗑️</button>
            </div>
          </td>
        </tr>
      `;
        }).join('');
    },

    setupClassSubjectHandlers() {
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.addEventListener('input', Utils.debounce((e) => {
                this.renderClassSubjectsTable(e.target.value);
            }, 300));
        }

        const addBtn = document.getElementById('addSubjectEnrollBtn');
        if (addBtn) {
            addBtn.addEventListener('click', () => this.showClassSubjectModal());
        }

        const form = document.getElementById('classSubjectForm');
        if (form) {
            form.addEventListener('submit', (e) => this.saveClassSubject(e));
        }

        // Populate dropdowns
        this.populateSubjectDropdown();
        this.populateLecturerDropdown();

        Dashboard.setupModal('classSubjectModal');
    },

    populateLecturerDropdown() {
        const select = document.getElementById('lecturerSelect');
        if (!select) return;

        const lecturers = DataStore.getLecturers();
        select.innerHTML = '<option value="">-- Select Lecturer --</option>' +
            lecturers
                .map(l => `<option value="${l.staffId}">${l.name}</option>`)
                .join('');
    },

    populateSubjectDropdown() {
        const select = document.getElementById('subjectSelect');
        if (!select) return;

        const subjects = DataStore.getSubjects();
        const existingSubjects = DataStore.getClassSubjectsByClassId(this.currentClassId).map(cs => cs.subjectCode);

        select.innerHTML = '<option value="">-- Select Subject --</option>' +
            subjects
                .filter(s => !existingSubjects.includes(s.code))
                .map(s => `<option value="${s.code}">${s.code} - ${s.name}</option>`)
                .join('');
    },

    showClassSubjectModal(classSubjectId = null) {
        const form = document.getElementById('classSubjectForm');
        const title = document.getElementById('modalTitle');

        // Populate dropdowns
        this.populateLecturerDropdown();

        form.classId.value = this.currentClassId;

        if (classSubjectId) {
            const cs = DataStore.getClassSubjectById(classSubjectId);
            if (cs) {
                form.classSubjectId.value = cs.id;
                // Re-add the option temporarily for editing
                const select = document.getElementById('subjectSelect');
                const existingOption = select.querySelector(`option[value="${cs.subjectCode}"]`);
                if (!existingOption) {
                    const subject = DataStore.getSubjects().find(s => s.code === cs.subjectCode);
                    const newOption = document.createElement('option');
                    newOption.value = cs.subjectCode;
                    newOption.textContent = `${cs.subjectCode} - ${subject ? subject.name : 'Unknown'}`;
                    select.appendChild(newOption);
                }
                form.subjectCode.value = cs.subjectCode;
                form.lecturerId.value = cs.lecturerId || '';
                form.studentCount.value = cs.studentCount || 0;
                title.textContent = 'Edit Subject Enrollment';
            }
        } else {
            form.reset();
            form.classSubjectId.value = '';
            form.classId.value = this.currentClassId;
            this.populateSubjectDropdown();
            title.textContent = 'Add Subject to Class';
        }

        Dashboard.openModal('classSubjectModal');
    },

    saveClassSubject(e) {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);

        const classSubjectData = {
            classId: formData.get('classId'),
            subjectCode: formData.get('subjectCode'),
            lecturerId: formData.get('lecturerId'),
            studentCount: parseInt(formData.get('studentCount')) || 0
        };

        const classSubjectId = formData.get('classSubjectId');

        if (classSubjectId) {
            DataStore.updateClassSubject(classSubjectId, classSubjectData);
            Utils.showNotification('Subject enrollment updated successfully', 'success');
        } else {
            DataStore.addClassSubject(classSubjectData);
            Utils.showNotification('Subject added to class successfully', 'success');
        }

        Dashboard.closeModal('classSubjectModal');
        this.renderClassSubjectsTable();
        this.populateSubjectDropdown();
    },

    editClassSubject(id) {
        this.showClassSubjectModal(id);
    },

    deleteClassSubject(id) {
        Utils.confirm('Are you sure you want to remove this subject from the class?', () => {
            DataStore.deleteClassSubject(id);
            Utils.showNotification('Subject removed from class successfully', 'success');
            this.renderClassSubjectsTable();
            this.populateSubjectDropdown();
        });
    },

    // ========== SUBJECTS MANAGEMENT ==========
    // Initialize Subjects
    initSubjects() {
        this.renderSubjectsTable();
        this.setupSubjectHandlers();
    },

    renderSubjectsTable(searchTerm = '') {
        const subjects = DataStore.getSubjects();
        const filtered = Utils.searchObjects(subjects, searchTerm, ['code', 'name']);

        const tableBody = document.getElementById('subjectsTableBody');
        if (!tableBody) return;

        if (filtered.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="5" class="empty-state">No subjects found</td></tr>`;
            return;
        }

        tableBody.innerHTML = filtered.map(subject => {
            const lecturer = subject.lecturerId ? DataStore.getLecturerById(subject.lecturerId) : null;
            return `
        <tr>
          <td>${subject.code}</td>
          <td>${subject.name}</td>
          <td>${subject.credits || 'N/A'}</td>
          <td>${lecturer ? lecturer.name : 'Not Assigned'}</td>
          <td>
            <div class="table-actions">
              <button class="btn-icon-small btn-edit" onclick="Admin.editSubject('${subject.id}')">✏️</button>
              <button class="btn-icon-small btn-delete" onclick="Admin.deleteSubject('${subject.id}')">🗑️</button>
            </div>
          </td>
        </tr>
      `;
        }).join('');
    },

    setupSubjectHandlers() {
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.addEventListener('input', Utils.debounce((e) => {
                this.renderSubjectsTable(e.target.value);
            }, 300));
        }

        const addBtn = document.getElementById('addSubjectBtn');
        if (addBtn) {
            addBtn.addEventListener('click', () => this.showSubjectModal());
        }

        const form = document.getElementById('subjectForm');
        if (form) {
            form.addEventListener('submit', (e) => this.saveSubject(e));
        }

        Dashboard.setupModal('subjectModal');
        this.populateLecturerDropdown();
    },

    populateLecturerDropdown() {
        const select = document.getElementById('lecturerId');
        if (!select) return;

        const lecturers = DataStore.getLecturers();
        select.innerHTML = '<option value="">Not Assigned</option>' +
            lecturers.map(lec => `<option value="${lec.id}">${lec.name}</option>`).join('');
    },

    showSubjectModal(subjectId = null) {
        const form = document.getElementById('subjectForm');
        const title = document.getElementById('modalTitle');

        if (subjectId) {
            const subject = DataStore.getSubjectById(subjectId);
            if (subject) {
                form.subjectId.value = subject.id;
                form.code.value = subject.code;
                form.name.value = subject.name;
                form.credits.value = subject.credits || '';
                form.lecturerId.value = subject.lecturerId || '';
                title.textContent = 'Edit Subject';
            }
        } else {
            form.reset();
            form.subjectId.value = '';
            title.textContent = 'Add New Subject';
        }

        Dashboard.openModal('subjectModal');
    },

    saveSubject(e) {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);

        const subjectData = {
            code: formData.get('code'),
            name: formData.get('name'),
            credits: parseInt(formData.get('credits')),
            lecturerId: formData.get('lecturerId') || null
        };

        const subjectId = formData.get('subjectId');

        if (subjectId) {
            DataStore.updateSubject(subjectId, subjectData);
            Utils.showNotification('Subject updated successfully', 'success');
        } else {
            DataStore.addSubject(subjectData);
            Utils.showNotification('Subject added successfully', 'success');
        }

        Dashboard.closeModal('subjectModal');
        this.renderSubjectsTable();
    },

    editSubject(id) {
        this.showSubjectModal(id);
    },

    deleteSubject(id) {
        Utils.confirm('Are you sure you want to delete this subject?', () => {
            DataStore.deleteSubject(id);
            Utils.showNotification('Subject deleted successfully', 'success');
            this.renderSubjectsTable();
        });
    },

    // Timeslots and Rooms follow similar patterns...
    initTimeslots() {
        this.renderTimeslotsTable();
        this.setupTimeslotHandlers();
    },

    initRooms() {
        this.renderRoomsTable();
        this.setupRoomHandlers();
    },

    renderTimeslotsTable(searchTerm = '') {
        const timeslots = DataStore.getTimeslots();
        const filtered = Utils.searchObjects(timeslots, searchTerm, ['day', 'startTime', 'endTime']);

        const tableBody = document.getElementById('timeslotsTableBody');
        if (!tableBody) return;

        if (filtered.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="4" class="empty-state">No timeslots found</td></tr>`;
            return;
        }

        tableBody.innerHTML = filtered.map(slot => `
      <tr>
        <td>${slot.day}</td>
        <td>${Utils.formatTime(slot.startTime)}</td>
        <td>${Utils.formatTime(slot.endTime)}</td>
        <td>
          <div class="table-actions">
            <button class="btn-icon-small btn-delete" onclick="Admin.deleteTimeslot('${slot.id}')">🗑️</button>
          </div>
        </td>
      </tr>
    `).join('');
    },

    setupTimeslotHandlers() {
        const addBtn = document.getElementById('addTimeslotBtn');
        if (addBtn) {
            addBtn.addEventListener('click', () => Dashboard.openModal('timeslotModal'));
        }

        const form = document.getElementById('timeslotForm');
        if (form) {
            form.addEventListener('submit', (e) => this.saveTimeslot(e));
        }

        Dashboard.setupModal('timeslotModal');
    },

    saveTimeslot(e) {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);

        const timeslotData = {
            day: formData.get('day'),
            startTime: formData.get('startTime'),
            endTime: formData.get('endTime')
        };

        DataStore.addTimeslot(timeslotData);
        Utils.showNotification('Timeslot added successfully', 'success');
        Dashboard.closeModal('timeslotModal');
        this.renderTimeslotsTable();
        form.reset();
    },

    deleteTimeslot(id) {
        Utils.confirm('Are you sure you want to delete this timeslot?', () => {
            DataStore.deleteTimeslot(id);
            Utils.showNotification('Timeslot deleted successfully', 'success');
            this.renderTimeslotsTable();
        });
    },

    renderRoomsTable(searchTerm = '') {
        const rooms = DataStore.getRooms();
        const filtered = Utils.searchObjects(rooms, searchTerm, ['name', 'type', 'building']);

        const tableBody = document.getElementById('roomsTableBody');
        if (!tableBody) return;

        if (filtered.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="6" class="empty-state">No rooms found</td></tr>`;
            return;
        }

        tableBody.innerHTML = filtered.map(room => `
      <tr>
        <td>${room.name}</td>
        <td>${room.capacity || 'N/A'}</td>
        <td>${room.type || 'N/A'}</td>
        <td>${room.building || 'N/A'}</td>
        <td>${room.facilities || 'N/A'}</td>
        <td>
          <div class="table-actions">
            <button class="btn-icon-small btn-edit" onclick="Admin.editRoom('${room.id}')">✏️</button>
            <button class="btn-icon-small btn-delete" onclick="Admin.deleteRoom('${room.id}')">🗑️</button>
          </div>
        </td>
      </tr>
    `).join('');
    },

    setupRoomHandlers() {
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.addEventListener('input', Utils.debounce((e) => {
                this.renderRoomsTable(e.target.value);
            }, 300));
        }

        const addBtn = document.getElementById('addRoomBtn');
        if (addBtn) {
            addBtn.addEventListener('click', () => this.showRoomModal());
        }

        const form = document.getElementById('roomForm');
        if (form) {
            form.addEventListener('submit', (e) => this.saveRoom(e));
        }

        Dashboard.setupModal('roomModal');
    },

    showRoomModal(roomId = null) {
        const form = document.getElementById('roomForm');
        const title = document.getElementById('modalTitle');

        if (roomId) {
            const room = DataStore.getRoomById(roomId);
            if (room) {
                form.roomId.value = room.id;
                form.name.value = room.name;
                form.capacity.value = room.capacity || '';
                form.type.value = room.type || '';
                form.building.value = room.building || '';
                form.facilities.value = room.facilities || '';
                title.textContent = 'Edit Room';
            }
        } else {
            form.reset();
            form.roomId.value = '';
            title.textContent = 'Add New Room';
        }

        Dashboard.openModal('roomModal');
    },

    saveRoom(e) {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);

        const roomData = {
            name: formData.get('name'),
            capacity: parseInt(formData.get('capacity')),
            type: formData.get('type'),
            building: formData.get('building'),
            facilities: formData.get('facilities')
        };

        const roomId = formData.get('roomId');

        if (roomId) {
            DataStore.updateRoom(roomId, roomData);
            Utils.showNotification('Room updated successfully', 'success');
        } else {
            DataStore.addRoom(roomData);
            Utils.showNotification('Room added successfully', 'success');
        }

        Dashboard.closeModal('roomModal');
        this.renderRoomsTable();
    },

    editRoom(id) {
        this.showRoomModal(id);
    },

    deleteRoom(id) {
        Utils.confirm('Are you sure you want to delete this room?', () => {
            DataStore.deleteRoom(id);
            Utils.showNotification('Room deleted successfully', 'success');
            this.renderRoomsTable();
        });
    }
};

// Initialize on page load
if (typeof window !== 'undefined') {
    window.addEventListener('DOMContentLoaded', () => {
        Admin.init();
    });
}
