/**
 * Seed Data for UTeM FTMK Timetable System
 * Contains all static initial data for the system.
 * Acts as a database seeder.
 */

const SeedData = {
    // REAL Lecturers from UTeM FTMK (Corrected & Complete)
    lecturers: [
        { staffId: 'L001', name: 'Mohd Hariz Naim', email: 'mohdhariz@utem.edu.my', phone: '06-2701234', department: 'FTMK' },
        { staffId: 'L002', name: 'Muhammad Faheem bin Mohd Ezani', email: 'faheem@utem.edu.my', phone: '06-2701235', department: 'FTMK' },
        { staffId: 'L003', name: 'Nurul Akmar Emran, Prof. Madya, Ts., Dr.', email: 'nurulakmar@utem.edu.my', phone: '06-2701236', department: 'FTMK' },
        { staffId: 'L004', name: 'Hidayah bt. Rahmanan, Ts.', email: 'hidayah@utem.edu.my', phone: '06-2701237', department: 'FTMK' },
        { staffId: 'L005', name: 'Norashikin bt. Ahmad, Ts, Dr.', email: 'norashikin@utem.edu.my', phone: '06-2701238', department: 'FTMK' },
        { staffId: 'L006', name: 'Nurul Izrin Md Saleh, Dr.', email: 'nurulizrin@utem.edu.my', phone: '06-2701239', department: 'FTMK' },
        { staffId: 'L007', name: 'Noor Azilah Muda', email: 'noorazilah@utem.edu.my', phone: '06-2701240', department: 'FTMK' },
        { staffId: 'L008', name: 'Noraswaliza bt. Abdullah, Ts, Dr.', email: 'noraswaliza@utem.edu.my', phone: '06-2701241', department: 'FTMK' },
        { staffId: 'L009', name: 'Syahida Mohtar, Dr', email: 'syahida@utem.edu.my', phone: '06-2701242', department: 'FTMK' },
        { staffId: 'L010', name: 'Noorrezam Yusop, Dr.', email: 'noorrezam@utem.edu.my', phone: '06-2701243', department: 'FTMK' },
        { staffId: 'L011', name: 'Mashanum bt. Osman, Ts.', email: 'mashanum@utem.edu.my', phone: '06-2701244', department: 'FTMK' },
        { staffId: 'L012', name: 'Safiza Suhana bt. Kamal Baharin, Gs, Ts, Dr.', email: 'safiza@utem.edu.my', phone: '06-2701245', department: 'FTMK' },
        { staffId: 'L013', name: 'Fathin Nabilla Md Leza, Ts.', email: 'fathin@utem.edu.my', phone: '06-2701246', department: 'FTMK' },
        { staffId: 'L014', name: 'Nor Aiza Moketar, Dr.', email: 'noraiza@utem.edu.my', phone: '06-2701247', department: 'FTMK' },
        { staffId: 'L015', name: 'Ummi Rabaah binti Hashim, Ts, Dr.', email: 'ummi@utem.edu.my', phone: '06-2701248', department: 'FTMK' },
        { staffId: 'L016', name: 'Pang Kok An', email: 'pangkok@utem.edu.my', phone: '06-2701249', department: 'FTMK' },
        { staffId: 'L017', name: 'Muhammad Suhaizan Sulong', email: 'suhaizan@utem.edu.my', phone: '06-2701250', department: 'FTMK' },
        { staffId: 'L018', name: 'Zahriah Othman, Dr', email: 'zahriah@utem.edu.my', phone: '06-2701251', department: 'FTMK' },
        { staffId: 'L019', name: 'Intan Ermahani Abd Jalil, Dr.', email: 'intan@utem.edu.my', phone: '06-2701252', department: 'FTMK' },
        { staffId: 'L020', name: 'Maslita bt. Abdul Aziz, Ts.', email: 'maslita@utem.edu.my', phone: '06-2701253', department: 'FTMK' },
        { staffId: 'L021', name: 'Sabrina bt. Ahmad, Prof. Madya, Dr', email: 'sabrina@utem.edu.my', phone: '06-2701254', department: 'FTMK' },
        { staffId: 'L022', name: 'Nuridawati Mustafa, Ts, Dr.', email: 'nuridawati@utem.edu.my', phone: '06-2701255', department: 'FTMK' },
        { staffId: 'L023', name: 'Raja Rina Raja Ikram, Ts, Dr.', email: 'rajarina@utem.edu.my', phone: '06-2701256', department: 'FTMK' },
        { staffId: 'L024', name: 'Nor Hafeizah Hassan, Dr', email: 'norhafeizah@utem.edu.my', phone: '06-2701257', department: 'FTMK' },
        { staffId: 'L025', name: 'Lizawati binti Salahuddin, Ts., Dr', email: 'lizawati@utem.edu.my', phone: '06-2701258', department: 'FTMK' },
        { staffId: 'L026', name: 'Mohd Sanusi Azmi, PM, Dr.', email: 'mohdsanusi@utem.edu.my', phone: '06-2701259', department: 'FTMK' },
        { staffId: 'L027', name: 'Emaliana bt. Kasmuri, Dr.', email: 'emaliana@utem.edu.my', phone: '06-2701260', department: 'FTMK' },
        { staffId: 'L028', name: 'Abdul Karim bin Mohamad, Ts, Dr', email: 'abdulkarim@utem.edu.my', phone: '06-2701261', department: 'FTMK' },
        { staffId: 'L029', name: 'Kasturi Kanchymalay, Dr.', email: 'kasturi@utem.edu.my', phone: '06-2701262', department: 'FTMK' },
        { staffId: 'L030', name: 'Mohd Khanapi Abd Ghani, Prof Dr.', email: 'khanapi@utem.edu.my', phone: '06-2701263', department: 'FTMK' },
        { staffId: 'L031', name: 'Nur Atikah Arbain, Dr.', email: 'nuratikah@utem.edu.my', phone: '06-2701264', department: 'FTMK' },
        { staffId: 'L032', name: 'Amir Sharifuddin Kassim', email: 'amir@utem.edu.my', phone: '06-2701265', department: 'FTMK' }
    ],

    // REAL Subjects from BEBAN SEM 2 [2024-2025]
    subjects: [
        { code: 'BITP 3123', name: 'Pembangunan Aplikasi Teragih (Distributed Application Development)', credits: 3, lecturerId: null },
        { code: 'BITP 2323', name: 'Pentadbiran Pangkalan Data (Database Administration)', credits: 3, lecturerId: null },
        { code: 'BITP 3353', name: 'Pangkalan Data Multimedia', credits: 3, lecturerId: null },
        { code: 'BITP 3513', name: 'Pengaturcaraan Pangkalan Data Lanjutan (Advanced Database Programming)', credits: 3, lecturerId: null },
        { code: 'BITP 1123', name: 'Pangkalan Data (Database)', credits: 3, lecturerId: null },
        { code: 'BITP 1323', name: 'Struktur Data dan Algoritma (Data Structure and Algorithm)', credits: 3, lecturerId: null },
        { code: 'BITP 2113', name: 'Kejuruteraan Perisian (Software Engineering)', credits: 3, lecturerId: null },
        { code: 'BITP 2213', name: 'Kejuruteraan Perisian (Software Engineering)', credits: 3, lecturerId: null },
        { code: 'BITP 2213a', name: 'Kejuruteraan Perisian (Software Engineering)', credits: 3, lecturerId: null },
        { code: 'BITP 2223', name: 'Keperluan dan Rekabentuk Perisian (Software Requirement and Design)', credits: 3, lecturerId: null },
        { code: 'BITP 3253', name: 'Validasi dan Verifikasi Perisian (Software Validation and Verification)', credits: 3, lecturerId: null },
        { code: 'BITP 3113', name: 'Pengaturcaraan Berorientasikan Objek (Object Oriented Programming)', credits: 3, lecturerId: null },
        { code: 'BITP 3113a', name: 'Pengaturcaraan Berorientasikan Objek (Object Oriented Programming)', credits: 3, lecturerId: null },
        { code: 'BITP 3233', name: 'Perancangan Sistem Maklumat Strategik (Strategic Information System Planning)', credits: 3, lecturerId: null },
        { code: 'BITP 3423', name: 'Topik Khas (Special Topics)', credits: 3, lecturerId: null }
    ],

    // REAL Rooms - UTeM FTMK Buildings
    rooms: [
        // FTK Rooms
        { name: 'FTK-B1D1', capacity: 30, type: 'Lecture Hall', building: 'FTK', facilities: 'Projector, Whiteboard, AC' },
        { name: 'FTK-B1D2', capacity: 30, type: 'Lecture Hall', building: 'FTK', facilities: 'Projector, Whiteboard, AC' },
        { name: 'FTK-S1D1', capacity: 25, type: 'Tutorial Room', building: 'FTK', facilities: 'Whiteboard, AC' },
        { name: 'FTK-S2D1', capacity: 25, type: 'Tutorial Room', building: 'FTK', facilities: 'Whiteboard, AC' },
        { name: 'FTK-S3D1', capacity: 25, type: 'Tutorial Room', building: 'FTK', facilities: 'Whiteboard, AC' },

        // FTMK Labs
        { name: 'FTMK-LAB1', capacity: 40, type: 'Computer Lab', building: 'FTMK', facilities: 'Computers, Projector, AC' },
        { name: 'FTMK-LAB2', capacity: 40, type: 'Computer Lab', building: 'FTMK', facilities: 'Computers, Projector, AC' },
        { name: 'FTMK-LAB3', capacity: 35, type: 'Computer Lab', building: 'FTMK', facilities: 'Computers, Projector, AC' },

        // Lecture Halls
        { name: 'FTMK-DK1', capacity: 100, type: 'Lecture Hall', building: 'FTMK', facilities: 'Projector, Sound System, AC' },
        { name: 'FTMK-DK2', capacity: 100, type: 'Lecture Hall', building: 'FTMK', facilities: 'Projector, Sound System, AC' },
        { name: 'FTMK-DK3', capacity: 80, type: 'Lecture Hall', building: 'FTMK', facilities: 'Projector, Sound System, AC' },

        // Bilik Kuliah (BK)
        { name: 'FTMK-BK1', capacity: 50, type: 'Classroom', building: 'FTMK', facilities: 'Projector, Whiteboard, AC' },
        { name: 'FTMK-BK2', capacity: 50, type: 'Classroom', building: 'FTMK', facilities: 'Projector, Whiteboard, AC' },
        { name: 'FTMK-BK3', capacity: 45, type: 'Classroom', building: 'FTMK', facilities: 'Projector, Whiteboard, AC' },
        { name: 'FTMK-BK4', capacity: 45, type: 'Classroom', building: 'FTMK', facilities: 'Projector, Whiteboard, AC' }
    ],

    // Timeslots
    timeslots: [], // Will be generated in init generator

    // Courses - FTMK Programs
    courses: [
        { id: 'c1', code: 'BITP', name: 'Teknologi Maklumat (Pengaturcaraan)', faculty: 'FTMK' },
        { id: 'c2', code: 'BITS', name: 'Teknologi Maklumat (Keselamatan)', faculty: 'FTMK' },
        { id: 'c3', code: 'BITD', name: 'Teknologi Maklumat (Sains Data)', faculty: 'FTMK' },
        { id: 'c4', code: 'BITM', name: 'Teknologi Maklumat (Multimedia)', faculty: 'FTMK' },
        { id: 'c5', code: 'BITE', name: 'Teknologi Maklumat (Pengkomputeran Perniagaan)', faculty: 'FTMK' }
    ],

    // Classes with student counts
    classes: [
        // BITP Classes
        { id: 'cls1', name: 'S1G1', courseId: 'c1', year: 1, studentCount: 35 },
        { id: 'cls2', name: 'S1G2', courseId: 'c1', year: 1, studentCount: 38 },
        { id: 'cls3', name: 'S2G1', courseId: 'c1', year: 2, studentCount: 32 },
        { id: 'cls4', name: 'S2G2', courseId: 'c1', year: 2, studentCount: 30 },
        { id: 'cls5', name: 'S3G1', courseId: 'c1', year: 3, studentCount: 28 },
        { id: 'cls6', name: 'S3G2', courseId: 'c1', year: 3, studentCount: 25 },
        // BITS Classes
        { id: 'cls7', name: 'S1G1', courseId: 'c2', year: 1, studentCount: 40 },
        { id: 'cls8', name: 'S1G2', courseId: 'c2', year: 1, studentCount: 42 },
        { id: 'cls9', name: 'S2G1', courseId: 'c2', year: 2, studentCount: 35 },
        { id: 'cls10', name: 'S2G2', courseId: 'c2', year: 2, studentCount: 33 },
        // BITD Classes
        { id: 'cls11', name: 'S1G1', courseId: 'c3', year: 1, studentCount: 30 },
        { id: 'cls12', name: 'S2G1', courseId: 'c3', year: 2, studentCount: 28 },
        // BITM Classes
        { id: 'cls13', name: 'S1G1', courseId: 'c4', year: 1, studentCount: 25 },
        { id: 'cls14', name: 'S2G1', courseId: 'c4', year: 2, studentCount: 22 },
        // BITE Classes
        { id: 'cls15', name: 'S1G1', courseId: 'c5', year: 1, studentCount: 20 },
        { id: 'cls16', name: 'S2G1', courseId: 'c5', year: 2, studentCount: 18 }
    ],

    // Timeslots Generator
    generateTimeslots: function () {
        const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
        const times = [
            { start: '08:00', end: '10:00' },
            { start: '10:00', end: '12:00' },
            { start: '12:00', end: '14:00' },
            { start: '14:00', end: '16:00' },
            { start: '16:00', end: '18:00' }
        ];

        const slots = [];
        days.forEach(day => {
            times.forEach(time => {
                slots.push({
                    day: day,
                    startTime: time.start,
                    endTime: time.end
                });
            });
        });
        return slots;
    },

    // Users
    users: [
        { email: 'admin@utem.edu.my', password: 'admin123', role: 'admin', name: 'Admin FTMK' }
    ]
};
