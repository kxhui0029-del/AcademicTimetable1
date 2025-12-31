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
            case 'lecturers':
                this.initLecturers();
                break;
            case 'students':
                this.initStudents();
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
        if (path.includes('lecturers.html')) return 'lecturers';
        if (path.includes('students.html')) return 'students';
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
        const students = DataStore.getStudents();
        const subjects = DataStore.getSubjects();
        const rooms = DataStore.getRooms();
        const timeslots = DataStore.getTimeslots();

        const stats = [
            { icon: '👨‍🏫', value: lecturers.length, label: 'Total Lecturers' },
            { icon: '👨‍🎓', value: students.length, label: 'Total Students' },
            { icon: '📚', value: subjects.length, label: 'Total Subjects' },
            { icon: '🏫', value: rooms.length, label: 'Total Rooms' },
            { icon: '⏰', value: timeslots.length, label: 'Time Slots' },
            { icon: '📅', value: DataStore.getTimetables().length, label: 'Timetables' }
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

    // Initialize Lecturers Page
    initLecturers() {
        this.renderLecturersTable();
        this.setupLecturerHandlers();
    },

    // Render Lecturers Table
    renderLecturersTable(searchTerm = '') {
        const lecturers = DataStore.getLecturers();
        const filtered = Utils.searchObjects(lecturers, searchTerm, ['name', 'staffId', 'email', 'department']);

        const tableBody = document.getElementById('lecturersTableBody');
        if (!tableBody) return;

        if (filtered.length === 0) {
            tableBody.innerHTML = `
        <tr>
          <td colspan="6" class="empty-state">
            <div class="empty-state-icon">👨‍🏫</div>
            <div class="empty-state-title">No lecturers found</div>
            <div class="empty-state-text">Start by adding a new lecturer</div>
          </td>
        </tr>
      `;
            return;
        }

        tableBody.innerHTML = filtered.map(lecturer => `
      <tr>
        <td>${lecturer.staffId || 'N/A'}</td>
        <td>${lecturer.name}</td>
        <td>${lecturer.email}</td>
        <td>${lecturer.phone || 'N/A'}</td>
        <td>${lecturer.department || 'N/A'}</td>
        <td>
          <div class="table-actions">
            <button class="btn-icon-small btn-edit" onclick="Admin.editLecturer('${lecturer.id}')">✏️</button>
            <button class="btn-icon-small btn-delete" onclick="Admin.deleteLecturer('${lecturer.id}')">🗑️</button>
          </div>
        </td>
      </tr>
    `).join('');
    },

    // Setup Lecturer Handlers
    setupLecturerHandlers() {
        // Search
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.addEventListener('input', Utils.debounce((e) => {
                this.renderLecturersTable(e.target.value);
            }, 300));
        }

        // Add button
        const addBtn = document.getElementById('addLecturerBtn');
        if (addBtn) {
            addBtn.addEventListener('click', () => this.showLecturerModal());
        }

        // Form submit
        const form = document.getElementById('lecturerForm');
        if (form) {
            form.addEventListener('submit', (e) => this.saveLecturer(e));
        }

        Dashboard.setupModal('lecturerModal');
    },

    // Show Lecturer Modal
    showLecturerModal(lecturerId = null) {
        const form = document.getElementById('lecturerForm');
        const title = document.getElementById('modalTitle');

        if (lecturerId) {
            const lecturer = DataStore.getLecturerById(lecturerId);
            if (lecturer) {
                form.lecturerId.value = lecturer.id;
                form.staffId.value = lecturer.staffId || '';
                form.name.value = lecturer.name;
                form.email.value = lecturer.email;
                form.phone.value = lecturer.phone || '';
                form.department.value = lecturer.department || '';
                title.textContent = 'Edit Lecturer';
            }
        } else {
            form.reset();
            form.lecturerId.value = '';
            title.textContent = 'Add New Lecturer';
        }

        Dashboard.openModal('lecturerModal');
    },

    // Save Lecturer
    saveLecturer(e) {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);

        const lecturerData = {
            staffId: formData.get('staffId'),
            name: formData.get('name'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            department: formData.get('department')
        };

        const lecturerId = formData.get('lecturerId');

        if (lecturerId) {
            DataStore.updateLecturer(lecturerId, lecturerData);
            errorHandler.success('Lecturer updated successfully');
        } else {
            DataStore.addLecturer(lecturerData);
            errorHandler.success('Lecturer added successfully');
        }

        Dashboard.closeModal('lecturerModal');
        this.renderLecturersTable();
    },

    // Edit Lecturer
    editLecturer(id) {
        this.showLecturerModal(id);
    },

    // Delete Lecturer
    deleteLecturer(id) {
        Utils.confirm('Are you sure you want to delete this lecturer?', () => {
            DataStore.deleteLecturer(id);
            errorHandler.success('Lecturer deleted successfully');
            this.renderLecturersTable();
        });
    },

    // Similar methods for Students, Subjects, Timeslots, Rooms...
    // (Following the same pattern as Lecturers)

    initStudents() {
        this.renderStudentsTable();
        this.setupStudentHandlers();
    },

    renderStudentsTable(searchTerm = '') {
        const students = DataStore.getStudents();
        const filtered = Utils.searchObjects(students, searchTerm, ['name', 'matricNo', 'email', 'program']);

        const tableBody = document.getElementById('studentsTableBody');
        if (!tableBody) return;

        if (filtered.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="7" class="empty-state">No students found</td></tr>`;
            return;
        }

        tableBody.innerHTML = filtered.map(student => `
      <tr>
        <td>${student.matricNo || 'N/A'}</td>
        <td>${student.name}</td>
        <td>${student.email}</td>
        <td>${student.program || 'N/A'}</td>
        <td>${student.year || 'N/A'}</td>
        <td>${student.phone || 'N/A'}</td>
        <td>
          <div class="table-actions">
            <button class="btn-icon-small btn-edit" onclick="Admin.editStudent('${student.id}')">✏️</button>
            <button class="btn-icon-small btn-delete" onclick="Admin.deleteStudent('${student.id}')">🗑️</button>
          </div>
        </td>
      </tr>
    `).join('');
    },

    setupStudentHandlers() {
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.addEventListener('input', Utils.debounce((e) => {
                this.renderStudentsTable(e.target.value);
            }, 300));
        }

        const addBtn = document.getElementById('addStudentBtn');
        if (addBtn) {
            addBtn.addEventListener('click', () => this.showStudentModal());
        }

        const form = document.getElementById('studentForm');
        if (form) {
            form.addEventListener('submit', (e) => this.saveStudent(e));
        }

        Dashboard.setupModal('studentModal');
    },

    showStudentModal(studentId = null) {
        const form = document.getElementById('studentForm');
        const title = document.getElementById('modalTitle');

        if (studentId) {
            const student = DataStore.getStudentById(studentId);
            if (student) {
                form.studentId.value = student.id;
                form.matricNo.value = student.matricNo || '';
                form.name.value = student.name;
                form.email.value = student.email;
                form.program.value = student.program || '';
                form.year.value = student.year || '';
                form.phone.value = student.phone || '';
                title.textContent = 'Edit Student';
            }
        } else {
            form.reset();
            form.studentId.value = '';
            title.textContent = 'Add New Student';
        }

        Dashboard.openModal('studentModal');
    },

    saveStudent(e) {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);

        const studentData = {
            matricNo: formData.get('matricNo'),
            name: formData.get('name'),
            email: formData.get('email'),
            program: formData.get('program'),
            year: parseInt(formData.get('year')),
            phone: formData.get('phone')
        };

        const studentId = formData.get('studentId');

        if (studentId) {
            DataStore.updateStudent(studentId, studentData);
            errorHandler.success('Student updated successfully');
        } else {
            DataStore.addStudent(studentData);
            errorHandler.success('Student added successfully');
        }

        Dashboard.closeModal('studentModal');
        this.renderStudentsTable();
    },

    editStudent(id) {
        this.showStudentModal(id);
    },

    deleteStudent(id) {
        Utils.confirm('Are you sure you want to delete this student?', () => {
            DataStore.deleteStudent(id);
            errorHandler.success('Student deleted successfully');
            this.renderStudentsTable();
        });
    },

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
            errorHandler.success('Subject updated successfully');
        } else {
            DataStore.addSubject(subjectData);
            errorHandler.success('Subject added successfully');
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
            errorHandler.success('Subject deleted successfully');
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
        errorHandler.success('Timeslot added successfully');
        Dashboard.closeModal('timeslotModal');
        this.renderTimeslotsTable();
        form.reset();
    },

    deleteTimeslot(id) {
        Utils.confirm('Are you sure you want to delete this timeslot?', () => {
            DataStore.deleteTimeslot(id);
            errorHandler.success('Timeslot deleted successfully');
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
            errorHandler.success('Room updated successfully');
        } else {
            DataStore.addRoom(roomData);
            errorHandler.success('Room added successfully');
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
            errorHandler.success('Room deleted successfully');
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
