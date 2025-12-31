/**
 * Admin API Module - Uses PHP API instead of localStorage
 * This overrides Admin functions to use database
 */

// Override Admin functions to use API
(function () {
    'use strict';

    // Store original functions
    const originalInit = Admin.init;

    // ========== COURSES (API) ==========
    Admin.renderCoursesTable = async function (searchTerm = '') {
        const tableBody = document.getElementById('coursesTableBody');
        if (!tableBody) return;

        tableBody.innerHTML = '<tr><td colspan="6" class="loading">Loading courses...</td></tr>';

        try {
            const courses = await API.courses.getAll();
            let filtered = courses;

            if (searchTerm) {
                filtered = courses.filter(c =>
                    c.course_code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    c.course_name.toLowerCase().includes(searchTerm.toLowerCase())
                );
            }

            if (filtered.length === 0) {
                tableBody.innerHTML = '<tr><td colspan="6" class="empty-state">No courses found</td></tr>';
                return;
            }

            // Get classes for each course
            const rows = await Promise.all(filtered.map(async (course) => {
                const classes = await API.classes.getByCourse(course.CourseId);
                const totalStudents = classes.reduce((sum, c) => sum + (parseInt(c.student_count) || 0), 0);

                return `
                    <tr>
                        <td><strong>${course.course_code}</strong></td>
                        <td>${course.course_name}</td>
                        <td>${course.faculty || 'FTMK'}</td>
                        <td style="text-align: center;">${classes.length}</td>
                        <td style="text-align: center; font-weight: 600; color: var(--primary-green);">${totalStudents}</td>
                        <td>
                            <div class="table-actions">
                                <a href="classes.html?courseId=${course.CourseId}" class="btn btn-primary" style="padding: 0.25rem 0.5rem; font-size: 0.875rem;">📋 View Classes</a>
                                <button class="btn-icon-small btn-edit" onclick="Admin.editCourse('${course.CourseId}')">✏️</button>
                                <button class="btn-icon-small btn-delete" onclick="Admin.deleteCourse('${course.CourseId}')">🗑️</button>
                            </div>
                        </td>
                    </tr>
                `;
            }));

            tableBody.innerHTML = rows.join('');
        } catch (error) {
            console.error('Error loading courses:', error);
            tableBody.innerHTML = '<tr><td colspan="6" class="error-state">Error loading courses</td></tr>';
        }
    };

    Admin.saveCourse = async function (e) {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const courseId = formData.get('courseId');

        const courseData = {
            course_code: formData.get('code'),
            course_name: formData.get('name'),
            faculty: formData.get('faculty') || 'FTMK'
        };

        try {
            if (courseId) {
                await API.courses.update(courseId, courseData);
                Utils.showNotification('Course updated!', 'success');
            } else {
                await API.courses.create(courseData);
                Utils.showNotification('Course added!', 'success');
            }

            Dashboard.closeModal('courseModal');
            await this.renderCoursesTable();
        } catch (error) {
            Utils.showNotification('Error: ' + error.message, 'error');
        }
    };

    Admin.deleteCourse = async function (id) {
        if (await Utils.showConfirm('Delete this course and all its classes?')) {
            try {
                await API.courses.delete(id);
                Utils.showNotification('Course deleted!', 'success');
                await this.renderCoursesTable();
            } catch (error) {
                Utils.showNotification('Error: ' + error.message, 'error');
            }
        }
    };

    Admin.showCourseModal = async function (courseId = null) {
        const modal = document.getElementById('courseModal');
        const form = document.getElementById('courseForm');
        const title = document.getElementById('modalTitle');

        form.reset();
        form.courseId.value = '';

        if (courseId) {
            try {
                const course = await API.courses.getById(courseId);
                if (course) {
                    form.courseId.value = courseId;
                    form.code.value = course.course_code;
                    form.name.value = course.course_name;
                    form.faculty.value = course.faculty || 'FTMK';
                    title.textContent = 'Edit Course';
                }
            } catch (error) {
                console.error('Error loading course:', error);
            }
        } else {
            title.textContent = 'Add New Course';
        }

        Dashboard.openModal('courseModal');
    };

    Admin.editCourse = function (id) {
        this.showCourseModal(id);
    };

    // ========== CLASSES (API) ==========
    Admin.renderClassesTable = async function (searchTerm = '') {
        const tableBody = document.getElementById('classesTableBody');
        if (!tableBody) return;

        tableBody.innerHTML = '<tr><td colspan="4" class="loading">Loading classes...</td></tr>';

        try {
            const classes = await API.classes.getByCourse(this.currentCourseId);
            let filtered = classes;

            if (searchTerm) {
                filtered = classes.filter(c =>
                    c.class_name.toLowerCase().includes(searchTerm.toLowerCase())
                );
            }

            // Sort by year then name
            filtered.sort((a, b) => {
                if (a.year !== b.year) return a.year - b.year;
                return a.class_name.localeCompare(b.class_name);
            });

            // Group by year
            const byYear = {};
            filtered.forEach(cls => {
                if (!byYear[cls.year]) byYear[cls.year] = [];
                byYear[cls.year].push(cls);
            });

            if (filtered.length === 0) {
                tableBody.innerHTML = '<tr><td colspan="4" class="empty-state">No classes found</td></tr>';
                return;
            }

            let html = '';
            Object.keys(byYear).sort((a, b) => a - b).forEach(year => {
                html += `<tr style="background: var(--light-gray);"><td colspan="4" style="font-weight: 700; padding: 0.75rem;">📅 Year ${year}</td></tr>`;

                byYear[year].forEach(cls => {
                    html += `
                        <tr>
                            <td style="padding-left: 2rem;"><strong>${cls.class_name}</strong></td>
                            <td style="text-align: center;">${cls.student_count || 0}</td>
                            <td>
                                <a href="class-subjects.html?classId=${cls.ClassId}&courseName=${encodeURIComponent(cls.course_code)}&className=${encodeURIComponent(cls.class_name)}&year=${cls.year}" 
                                   class="btn btn-primary" style="padding: 0.25rem 0.5rem; font-size: 0.875rem;">📚 Subjects</a>
                            </td>
                            <td>
                                <div class="table-actions">
                                    <button class="btn-icon-small btn-edit" onclick="Admin.editClass('${cls.ClassId}')">✏️</button>
                                    <button class="btn-icon-small btn-delete" onclick="Admin.deleteClass('${cls.ClassId}')">🗑️</button>
                                </div>
                            </td>
                        </tr>
                    `;
                });
            });

            tableBody.innerHTML = html;
        } catch (error) {
            console.error('Error loading classes:', error);
            tableBody.innerHTML = '<tr><td colspan="4" class="error-state">Error loading classes</td></tr>';
        }
    };

    Admin.initClasses = async function () {
        const params = new URLSearchParams(window.location.search);
        this.currentCourseId = params.get('courseId');

        if (this.currentCourseId) {
            try {
                const course = await API.courses.getById(this.currentCourseId);
                if (course) {
                    const header = document.querySelector('.page-title');
                    if (header) {
                        header.textContent = `Classes - ${course.course_code}`;
                    }
                    const subtitle = document.querySelector('.page-subtitle');
                    if (subtitle) {
                        subtitle.textContent = course.course_name;
                    }
                }
            } catch (error) {
                console.error('Error loading course:', error);
            }
        }

        await this.renderClassesTable();
        this.setupClassHandlers();
    };

    Admin.saveClass = async function (e) {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const classId = formData.get('classId');

        const classData = {
            class_name: formData.get('name'),
            CourseId: this.currentCourseId,
            year: parseInt(formData.get('year')) || 1,
            student_count: parseInt(formData.get('studentCount')) || 0
        };

        try {
            if (classId) {
                await API.classes.update(classId, classData);
                Utils.showNotification('Class updated!', 'success');
            } else {
                await API.classes.create(classData);
                Utils.showNotification('Class added!', 'success');
            }

            Dashboard.closeModal('classModal');
            await this.renderClassesTable();
        } catch (error) {
            Utils.showNotification('Error: ' + error.message, 'error');
        }
    };

    Admin.deleteClass = async function (id) {
        if (await Utils.showConfirm('Delete this class?')) {
            try {
                await API.classes.delete(id);
                Utils.showNotification('Class deleted!', 'success');
                await this.renderClassesTable();
            } catch (error) {
                Utils.showNotification('Error: ' + error.message, 'error');
            }
        }
    };

    // ========== SUBJECTS (API) ==========
    Admin.renderSubjectsTable = async function (searchTerm = '') {
        const tableBody = document.getElementById('subjectsTableBody');
        if (!tableBody) return;

        tableBody.innerHTML = '<tr><td colspan="5" class="loading">Loading subjects...</td></tr>';

        try {
            const subjects = await API.subjects.getAll();
            let filtered = subjects;

            if (searchTerm) {
                filtered = subjects.filter(s =>
                    s.subject_code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    s.subject_name.toLowerCase().includes(searchTerm.toLowerCase())
                );
            }

            if (filtered.length === 0) {
                tableBody.innerHTML = '<tr><td colspan="5" class="empty-state">No subjects found</td></tr>';
                return;
            }

            tableBody.innerHTML = filtered.map(subject => `
                <tr>
                    <td><strong>${subject.subject_code}</strong></td>
                    <td>${subject.subject_name}</td>
                    <td style="text-align: center;">${subject.credits}</td>
                    <td>
                        <a href="subject-classes.html?subjectId=${subject.SubjectId}" 
                           class="btn btn-primary" style="padding: 0.25rem 0.5rem; font-size: 0.875rem;">👥 View Classes</a>
                    </td>
                    <td>
                        <div class="table-actions">
                            <button class="btn-icon-small btn-edit" onclick="Admin.editSubject('${subject.SubjectId}')">✏️</button>
                            <button class="btn-icon-small btn-delete" onclick="Admin.deleteSubject('${subject.SubjectId}')">🗑️</button>
                        </div>
                    </td>
                </tr>
            `).join('');
        } catch (error) {
            console.error('Error loading subjects:', error);
            tableBody.innerHTML = '<tr><td colspan="5" class="error-state">Error loading subjects</td></tr>';
        }
    };

    Admin.saveSubject = async function (e) {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const subjectId = formData.get('subjectId');

        const subjectData = {
            subject_code: formData.get('code'),
            subject_name: formData.get('name'),
            credits: parseInt(formData.get('credits')) || 3
        };

        try {
            if (subjectId) {
                await API.subjects.update(subjectId, subjectData);
                Utils.showNotification('Subject updated!', 'success');
            } else {
                await API.subjects.create(subjectData);
                Utils.showNotification('Subject added!', 'success');
            }

            Dashboard.closeModal('subjectModal');
            await this.renderSubjectsTable();
        } catch (error) {
            Utils.showNotification('Error: ' + error.message, 'error');
        }
    };

    Admin.deleteSubject = async function (id) {
        if (await Utils.showConfirm('Delete this subject?')) {
            try {
                await API.subjects.delete(id);
                Utils.showNotification('Subject deleted!', 'success');
                await this.renderSubjectsTable();
            } catch (error) {
                Utils.showNotification('Error: ' + error.message, 'error');
            }
        }
    };

    // ========== CLASS-SUBJECTS (API) ==========
    Admin.renderClassSubjectsTable = async function (searchTerm = '') {
        const tableBody = document.getElementById('classSubjectsTableBody');
        if (!tableBody) return;

        tableBody.innerHTML = '<tr><td colspan="4" class="loading">Loading subjects...</td></tr>';

        try {
            const classSubjects = await API.classSubjects.getByClass(this.currentClassId);

            if (classSubjects.length === 0) {
                tableBody.innerHTML = '<tr><td colspan="4" class="empty-state">No subjects enrolled for this class</td></tr>';
                return;
            }

            tableBody.innerHTML = classSubjects.map(cs => `
                <tr>
                    <td><strong>${cs.subject_code}</strong><br><small>${cs.subject_name}</small></td>
                    <td>${cs.lecturer_name || '<span style="color: #999;">Not assigned</span>'}</td>
                    <td style="text-align: center;">${cs.student_count || 0}</td>
                    <td>
                        <div class="table-actions">
                            <button class="btn-icon-small btn-edit" onclick="Admin.editClassSubject('${cs.ClassSubjectId}')">✏️</button>
                            <button class="btn-icon-small btn-delete" onclick="Admin.deleteClassSubject('${cs.ClassSubjectId}')">🗑️</button>
                        </div>
                    </td>
                </tr>
            `).join('');
        } catch (error) {
            console.error('Error loading class subjects:', error);
            tableBody.innerHTML = '<tr><td colspan="4" class="error-state">Error loading subjects</td></tr>';
        }
    };

    Admin.initClassSubjects = async function () {
        const params = new URLSearchParams(window.location.search);
        this.currentClassId = params.get('classId');
        const courseName = params.get('courseName');
        const className = params.get('className');
        const year = params.get('year');

        const header = document.querySelector('.page-title');
        if (header && courseName && className) {
            header.textContent = `Subjects - ${courseName} ${className} (Year ${year})`;
        }

        await this.renderClassSubjectsTable();
        await this.setupClassSubjectHandlers();
    };

    Admin.setupClassSubjectHandlers = async function () {
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.addEventListener('input', Utils.debounce((e) => {
                this.renderClassSubjectsTable(e.target.value);
            }, 300));
        }

        const addBtn = document.getElementById('addClassSubjectBtn');
        if (addBtn) {
            addBtn.addEventListener('click', () => this.showClassSubjectModal());
        }

        const form = document.getElementById('classSubjectForm');
        if (form) {
            form.addEventListener('submit', (e) => this.saveClassSubject(e));
        }

        // Populate dropdowns
        await this.populateSubjectDropdownAPI();
        await this.populateLecturerDropdownAPI();

        Dashboard.setupModal('classSubjectModal');
    };

    Admin.populateSubjectDropdownAPI = async function () {
        const select = document.querySelector('select[name="subjectCode"]');
        if (!select) return;

        try {
            const subjects = await API.subjects.getAll();
            select.innerHTML = '<option value="">Select Subject</option>' +
                subjects.map(s => `<option value="${s.SubjectId}">${s.subject_code} - ${s.subject_name}</option>`).join('');
        } catch (error) {
            console.error('Error loading subjects:', error);
        }
    };

    Admin.populateLecturerDropdownAPI = async function () {
        const select = document.querySelector('select[name="lecturerId"]');
        if (!select) return;

        try {
            const lecturers = await API.lecturers.getAll();
            select.innerHTML = '<option value="">Select Lecturer</option>' +
                lecturers.map(l => `<option value="${l.LecturerId}">${l.name}</option>`).join('');
        } catch (error) {
            console.error('Error loading lecturers:', error);
        }
    };

    Admin.saveClassSubject = async function (e) {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const classSubjectId = formData.get('classSubjectId');

        const data = {
            ClassId: this.currentClassId,
            SubjectId: formData.get('subjectCode'),
            LecturerId: formData.get('lecturerId') || null,
            student_count: parseInt(formData.get('studentCount')) || 0
        };

        try {
            if (classSubjectId) {
                await API.classSubjects.update(classSubjectId, data);
                Utils.showNotification('Subject updated!', 'success');
            } else {
                await API.classSubjects.create(data);
                Utils.showNotification('Subject added to class!', 'success');
            }

            Dashboard.closeModal('classSubjectModal');
            await this.renderClassSubjectsTable();
        } catch (error) {
            Utils.showNotification('Error: ' + error.message, 'error');
        }
    };

    Admin.deleteClassSubject = async function (id) {
        if (await Utils.showConfirm('Remove this subject from class?')) {
            try {
                await API.classSubjects.delete(id);
                Utils.showNotification('Subject removed!', 'success');
                await this.renderClassSubjectsTable();
            } catch (error) {
                Utils.showNotification('Error: ' + error.message, 'error');
            }
        }
    };

    // ========== ROOMS (API) ==========
    Admin.renderRoomsTable = async function (searchTerm = '') {
        const tableBody = document.getElementById('roomsTableBody');
        if (!tableBody) return;

        tableBody.innerHTML = '<tr><td colspan="6" class="loading">Loading rooms...</td></tr>';

        try {
            const rooms = await API.rooms.getAll();
            let filtered = rooms;

            if (searchTerm) {
                filtered = rooms.filter(r =>
                    r.room_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    r.room_type.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    (r.building && r.building.toLowerCase().includes(searchTerm.toLowerCase()))
                );
            }

            if (filtered.length === 0) {
                tableBody.innerHTML = '<tr><td colspan="6" class="empty-state">No rooms found</td></tr>';
                return;
            }

            tableBody.innerHTML = filtered.map(room => `
                <tr>
                    <td><strong>${room.room_name}</strong></td>
                    <td>${room.room_type || 'Classroom'}</td>
                    <td style="text-align: center;">${room.capacity || '-'}</td>
                    <td>${room.building || '-'}</td>
                    <td>${room.facilities || '-'}</td>
                    <td>
                        <div class="table-actions">
                            <button class="btn-icon-small btn-edit" onclick="Admin.editRoom('${room.RoomId}')">✏️</button>
                            <button class="btn-icon-small btn-delete" onclick="Admin.deleteRoom('${room.RoomId}')">🗑️</button>
                        </div>
                    </td>
                </tr>
            `).join('');
        } catch (error) {
            console.error('Error loading rooms:', error);
            tableBody.innerHTML = '<tr><td colspan="6" class="error-state">Error loading rooms</td></tr>';
        }
    };

    Admin.saveRoom = async function (e) {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const roomId = formData.get('roomId');

        const roomData = {
            room_name: formData.get('name'),
            room_type: formData.get('type') || 'Classroom',
            capacity: parseInt(formData.get('capacity')) || 40,
            building: formData.get('building') || 'FTMK',
            facilities: formData.get('facilities') || ''
        };

        try {
            if (roomId) {
                await API.rooms.update(roomId, roomData);
                Utils.showNotification('Room updated!', 'success');
            } else {
                await API.rooms.create(roomData);
                Utils.showNotification('Room added!', 'success');
            }

            Dashboard.closeModal('roomModal');
            await this.renderRoomsTable();
        } catch (error) {
            Utils.showNotification('Error: ' + error.message, 'error');
        }
    };

    Admin.deleteRoom = async function (id) {
        if (await Utils.showConfirm('Delete this room?')) {
            try {
                await API.rooms.delete(id);
                Utils.showNotification('Room deleted!', 'success');
                await this.renderRoomsTable();
            } catch (error) {
                Utils.showNotification('Error: ' + error.message, 'error');
            }
        }
    };

    // ========== TIMESLOTS (API) ==========
    Admin.renderTimeslotsTable = async function (searchTerm = '') {
        const tableBody = document.getElementById('timeslotsTableBody');
        if (!tableBody) return;

        tableBody.innerHTML = '<tr><td colspan="4" class="loading">Loading timeslots...</td></tr>';

        try {
            const timeslots = await API.timeslots.getAll();
            let filtered = timeslots;

            if (searchTerm) {
                filtered = timeslots.filter(t =>
                    t.day_of_week.toLowerCase().includes(searchTerm.toLowerCase())
                );
            }

            if (filtered.length === 0) {
                tableBody.innerHTML = '<tr><td colspan="4" class="empty-state">No timeslots found</td></tr>';
                return;
            }

            // Group by day
            const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
            const byDay = {};
            days.forEach(d => byDay[d] = []);

            filtered.forEach(t => {
                if (byDay[t.day_of_week]) {
                    byDay[t.day_of_week].push(t);
                }
            });

            let html = '';
            days.forEach(day => {
                if (byDay[day].length > 0) {
                    html += `<tr style="background: var(--light-gray);"><td colspan="4" style="font-weight: 700; padding: 0.75rem;">📅 ${day}</td></tr>`;
                    byDay[day].sort((a, b) => a.start_time.localeCompare(b.start_time));
                    byDay[day].forEach(t => {
                        html += `
                            <tr>
                                <td style="padding-left: 2rem;">${t.start_time} - ${t.end_time}</td>
                                <td>${t.day_of_week}</td>
                                <td>1 hour</td>
                                <td>
                                    <div class="table-actions">
                                        <button class="btn-icon-small btn-delete" onclick="Admin.deleteTimeslot('${t.TimeslotId}')">🗑️</button>
                                    </div>
                                </td>
                            </tr>
                        `;
                    });
                }
            });

            tableBody.innerHTML = html;
        } catch (error) {
            console.error('Error loading timeslots:', error);
            tableBody.innerHTML = '<tr><td colspan="4" class="error-state">Error loading timeslots</td></tr>';
        }
    };

    Admin.deleteTimeslot = async function (id) {
        if (await Utils.showConfirm('Delete this timeslot?')) {
            try {
                await API.timeslots.delete(id);
                Utils.showNotification('Timeslot deleted!', 'success');
                await this.renderTimeslotsTable();
            } catch (error) {
                Utils.showNotification('Error: ' + error.message, 'error');
            }
        }
    };

    console.log('✅ Admin API module loaded - using MySQL database');
})();
