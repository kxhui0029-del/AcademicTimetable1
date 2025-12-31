/**
 * Timetable Generator - Automated Scheduling Algorithm
 * Generates conflict-free timetables using constraint satisfaction
 */

const TimetableGenerator = {
    // Generate timetable
    generate(options = {}) {
        const { semester = 'Semester 1', year = '2024', program = 'All' } = options;

        // Get all data
        const subjects = DataStore.getSubjects();
        const timeslots = DataStore.getTimeslots();
        const rooms = DataStore.getRooms();
        const lecturers = DataStore.getLecturers();

        if (subjects.length === 0 || timeslots.length === 0 || rooms.length === 0) {
            Utils.showNotification('Please add subjects, timeslots, and rooms before generating timetable', 'error');
            return null;
        }

        // Initialize timetable structure
        const timetable = {
            id: Utils.generateId(),
            semester,
            year,
            program,
            active: true,
            createdAt: new Date().toISOString(),
            schedule: []
        };

        // Organize timeslots by day
        const slotsByDay = this.organizeSlotsByDay(timeslots);
        const days = Object.keys(slotsByDay);

        // Try to assign each subject to slots
        const assignments = [];
        const usedSlots = new Set(); // Track used slot-room combinations

        for (const subject of subjects) {
            let assigned = false;

            // Try to find available slot for each subject
            for (let attempt = 0; attempt < 10 && !assigned; attempt++) {
                const randomDay = days[Math.floor(Math.random() * days.length)];
                const daySlots = slotsByDay[randomDay];
                const randomSlot = daySlots[Math.floor(Math.random() * daySlots.length)];
                const randomRoom = rooms[Math.floor(Math.random() * rooms.length)];

                const slotKey = `${randomSlot.id}-${randomRoom.id}`;

                // Check if slot-room is available
                if (!usedSlots.has(slotKey)) {
                    // Check lecturer conflict
                    const lecturerConflict = this.checkLecturerConflict(
                        assignments,
                        subject.lecturerId,
                        randomSlot.id
                    );

                    if (!lecturerConflict) {
                        // Assign subject to this slot
                        assignments.push({
                            id: Utils.generateId(),
                            subjectId: subject.id,
                            subjectCode: subject.code,
                            subjectName: subject.name,
                            lecturerId: subject.lecturerId,
                            day: randomSlot.day,
                            timeslotId: randomSlot.id,
                            startTime: randomSlot.startTime,
                            endTime: randomSlot.endTime,
                            roomId: randomRoom.id,
                            roomName: randomRoom.name
                        });

                        usedSlots.add(slotKey);
                        assigned = true;
                    }
                }
            }

            if (!assigned) {
                console.warn(`Could not assign subject: ${subject.name}`);
            }
        }

        timetable.schedule = assignments;

        // Deactivate all other timetables
        const existingTimetables = DataStore.getTimetables();
        existingTimetables.forEach(tt => {
            DataStore.saveTimetable({ ...tt, active: false });
        });

        // Save new timetable
        DataStore.saveTimetable(timetable);

        return timetable;
    },

    // Organize timeslots by day
    organizeSlotsByDay(timeslots) {
        const byDay = {};
        timeslots.forEach(slot => {
            if (!byDay[slot.day]) {
                byDay[slot.day] = [];
            }
            byDay[slot.day].push(slot);
        });
        return byDay;
    },

    // Check if lecturer has conflict at this timeslot
    checkLecturerConflict(assignments, lecturerId, timeslotId) {
        if (!lecturerId) return false;

        return assignments.some(a =>
            a.lecturerId === lecturerId && a.timeslotId === timeslotId
        );
    },

    // Detect conflicts in existing timetable
    detectConflicts(timetable) {
        const conflicts = [];
        const schedule = timetable.schedule;

        for (let i = 0; i < schedule.length; i++) {
            for (let j = i + 1; j < schedule.length; j++) {
                const a = schedule[i];
                const b = schedule[j];

                // Same timeslot and room
                if (a.timeslotId === b.timeslotId && a.roomId === b.roomId) {
                    conflicts.push({
                        type: 'room',
                        message: `Room conflict: ${a.roomName} at ${a.day} ${Utils.formatTimeRange(a.startTime, a.endTime)}`,
                        items: [a, b]
                    });
                }

                // Same lecturer at same time
                if (a.lecturerId && a.lecturerId === b.lecturerId && a.timeslotId === b.timeslotId) {
                    conflicts.push({
                        type: 'lecturer',
                        message: `Lecturer conflict at ${a.day} ${Utils.formatTimeRange(a.startTime, a.endTime)}`,
                        items: [a, b]
                    });
                }
            }
        }

        return conflicts;
    },

    // Get timetable statistics
    getStatistics(timetable) {
        const schedule = timetable.schedule;
        const uniqueSubjects = new Set(schedule.map(s => s.subjectId)).size;
        const uniqueLecturers = new Set(schedule.map(s => s.lecturerId).filter(Boolean)).size;
        const uniqueRooms = new Set(schedule.map(s => s.roomId)).size;
        const conflicts = this.detectConflicts(timetable);

        return {
            totalClasses: schedule.length,
            uniqueSubjects,
            uniqueLecturers,
            uniqueRooms,
            conflicts: conflicts.length
        };
    }
};

/**
 * Timetable View - Display and Filter Timetables
 */

const TimetableView = {
    currentTimetable: null,
    viewMode: 'week', // 'week' or 'day'

    // Initialize timetable view
    init() {
        this.loadTimetable();
        this.setupEventListeners();
    },

    // Setup event listeners
    setupEventListeners() {
        const viewToggle = document.getElementById('viewToggle');
        if (viewToggle) {
            viewToggle.addEventListener('change', (e) => {
                this.viewMode = e.target.value;
                this.renderTimetable();
            });
        }

        const dayFilter = document.getElementById('dayFilter');
        if (dayFilter) {
            dayFilter.addEventListener('change', () => {
                this.renderTimetable();
            });
        }

        const exportBtn = document.getElementById('exportBtn');
        if (exportBtn) {
            exportBtn.addEventListener('click', () => this.exportTimetable());
        }

        const printBtn = document.getElementById('printBtn');
        if (printBtn) {
            printBtn.addEventListener('click', () => window.print());
        }
    },

    // Load active timetable
    loadTimetable() {
        this.currentTimetable = DataStore.getActiveTimetable();
        if (this.currentTimetable) {
            this.renderTimetable();
            this.renderInfo();
        } else {
            this.showEmptyState();
        }
    },

    // Render timetable info
    renderInfo() {
        const infoContainer = document.getElementById('timetableInfo');
        if (!infoContainer || !this.currentTimetable) return;

        const stats = TimetableGenerator.getStatistics(this.currentTimetable);

        infoContainer.innerHTML = `
      <div class="grid grid-4">
        <div class="stat-card">
          <div class="stat-value">${stats.totalClasses}</div>
          <div class="stat-label">Total Classes</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${stats.unique Subjects
    }</div>
    <div class="stat-label">Subjects</div>
        </div >
        <div class="stat-card">
          <div class="stat-value">${stats.uniqueRooms}</div>
          <div class="stat-label">Rooms Used</div>
        </div>
        <div class="stat-card">
          <div class="stat-value ${stats.conflicts > 0 ? 'text-error' : ''}">${stats.conflicts}</div>
          <div class="stat-label">Conflicts</div>
        </div>
      </div >
    `;
  },

  // Render timetable grid
  renderTimetable() {
    const container = document.getElementById('timetableGrid');
    if (!container || !this.currentTimetable) return;

    const schedule = this.currentTimetable.schedule;
    
    // Get unique days and timeslots
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
    const timeslots = this.getUniqueTimeslots(schedule);

    // Create grid
    let html = '<div class="timetable-grid-wrapper"><table class="timetable-table">';
    
    // Header
    html += '<thead><tr><th class="time-column">Time</th>';
    days.forEach(day => {
      html += `< th class="day-column" > ${ day }</th > `;
    });
    html += '</tr></thead><tbody>';

    // Rows
    timeslots.forEach(slot => {
      html += '<tr>';
      html += `< td class="time-cell" > ${ Utils.formatTimeRange(slot.startTime, slot.endTime) }</td > `;
      
      days.forEach(day => {
        const classItem = schedule.find(s => 
          s.day === day && s.startTime === slot.startTime
        );
        
        if (classItem) {
          const lecturer = classItem.lecturerId ? DataStore.getLecturerById(classItem.lecturerId) : null;
          const color = Utils.stringToColor(classItem.subjectCode);
          
          html += `
    < td class="class-cell" style = "background: ${color}20; border-left: 4px solid ${color};" >
        <div class="class-info">
            <div class="class-code">${classItem.subjectCode}</div>
            <div class="class-name">${classItem.subjectName}</div>
            <div class="class-details">
                <span>📍 ${classItem.roomName}</span>
                ${lecturer ? `<span>👨‍🏫 ${lecturer.name}</span>` : ''}
            </div>
        </div>
            </td >
    `;
        } else {
          html += '<td class="empty-cell"></td>';
        }
      });
      
      html += '</tr>';
    });

    html += '</tbody></table></div>';
    container.innerHTML = html;
  },

  // Get unique timeslots from schedule
  getUniqueTimeslots(schedule) {
    const slots = new Map();
    schedule.forEach(s => {
      const key = `${ s.startTime } -${ s.endTime } `;
      if (!slots.has(key)) {
        slots.set(key, { startTime: s.startTime, endTime: s.endTime });
      }
    });
    return Array.from(slots.values()).sort((a, b) => 
      a.startTime.localeCompare(b.startTime)
    );
  },

  // Show empty state
  showEmptyState() {
    const container = document.getElementById('timetableGrid');
    if (!container) return;

    container.innerHTML = `
    < div class="empty-state" >
        <div class="empty-state-icon">📅</div>
        <div class="empty-state-title">No Timetable Available</div>
        <div class="empty-state-text">Generate a timetable from the admin panel</div>
      </div >
    `;
  },

  // Export timetable
  exportTimetable() {
    if (!this.currentTimetable) return;

    const data = this.currentTimetable.schedule.map(item => {
      const lecturer = item.lecturerId ? DataStore.getLecturerById(item.lecturerId) : null;
      return {
        Day: item.day,
        Time: `${ item.startTime } - ${ item.endTime } `,
        Subject: `${ item.subjectCode } - ${ item.subjectName } `,
        Room: item.roomName,
        Lecturer: lecturer ? lecturer.name : 'N/A'
      };
    });

    Utils.exportToCSV(data, 'timetable');
  }
};

// Initialize on page load
if (typeof window !== 'undefined') {
  window.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('timetableGrid')) {
      TimetableView.init();
    }
  });
}
