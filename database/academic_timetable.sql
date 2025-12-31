-- ===============================
-- Database: academic_timetable
-- Project: Intelligent Scheduling Assistants (ISA)
-- For: MAMP MySQL 8.0
-- ===============================

-- Create Database
CREATE DATABASE IF NOT EXISTS `academic_timetable`;
USE `academic_timetable`;

-- ===============================
-- Table: user
-- ===============================
CREATE TABLE IF NOT EXISTS `user` (
    `UserId` INT AUTO_INCREMENT PRIMARY KEY,
    `User_Name` VARCHAR(100) NOT NULL,
    `User_Email` VARCHAR(100) NOT NULL UNIQUE,
    `User_Password` VARCHAR(255) NOT NULL,
    `User_Role` ENUM('Student', 'Staff') NOT NULL,
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ===============================
-- Table: staff
-- ===============================
CREATE TABLE IF NOT EXISTS `staff` (
    `StaffId` INT AUTO_INCREMENT PRIMARY KEY,
    `UserId` INT NOT NULL,
    `staff_Id` VARCHAR(20) NOT NULL UNIQUE,
    `staff_type` ENUM('Admin', 'Lecturer', 'Lab Staff') NOT NULL,
    `phone` VARCHAR(20),
    `department` VARCHAR(50) DEFAULT 'FTMK',
    FOREIGN KEY (`UserId`) REFERENCES `user`(`UserId`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ===============================
-- Table: student
-- ===============================
CREATE TABLE IF NOT EXISTS `student` (
    `StudentId` INT AUTO_INCREMENT PRIMARY KEY,
    `UserId` INT NOT NULL,
    `Matric_Num` VARCHAR(20) NOT NULL UNIQUE,
    `program` VARCHAR(100),
    `year` INT DEFAULT 1,
    `phone` VARCHAR(20),
    FOREIGN KEY (`UserId`) REFERENCES `user`(`UserId`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ===============================
-- Table: admin
-- ===============================
CREATE TABLE IF NOT EXISTS `admin` (
    `AdminId` INT AUTO_INCREMENT PRIMARY KEY,
    `UserId` INT NOT NULL,
    FOREIGN KEY (`UserId`) REFERENCES `user`(`UserId`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ===============================
-- Table: lecturer
-- ===============================
CREATE TABLE IF NOT EXISTS `lecturer` (
    `LecturerId` INT AUTO_INCREMENT PRIMARY KEY,
    `UserId` INT NOT NULL,
    `staff_Id` VARCHAR(20),
    FOREIGN KEY (`UserId`) REFERENCES `user`(`UserId`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ===============================
-- Table: lab_staff
-- ===============================
CREATE TABLE IF NOT EXISTS `lab_staff` (
    `LabStaffId` INT AUTO_INCREMENT PRIMARY KEY,
    `UserId` INT NOT NULL,
    FOREIGN KEY (`UserId`) REFERENCES `user`(`UserId`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ===============================
-- Table: room
-- ===============================
CREATE TABLE IF NOT EXISTS `room` (
    `RoomId` INT AUTO_INCREMENT PRIMARY KEY,
    `room_name` VARCHAR(50) NOT NULL,
    `capacity` INT DEFAULT 30,
    `room_type` VARCHAR(50),
    `building` VARCHAR(50),
    `facilities` TEXT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ===============================
-- Table: subject
-- ===============================
CREATE TABLE IF NOT EXISTS `subject` (
    `SubjectId` INT AUTO_INCREMENT PRIMARY KEY,
    `subject_code` VARCHAR(20) NOT NULL UNIQUE,
    `subject_name` VARCHAR(200) NOT NULL,
    `credits` INT DEFAULT 3,
    `LecturerId` INT,
    FOREIGN KEY (`LecturerId`) REFERENCES `lecturer`(`LecturerId`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ===============================
-- Table: timeslot
-- ===============================
CREATE TABLE IF NOT EXISTS `timeslot` (
    `TimeslotId` INT AUTO_INCREMENT PRIMARY KEY,
    `day` ENUM('Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday') NOT NULL,
    `start_time` TIME NOT NULL,
    `end_time` TIME NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ===============================
-- Table: timetable
-- ===============================
CREATE TABLE IF NOT EXISTS `timetable` (
    `TimetableId` INT AUTO_INCREMENT PRIMARY KEY,
    `SubjectId` INT NOT NULL,
    `LecturerId` INT,
    `RoomId` INT,
    `TimeslotId` INT,
    `session_type` ENUM('Lecture', 'Tutorial', 'Lab') DEFAULT 'Lecture',
    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (`SubjectId`) REFERENCES `subject`(`SubjectId`) ON DELETE CASCADE,
    FOREIGN KEY (`LecturerId`) REFERENCES `lecturer`(`LecturerId`) ON DELETE SET NULL,
    FOREIGN KEY (`RoomId`) REFERENCES `room`(`RoomId`) ON DELETE SET NULL,
    FOREIGN KEY (`TimeslotId`) REFERENCES `timeslot`(`TimeslotId`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ===============================
-- Table: student_enrollment
-- ===============================
CREATE TABLE IF NOT EXISTS `student_enrollment` (
    `EnrollmentId` INT AUTO_INCREMENT PRIMARY KEY,
    `StudentId` INT NOT NULL,
    `SubjectId` INT NOT NULL,
    `semester` VARCHAR(20),
    `enrolled_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (`StudentId`) REFERENCES `student`(`StudentId`) ON DELETE CASCADE,
    FOREIGN KEY (`SubjectId`) REFERENCES `subject`(`SubjectId`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ===============================
-- Table: course (Program/Kursus)
-- ===============================
CREATE TABLE IF NOT EXISTS `course` (
    `CourseId` INT AUTO_INCREMENT PRIMARY KEY,
    `course_code` VARCHAR(20) NOT NULL UNIQUE,
    `course_name` VARCHAR(200) NOT NULL,
    `faculty` VARCHAR(50) DEFAULT 'FTMK'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ===============================
-- Table: class (Kelas dalam setiap tahun)
-- ===============================
CREATE TABLE IF NOT EXISTS `class` (
    `ClassId` INT AUTO_INCREMENT PRIMARY KEY,
    `class_name` VARCHAR(50) NOT NULL,
    `CourseId` INT NOT NULL,
    `year` INT DEFAULT 1,
    `student_count` INT DEFAULT 0,
    FOREIGN KEY (`CourseId`) REFERENCES `course`(`CourseId`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ===============================
-- Table: class_subject (Subject enrollment per class with lecturer)
-- ===============================
CREATE TABLE IF NOT EXISTS `class_subject` (
    `ClassSubjectId` INT AUTO_INCREMENT PRIMARY KEY,
    `ClassId` INT NOT NULL,
    `SubjectId` INT NOT NULL,
    `LecturerId` INT,
    `student_count` INT DEFAULT 0,
    FOREIGN KEY (`ClassId`) REFERENCES `class`(`ClassId`) ON DELETE CASCADE,
    FOREIGN KEY (`SubjectId`) REFERENCES `subject`(`SubjectId`) ON DELETE CASCADE,
    FOREIGN KEY (`LecturerId`) REFERENCES `lecturer`(`LecturerId`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;


-- ===============================
-- SEED DATA
-- ===============================

-- Insert Demo Users (password hashed with SHA256)
-- admin123 = 240be518fabd2724ddb6f04eeb9d5b2d5a5a21e6a4ebe893a2c53d26f43b7e0a
-- lecturer123 = 9c7d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0a9b8c7
-- student123 = 5994471abb01112afcc18159f6cc74b4f511b99806da59b3caf5a9c173cacfc5

INSERT IGNORE INTO `user` (`User_Name`, `User_Email`, `User_Password`, `User_Role`) VALUES
('Admin FTMK', 'admin@utem.edu.my', '240be518fabd2724ddb6f04eeb9d5b2d5a5a21e6a4ebe893a2c53d26f43b7e0a', 'Staff'),
('Ahmad bin Abdullah', 'student@utem.edu.my', '5994471abb01112afcc18159f6cc74b4f511b99806da59b3caf5a9c173cacfc5', 'Student');

-- Insert Staff (Admin)
INSERT IGNORE INTO `staff` (`UserId`, `staff_Id`, `staff_type`, `department`) VALUES
(1, 'ADM001', 'Admin', 'FTMK');

-- Insert Admin
INSERT IGNORE INTO `admin` (`UserId`) VALUES (1);

-- Insert Student
INSERT IGNORE INTO `student` (`UserId`, `Matric_Num`, `program`, `year`) VALUES
(2, 'B022210001', 'BITM - Teknologi Maklumat', 1);

-- Insert Lecturers (as users first, then as staff and lecturers)
INSERT IGNORE INTO `user` (`User_Name`, `User_Email`, `User_Password`, `User_Role`) VALUES
('Mohd Hariz Naim', 'mohdhariz@utem.edu.my', 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', 'Staff'),
('Muhammad Faheem bin Mohd Ezani', 'faheem@utem.edu.my', 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', 'Staff'),
('Nurul Akmar Emran, Prof. Madya, Ts., Dr.', 'nurulakmar@utem.edu.my', 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', 'Staff'),
('Hidayah bt. Rahmanan, Ts.', 'hidayah@utem.edu.my', 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', 'Staff'),
('Norashikin bt. Ahmad, Ts, Dr.', 'norashikin@utem.edu.my', 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', 'Staff'),
('Nurul Izrin Md Saleh, Dr.', 'nurulizrin@utem.edu.my', 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', 'Staff'),
('Noor Azilah Muda', 'noorazilah@utem.edu.my', 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', 'Staff'),
('Noraswaliza bt. Abdullah, Ts, Dr.', 'noraswaliza@utem.edu.my', 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', 'Staff'),
('Syahida Mohtar, Dr', 'syahida@utem.edu.my', 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', 'Staff'),
('Noorrezam Yusop, Dr.', 'noorrezam@utem.edu.my', 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', 'Staff');

-- Insert Staff records for lecturers
INSERT IGNORE INTO `staff` (`UserId`, `staff_Id`, `staff_type`, `phone`, `department`) VALUES
(3, 'L001', 'Lecturer', '06-2701234', 'FTMK'),
(4, 'L002', 'Lecturer', '06-2701235', 'FTMK'),
(5, 'L003', 'Lecturer', '06-2701236', 'FTMK'),
(6, 'L004', 'Lecturer', '06-2701237', 'FTMK'),
(7, 'L005', 'Lecturer', '06-2701238', 'FTMK'),
(8, 'L006', 'Lecturer', '06-2701239', 'FTMK'),
(9, 'L007', 'Lecturer', '06-2701240', 'FTMK'),
(10, 'L008', 'Lecturer', '06-2701241', 'FTMK'),
(11, 'L009', 'Lecturer', '06-2701242', 'FTMK'),
(12, 'L010', 'Lecturer', '06-2701243', 'FTMK');

-- Insert Lecturer records
INSERT IGNORE INTO `lecturer` (`UserId`, `staff_Id`) VALUES
(3, 'L001'),
(4, 'L002'),
(5, 'L003'),
(6, 'L004'),
(7, 'L005'),
(8, 'L006'),
(9, 'L007'),
(10, 'L008'),
(11, 'L009'),
(12, 'L010');

-- Insert Rooms
INSERT IGNORE INTO `room` (`room_name`, `capacity`, `room_type`, `building`, `facilities`) VALUES
('FTK-B1D1', 30, 'Lecture Hall', 'FTK', 'Projector, Whiteboard, AC'),
('FTK-B1D2', 30, 'Lecture Hall', 'FTK', 'Projector, Whiteboard, AC'),
('FTK-S1D1', 25, 'Tutorial Room', 'FTK', 'Whiteboard, AC'),
('FTK-S2D1', 25, 'Tutorial Room', 'FTK', 'Whiteboard, AC'),
('FTMK-LAB1', 40, 'Computer Lab', 'FTMK', 'Computers, Projector, AC'),
('FTMK-LAB2', 40, 'Computer Lab', 'FTMK', 'Computers, Projector, AC'),
('FTMK-LAB3', 35, 'Computer Lab', 'FTMK', 'Computers, Projector, AC'),
('FTMK-DK1', 100, 'Lecture Hall', 'FTMK', 'Projector, Sound System, AC'),
('FTMK-DK2', 100, 'Lecture Hall', 'FTMK', 'Projector, Sound System, AC'),
('FTMK-BK1', 50, 'Classroom', 'FTMK', 'Projector, Whiteboard, AC'),
('FTMK-BK2', 50, 'Classroom', 'FTMK', 'Projector, Whiteboard, AC');

-- Insert Complete BITS Curriculum Subjects
INSERT IGNORE INTO `subject` (`subject_code`, `subject_name`, `credits`) VALUES
-- Year 1 Sem 1
('BLHW 1762', 'Philosophy and Current Issues', 2),
('BLLW 1142', 'English for Academic Purposes', 2),
('BITP 1323', 'Database', 3),
('BITP 1113', 'Programming Technique', 3),
('BITS 1123', 'Computer Organisation and Architecture', 3),
('BITS 1313', 'Data Communication and Networking', 3),
-- Year 1 Sem 2
('BLHW 2792', 'Kursus Integriti Anti Rasuah', 2),
('BLHW 2772', 'Penghayatan Etika dan Peradaban', 2),
('BLHW 2752', 'Malaysian Culture', 2),
('BITS 1213', 'Operating System', 3),
('BITP 1223', 'System Analysis and Design', 3),
('BITI 1113', 'Artificial Intelligence', 3),
('BITP 1123', 'Data Structure and Algorithm', 3),
('BITI 1233', 'Discrete Structures', 3),
-- Year 2 Sem 1
('BITP 2223', 'Software Requirement and Design', 3),
('BITP 3113', 'Object-oriented Programming', 3),
('BITM 1213', 'Graphic Visualization and Computational Modelling', 3),
('BITP 2113', 'Algorithm Analysis', 3),
('BITU 2913', 'Workshop I', 3),
-- Year 2 Sem 2
('BLLW 2152', 'Academic Writing', 2),
('BTMW 4012', 'Technology Entrepreneurship', 2),
('BITP 3153', 'Platform-Based Development', 3),
('BITM 2313', 'Human Computer Interaction', 3),
('BITP 3253', 'Software Verification and Validation', 3),
('BITP 3173', 'Internet of Things Development', 3),
-- Year 3 Sem 1
('BLLW 3162', 'English for Professional Interaction', 2),
('BITP 3423', 'Special Topic in Software Engineering', 3),
('BITU 3923', 'Workshop II', 3),
('BITS 3423', 'Information Technology Security', 3),
('BITP 3463', 'Professional Practices in Computing', 3),
-- Year 3 Sem 2
('BITP 3143', 'Distributed and Parallel Application Development', 3),
('BITP 3453', 'Mobile Application Development', 3),
('BITP 3223', 'Software Project Management', 3),
('BITP 3163', 'Software Development and Operations', 3),
('BITU 3973', 'Final Year Project I', 3),
('BITU 3983', 'Final Year Project II', 3),
-- Year 4
('BITU 3926', 'Industrial Training', 6),
('BITU 3946', 'Industrial Training Report', 6),
-- Third Language
('BLLW 1212', 'Arabic 1', 2),
('BLLW 1222', 'Mandarin 1', 2),
('BLLW 1232', 'Japanese 1', 2),
('BLLW 1242', 'Korean 1', 2),
('BLLW 1252', 'German 1', 2),
-- Free Modules
('BITP 2323', 'Database Administration', 3),
('BITP 3233', 'Strategic Information System Planning', 3),
('BITS 2313', 'Local Area Network', 3),
('BITI 2213', 'Knowledge-Based System', 3),
('BITM 1123', 'Interactive Media Authoring', 3),
('BITM 2113', 'Web Application Development', 3),
('BITS 2573', 'Cloud Computing Foundation', 3),
('BITS 3343', 'Fiber Optic', 3);

-- Insert Timeslots
INSERT IGNORE INTO `timeslot` (`day`, `start_time`, `end_time`) VALUES
('Monday', '08:00:00', '09:00:00'),
('Monday', '09:00:00', '10:00:00'),
('Monday', '10:00:00', '11:00:00'),
('Monday', '11:00:00', '12:00:00'),
('Monday', '12:00:00', '13:00:00'),
('Monday', '14:00:00', '15:00:00'),
('Monday', '15:00:00', '16:00:00'),
('Monday', '16:00:00', '17:00:00'),
('Monday', '17:00:00', '18:00:00'),
('Tuesday', '08:00:00', '09:00:00'),
('Tuesday', '09:00:00', '10:00:00'),
('Tuesday', '10:00:00', '11:00:00'),
('Tuesday', '11:00:00', '12:00:00'),
('Tuesday', '12:00:00', '13:00:00'),
('Tuesday', '14:00:00', '15:00:00'),
('Tuesday', '15:00:00', '16:00:00'),
('Tuesday', '16:00:00', '17:00:00'),
('Tuesday', '17:00:00', '18:00:00'),
('Wednesday', '08:00:00', '09:00:00'),
('Wednesday', '09:00:00', '10:00:00'),
('Wednesday', '10:00:00', '11:00:00'),
('Wednesday', '11:00:00', '12:00:00'),
('Wednesday', '12:00:00', '13:00:00'),
('Wednesday', '14:00:00', '15:00:00'),
('Wednesday', '15:00:00', '16:00:00'),
('Wednesday', '16:00:00', '17:00:00'),
('Wednesday', '17:00:00', '18:00:00'),
('Thursday', '08:00:00', '09:00:00'),
('Thursday', '09:00:00', '10:00:00'),
('Thursday', '10:00:00', '11:00:00'),
('Thursday', '11:00:00', '12:00:00'),
('Thursday', '12:00:00', '13:00:00'),
('Thursday', '14:00:00', '15:00:00'),
('Thursday', '15:00:00', '16:00:00'),
('Thursday', '16:00:00', '17:00:00'),
('Thursday', '17:00:00', '18:00:00'),
('Friday', '08:00:00', '09:00:00'),
('Friday', '09:00:00', '10:00:00'),
('Friday', '10:00:00', '11:00:00'),
('Friday', '11:00:00', '12:00:00'),
('Friday', '12:00:00', '13:00:00'),
('Friday', '14:00:00', '15:00:00'),
('Friday', '15:00:00', '16:00:00'),
('Friday', '16:00:00', '17:00:00'),
('Friday', '17:00:00', '18:00:00');

-- Insert Courses
INSERT IGNORE INTO `course` (`course_code`, `course_name`, `faculty`) VALUES
('BITP', 'Teknologi Maklumat (Pengaturcaraan)', 'FTMK'),
('BITS', 'Teknologi Maklumat (Keselamatan)', 'FTMK'),
('BITD', 'Teknologi Maklumat (Sains Data)', 'FTMK'),
('BITM', 'Teknologi Maklumat (Multimedia)', 'FTMK'),
('BITE', 'Teknologi Maklumat (Pengkomputeran Perniagaan)', 'FTMK');

-- Insert BITS Classes (17 classes from Year 1-3)
INSERT IGNORE INTO `class` (`class_name`, `CourseId`, `year`, `student_count`) VALUES
-- BITS Year 1 (7 classes)
('S1G1', 2, 1, 40),
('S1G2', 2, 1, 38),
('S2G1', 2, 1, 42),
('S2G2', 2, 1, 35),
('S3G1', 2, 1, 36),
('S3G2', 2, 1, 33),
('S3G1-DE', 2, 1, 28),
-- BITS Year 2 (6 classes)
('S1G1', 2, 2, 38),
('S1G2', 2, 2, 35),
('S2G1', 2, 2, 40),
('S2G2', 2, 2, 32),
('S3G1', 2, 2, 30),
('S3G1-DE', 2, 2, 25),
-- BITS Year 3 (4 classes)
('S1G1', 2, 3, 35),
('S1G2', 2, 3, 32),
('S2G1', 2, 3, 28),
('S2G1-DE', 2, 3, 22);

-- ===============================
-- DONE!
-- ===============================
