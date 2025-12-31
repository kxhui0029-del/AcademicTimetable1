-- ===============================
-- BITS TIMETABLE COMPLETE DATA IMPORT
-- Semester 1 Session 2025/2026
-- ===============================

USE `academic_timetable`;

-- =====================
-- ROOMS FROM TIMETABLE
-- =====================
INSERT IGNORE INTO `room` (`room_name`, `capacity`, `room_type`, `building`, `facilities`) VALUES
-- Dewan Kuliah (DK)
('DK 1 BPA', 150, 'Lecture Hall', 'BPA', 'Projector, AC, Sound System'),
('DK 4 BPA', 150, 'Lecture Hall', 'BPA', 'Projector, AC, Sound System'),
('DK 6 BPA', 150, 'Lecture Hall', 'BPA', 'Projector, AC, Sound System'),
('DK 7 BPA', 150, 'Lecture Hall', 'BPA', 'Projector, AC, Sound System'),
('DK 8 BPA', 150, 'Lecture Hall', 'BPA', 'Projector, AC, Sound System'),
-- Bilik Kuliah (BK)
('BK 1', 50, 'Classroom', 'FTMK', 'Projector, Whiteboard'),
('BK 2', 50, 'Classroom', 'FTMK', 'Projector, Whiteboard'),
('BK 3', 50, 'Classroom', 'FTMK', 'Projector, Whiteboard'),
('BK 4', 50, 'Classroom', 'FTMK', 'Projector, Whiteboard'),
('BK 5', 50, 'Classroom', 'FTMK', 'Projector, Whiteboard'),
('BK 6', 50, 'Classroom', 'FTMK', 'Projector, Whiteboard'),
('BK 7', 50, 'Classroom', 'FTMK', 'Projector, Whiteboard'),
('BK 13', 50, 'Classroom', 'FTMK', 'Projector, Whiteboard'),
('BK 14', 50, 'Classroom', 'FTMK', 'Projector, Whiteboard'),
('BK1 PPS', 50, 'Classroom', 'PPS', 'Projector, Whiteboard'),
('BK3 PPS', 50, 'Classroom', 'PPS', 'Projector, Whiteboard'),
('BK1 PPB', 50, 'Classroom', 'PPB', 'Projector, Whiteboard'),
('BK4 PPB', 50, 'Classroom', 'PPB', 'Projector, Whiteboard'),
('BK5 PPB', 50, 'Classroom', 'PPB', 'Projector, Whiteboard'),
('MB1 PPB', 50, 'Classroom', 'PPB', 'Projector, Whiteboard'),
('BT PLH', 50, 'Classroom', 'PLH', 'Projector, Whiteboard'),
-- Labs
('MKP 1', 40, 'Computer Lab', 'FTMK', 'Computers, Projector'),
('MKP 2', 40, 'Computer Lab', 'FTMK', 'Computers, Projector'),
('MKP 3', 40, 'Computer Lab', 'FTMK', 'Computers, Projector'),
('MPD 1', 40, 'Computer Lab', 'FTMK', 'Database Lab'),
('MPD 2', 40, 'Computer Lab', 'FTMK', 'Database Lab'),
('MPD 3', 40, 'Computer Lab', 'FTMK', 'Database Lab'),
('MP 1', 40, 'Computer Lab', 'FTMK', 'Programming Lab'),
('MP 2', 40, 'Computer Lab', 'FTMK', 'Programming Lab'),
('MP 3', 40, 'Computer Lab', 'FTMK', 'Programming Lab'),
('MP 4', 40, 'Computer Lab', 'FTMK', 'Programming Lab'),
('MM1', 40, 'Multimedia Lab', 'FTMK', 'Multimedia Equipment'),
('MM2', 40, 'Multimedia Lab', 'FTMK', 'Multimedia Equipment'),
('MM3', 40, 'Multimedia Lab', 'FTMK', 'Multimedia Equipment'),
('MSP', 40, 'Computer Lab', 'FTMK', 'System Programming'),
('MR1', 40, 'Network Lab', 'FTMK', 'Networking Equipment'),
('MR2', 40, 'Network Lab', 'FTMK', 'Networking Equipment'),
('AI2', 40, 'AI Lab', 'FTMK', 'AI Equipment'),
('SVR', 40, 'Server Lab', 'FTMK', 'Server Equipment'),
('MVR', 40, 'VR Lab', 'FTMK', 'VR Equipment');

-- =====================
-- LECTURERS FROM TIMETABLE
-- =====================
INSERT IGNORE INTO `user` (`User_Name`, `User_Email`, `User_Password`, `User_Role`) VALUES
-- From timetable - New lecturers
('Dr. Aslinda Hassan', 'aslinda@utem.edu.my', 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', 'Staff'),
('Ts. Maslita Abdul Aziz', 'maslita@utem.edu.my', 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', 'Staff'),
('PM Dr. Asmala Ahmad', 'asmala@utem.edu.my', 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', 'Staff'),
('En. Ariff Idris', 'ariff@utem.edu.my', 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', 'Staff'),
('En. Syahrul Afzal', 'syahrul@utem.edu.my', 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', 'Staff'),
('Dr. Akmal Nizam', 'akmal@utem.edu.my', 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', 'Staff'),
('Dr. Zahriah Othman', 'zahriah@utem.edu.my', 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', 'Staff'),
('En. Radzi Ambar', 'radzi@utem.edu.my', 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', 'Staff'),
('Prof. Dr. Sanusi Azmi', 'sanusi@utem.edu.my', 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', 'Staff'),
('Dr. Syahida Mohtar', 'syahida@utem.edu.my', 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', 'Staff'),
('Dr. Ummi Rabaah Hashim', 'ummirabaah@utem.edu.my', 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', 'Staff'),
('Dr. Hannan Abdul Aziz', 'hannan@utem.edu.my', 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', 'Staff'),
('Dr. Intan Ermahani', 'intanermahani@utem.edu.my', 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', 'Staff'),
('Ts. Hidayah Rahmalan', 'hidayah@utem.edu.my', 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', 'Staff'),
('En. Helmy Hazmi', 'helmy@utem.edu.my', 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', 'Staff'),
('En. Faiq Khalid', 'faiq@utem.edu.my', 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', 'Staff'),
('Dr. Abd Karim Mohamad', 'abdkarim@utem.edu.my', 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', 'Staff'),
('Dr. Raja Rina Raja Ikram', 'rajarina@utem.edu.my', 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', 'Staff'),
('PM Dr. Mailasan Jayakrishnan', 'mailasan@utem.edu.my', 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', 'Staff'),
('Dr. Safiza Suhana', 'safiza@utem.edu.my', 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', 'Staff'),
('Dr. Norashikin Ahmad', 'norashikin@utem.edu.my', 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', 'Staff'),
('Prof. Dr. Faaizah Shahbodin', 'faaizah@utem.edu.my', 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', 'Staff'),
('Dr. Hariz Naim', 'hariz@utem.edu.my', 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', 'Staff'),
('En. Faheem Mohd Ezani', 'faheem@utem.edu.my', 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', 'Staff'),
('PM Dr. Hafiz Abas', 'hafiz@utem.edu.my', 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', 'Staff'),
('Prof. Dr. Khanapi Abd Ghani', 'khanapi@utem.edu.my', 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', 'Staff'),
('Ts. Syariffanor Hisham', 'syariffanor@utem.edu.my', 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', 'Staff'),
('Dr. Che Ku Nurul Hasmiza', 'cheku@utem.edu.my', 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', 'Staff'),
('Dr. Emaliana Kasmuri', 'emaliana@utem.edu.my', 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', 'Staff'),
('En. Huzaifah Ishak', 'huzaifah@utem.edu.my', 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', 'Staff'),
('Dr. Fairuz Abdullah', 'fairuz@utem.edu.my', 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', 'Staff'),
('Dr. Tarmizi Adam', 'tarmizi@utem.edu.my', 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', 'Staff'),
('En. Amirul Hakim', 'amirulhakim@utem.edu.my', 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', 'Staff'),
('PM Dr. Zuraida Abal Abas', 'zuraida@utem.edu.my', 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', 'Staff'),
('Dr. Akhtar Hussain', 'akhtar@utem.edu.my', 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', 'Staff'),
('Dr. Anidah Robani', 'anidah@utem.edu.my', 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', 'Staff'),
('Dr. Azilah Muda', 'azilah@utem.edu.my', 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', 'Staff'),
('Ts. Fathin Nabilla Md Leza', 'fathinnabilla@utem.edu.my', 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', 'Staff'),
('Dr. Syukor Abd Razak', 'syukor@utem.edu.my', 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3', 'Staff');

-- Create staff records for all new users
INSERT IGNORE INTO `staff` (`UserId`, `staff_Id`, `staff_type`, `department`)
SELECT u.UserId, CONCAT('L', LPAD(u.UserId, 3, '0')), 'Lecturer', 'FTMK'
FROM `user` u
WHERE u.User_Role = 'Staff'
AND u.UserId NOT IN (SELECT UserId FROM staff);

-- Create lecturer records
INSERT IGNORE INTO `lecturer` (`UserId`, `staff_Id`)
SELECT s.UserId, s.staff_Id
FROM `staff` s
WHERE s.staff_type = 'Lecturer'
AND s.UserId NOT IN (SELECT UserId FROM lecturer);

-- =====================
-- ADDITIONAL SUBJECTS
-- =====================
INSERT IGNORE INTO `subject` (`subject_code`, `subject_name`, `credits`) VALUES
('BITI 1203', 'Fundamental Mathematics', 3),
('BITI 2233', 'Statistics and Probability', 3),
('BITI 1213', 'Linear Algebra and Discrete Mathematics', 3),
('BITP 2313', 'Database Design', 3),
('BITM 1113', 'Multimedia System', 3),
('BITP 3483', 'Geographic Information System', 3),
('BLHC 4032', 'Pemikiran Kritis & Kreatif', 2);

SELECT 'Timetable data imported successfully!' as Status,
       (SELECT COUNT(*) FROM room) as Rooms,
       (SELECT COUNT(*) FROM lecturer) as Lecturers,
       (SELECT COUNT(*) FROM subject) as Subjects;
