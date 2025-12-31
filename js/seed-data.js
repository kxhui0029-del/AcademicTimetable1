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

    // BITS Complete Curriculum - Year 1 to Year 4
    subjects: [
        // ========== YEAR 1 SEMESTER 1 ==========
        { code: 'BLHW 1762', name: 'Philosophy and Current Issues', credits: 2, lecturerId: null },
        { code: 'BLLW 1142', name: 'English for Academic Purposes', credits: 2, lecturerId: null },
        { code: 'BITP 1323', name: 'Database', credits: 3, lecturerId: null },
        { code: 'BITP 1113', name: 'Programming Technique', credits: 3, lecturerId: null },
        { code: 'BITS 1123', name: 'Computer Organisation and Architecture', credits: 3, lecturerId: null },
        { code: 'BITS 1313', name: 'Data Communication and Networking', credits: 3, lecturerId: null },

        // ========== YEAR 1 SEMESTER 2 ==========
        { code: 'BLHW 2792', name: 'Kursus Integriti Anti Rasuah', credits: 2, lecturerId: null },
        { code: 'BLHW 2772', name: 'Penghayatan Etika dan Peradaban', credits: 2, lecturerId: null },
        { code: 'BLHW 2752', name: 'Malaysian Culture', credits: 2, lecturerId: null },
        { code: 'BITS 1213', name: 'Operating System', credits: 3, lecturerId: null },
        { code: 'BITP 1223', name: 'System Analysis and Design', credits: 3, lecturerId: null },
        { code: 'BITI 1113', name: 'Artificial Intelligence', credits: 3, lecturerId: null },
        { code: 'BITP 1123', name: 'Data Structure and Algorithm', credits: 3, lecturerId: null },
        { code: 'BITI 1233', name: 'Discrete Structures', credits: 3, lecturerId: null },

        // ========== YEAR 2 SEMESTER 1 ==========
        { code: 'BITP 2223', name: 'Software Requirement and Design', credits: 3, lecturerId: null },
        { code: 'BITP 3113', name: 'Object-oriented Programming', credits: 3, lecturerId: null },
        { code: 'BITM 1213', name: 'Graphic Visualization and Computational Modelling', credits: 3, lecturerId: null },
        { code: 'BITP 2113', name: 'Algorithm Analysis', credits: 3, lecturerId: null },
        { code: 'BITU 2913', name: 'Workshop I', credits: 3, lecturerId: null },

        // ========== YEAR 2 SEMESTER 2 ==========
        { code: 'BLLW 2152', name: 'Academic Writing', credits: 2, lecturerId: null },
        { code: 'BTMW 4012', name: 'Technology Entrepreneurship', credits: 2, lecturerId: null },
        { code: 'BITP 3153', name: 'Platform-Based Development', credits: 3, lecturerId: null },
        { code: 'BITM 2313', name: 'Human Computer Interaction', credits: 3, lecturerId: null },
        { code: 'BITP 3253', name: 'Software Verification and Validation', credits: 3, lecturerId: null },
        { code: 'BITP 3173', name: 'Internet of Things Development', credits: 3, lecturerId: null },

        // ========== YEAR 3 SEMESTER 1 ==========
        { code: 'BLLW 3162', name: 'English for Professional Interaction', credits: 2, lecturerId: null },
        { code: 'BITP 3423', name: 'Special Topic in Software Engineering', credits: 3, lecturerId: null },
        { code: 'BITU 3923', name: 'Workshop II', credits: 3, lecturerId: null },
        { code: 'BITS 3423', name: 'Information Technology Security', credits: 3, lecturerId: null },
        { code: 'BITP 3463', name: 'Professional Practices in Computing', credits: 3, lecturerId: null },

        // ========== YEAR 3 SEMESTER 2 ==========
        { code: 'BITP 3143', name: 'Distributed and Parallel Application Development', credits: 3, lecturerId: null },
        { code: 'BITP 3453', name: 'Mobile Application Development', credits: 3, lecturerId: null },
        { code: 'BITP 3223', name: 'Software Project Management', credits: 3, lecturerId: null },
        { code: 'BITP 3163', name: 'Software Development and Operations', credits: 3, lecturerId: null },
        { code: 'BITU 3973', name: 'Final Year Project I', credits: 3, lecturerId: null },
        { code: 'BITU 3983', name: 'Final Year Project II', credits: 3, lecturerId: null },

        // ========== YEAR 4 ==========
        { code: 'BITU 3926', name: 'Industrial Training', credits: 6, lecturerId: null },
        { code: 'BITU 3946', name: 'Industrial Training Report', credits: 6, lecturerId: null },

        // ========== THIRD LANGUAGE ==========
        { code: 'BLLW 1212', name: 'Arabic 1', credits: 2, lecturerId: null },
        { code: 'BLLW 1222', name: 'Mandarin 1', credits: 2, lecturerId: null },
        { code: 'BLLW 1232', name: 'Japanese 1', credits: 2, lecturerId: null },
        { code: 'BLLW 1242', name: 'Korean 1', credits: 2, lecturerId: null },
        { code: 'BLLW 1252', name: 'German 1', credits: 2, lecturerId: null },

        // ========== FREE MODULES ==========
        { code: 'BITP 2323', name: 'Database Administration', credits: 3, lecturerId: null },
        { code: 'BITP 3233', name: 'Strategic Information System Planning', credits: 3, lecturerId: null },
        { code: 'BITP 3483', name: 'Geographic Information System', credits: 3, lecturerId: null },
        { code: 'BITS 2313', name: 'Local Area Network', credits: 3, lecturerId: null },
        { code: 'BITI 2213', name: 'Knowledge-Based System', credits: 3, lecturerId: null },
        { code: 'BITM 1123', name: 'Interactive Media Authoring', credits: 3, lecturerId: null },
        { code: 'BITM 2113', name: 'Web Application Development', credits: 3, lecturerId: null },
        { code: 'BITS 2573', name: 'Cloud Computing Foundation', credits: 3, lecturerId: null },
        { code: 'BITS 3343', name: 'Fiber Optic', credits: 3, lecturerId: null }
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

    // Classes with student counts - BITS has 17 kelas from Year 1-3
    classes: [
        // ========== BITS CLASSES (17 total) ==========
        // BITS Year 1 (7 classes)
        { id: 'bits-1-s1g1', name: 'S1G1', courseId: 'c2', year: 1, studentCount: 40 },
        { id: 'bits-1-s1g2', name: 'S1G2', courseId: 'c2', year: 1, studentCount: 38 },
        { id: 'bits-1-s2g1', name: 'S2G1', courseId: 'c2', year: 1, studentCount: 42 },
        { id: 'bits-1-s2g2', name: 'S2G2', courseId: 'c2', year: 1, studentCount: 35 },
        { id: 'bits-1-s3g1', name: 'S3G1', courseId: 'c2', year: 1, studentCount: 36 },
        { id: 'bits-1-s3g2', name: 'S3G2', courseId: 'c2', year: 1, studentCount: 33 },
        { id: 'bits-1-s3g1de', name: 'S3G1-DE', courseId: 'c2', year: 1, studentCount: 28 },
        // BITS Year 2 (6 classes)
        { id: 'bits-2-s1g1', name: 'S1G1', courseId: 'c2', year: 2, studentCount: 38 },
        { id: 'bits-2-s1g2', name: 'S1G2', courseId: 'c2', year: 2, studentCount: 35 },
        { id: 'bits-2-s2g1', name: 'S2G1', courseId: 'c2', year: 2, studentCount: 40 },
        { id: 'bits-2-s2g2', name: 'S2G2', courseId: 'c2', year: 2, studentCount: 32 },
        { id: 'bits-2-s3g1', name: 'S3G1', courseId: 'c2', year: 2, studentCount: 30 },
        { id: 'bits-2-s3g1de', name: 'S3G1-DE', courseId: 'c2', year: 2, studentCount: 25 },
        // BITS Year 3 (4 classes)
        { id: 'bits-3-s1g1', name: 'S1G1', courseId: 'c2', year: 3, studentCount: 35 },
        { id: 'bits-3-s1g2', name: 'S1G2', courseId: 'c2', year: 3, studentCount: 32 },
        { id: 'bits-3-s2g1', name: 'S2G1', courseId: 'c2', year: 3, studentCount: 28 },
        { id: 'bits-3-s2g1de', name: 'S2G1-DE', courseId: 'c2', year: 3, studentCount: 22 },

        // ========== OTHER COURSES (Sample - to be updated later) ==========
        // BITP Sample
        { id: 'bitp-1-s1g1', name: 'S1G1', courseId: 'c1', year: 1, studentCount: 35 },
        // BITD Sample
        { id: 'bitd-1-s1g1', name: 'S1G1', courseId: 'c3', year: 1, studentCount: 30 },
        // BITM Sample
        { id: 'bitm-1-s1g1', name: 'S1G1', courseId: 'c4', year: 1, studentCount: 25 },
        // BITE Sample
        { id: 'bite-1-s1g1', name: 'S1G1', courseId: 'c5', year: 1, studentCount: 20 }
    ],

    // Class-Subject Enrollments (bilangan pelajar per subject dengan lecturer)
    classSubjects: [
        // ========== BITS Year 1 Sem 1 - S1G1 (from curriculum) ==========
        { id: 'cs1', classId: 'bits-1-s1g1', subjectCode: 'BITS 1123', lecturerId: 'L003', studentCount: 40 }, // Computer Org
        { id: 'cs2', classId: 'bits-1-s1g1', subjectCode: 'BITS 1313', lecturerId: 'L010', studentCount: 38 }, // Data Comm
        { id: 'cs3', classId: 'bits-1-s1g1', subjectCode: 'BITP 1113', lecturerId: 'L018', studentCount: 40 }, // Programming
        { id: 'cs4', classId: 'bits-1-s1g1', subjectCode: 'BITP 1323', lecturerId: 'L029', studentCount: 38 }, // Database
        { id: 'cs5', classId: 'bits-1-s1g1', subjectCode: 'BLHW 1762', lecturerId: null, studentCount: 40 }, // Philosophy
        { id: 'cs6', classId: 'bits-1-s1g1', subjectCode: 'BLLW 1142', lecturerId: null, studentCount: 40 }, // English
        // ========== BITS Year 1 Sem 1 - S1G2 ==========
        { id: 'cs7', classId: 'bits-1-s1g2', subjectCode: 'BITS 1123', lecturerId: 'L003', studentCount: 38 },
        { id: 'cs8', classId: 'bits-1-s1g2', subjectCode: 'BITS 1313', lecturerId: 'L010', studentCount: 36 },
        { id: 'cs9', classId: 'bits-1-s1g2', subjectCode: 'BITP 1113', lecturerId: 'L018', studentCount: 38 },
        { id: 'cs10', classId: 'bits-1-s1g2', subjectCode: 'BITP 1323', lecturerId: 'L029', studentCount: 36 },
        // ========== BITS Year 1 S3G1-DE (Direct Entry - Year 2 subjects) ==========
        { id: 'cs11', classId: 'bits-1-s3g1de', subjectCode: 'BITP 2113', lecturerId: 'L021', studentCount: 25 }, // Algorithm
        { id: 'cs12', classId: 'bits-1-s3g1de', subjectCode: 'BITP 3113', lecturerId: 'L006', studentCount: 28 }, // OOP
        { id: 'cs13', classId: 'bits-1-s3g1de', subjectCode: 'BITM 1213', lecturerId: 'L025', studentCount: 28 }, // Graphics
        // ========== BITS Year 2 Sem 1 - S1G1 ==========
        { id: 'cs14', classId: 'bits-2-s1g1', subjectCode: 'BITP 2113', lecturerId: 'L021', studentCount: 35 },
        { id: 'cs15', classId: 'bits-2-s1g1', subjectCode: 'BITP 2223', lecturerId: 'L025', studentCount: 38 },
        { id: 'cs16', classId: 'bits-2-s1g1', subjectCode: 'BITP 3113', lecturerId: 'L006', studentCount: 35 },
        // ========== BITS Year 3 Sem 1 - S1G1 ==========
        { id: 'cs17', classId: 'bits-3-s1g1', subjectCode: 'BITP 3423', lecturerId: 'L010', studentCount: 30 },
        { id: 'cs18', classId: 'bits-3-s1g1', subjectCode: 'BITS 3423', lecturerId: 'L003', studentCount: 35 },
        { id: 'cs19', classId: 'bits-3-s1g1', subjectCode: 'BITP 3463', lecturerId: 'L018', studentCount: 32 }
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
