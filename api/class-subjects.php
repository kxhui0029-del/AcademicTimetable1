<?php
/* ===============================
   API: Class Subjects
   CRUD operations for class_subject table
   (Subject enrollment per class with lecturer)
================================ */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once '../Controller/dbConnection.php';

$method = $_SERVER['REQUEST_METHOD'];

try {
    switch ($method) {
        case 'GET':
            $id = $_GET['id'] ?? null;
            $classId = $_GET['classId'] ?? null;

            if ($id) {
                // Get single class-subject
                $stmt = $conn->prepare("
                    SELECT cs.*, s.subject_code, s.subject_name, s.credits,
                           u.User_Name as lecturer_name, st.staff_Id as lecturer_staffId
                    FROM class_subject cs
                    JOIN subject s ON cs.SubjectId = s.SubjectId
                    LEFT JOIN lecturer l ON cs.LecturerId = l.LecturerId
                    LEFT JOIN user u ON l.UserId = u.UserId
                    LEFT JOIN staff st ON l.staff_Id = st.staff_Id
                    WHERE cs.ClassSubjectId = ?
                ");
                $stmt->bind_param("i", $id);
                $stmt->execute();
                $result = $stmt->get_result();
                $data = $result->fetch_assoc();

                echo json_encode(['success' => true, 'data' => $data]);
            } else if ($classId) {
                // Get all subjects for a class
                $stmt = $conn->prepare("
                    SELECT cs.*, s.subject_code, s.subject_name, s.credits,
                           u.User_Name as lecturer_name, st.staff_Id as lecturer_staffId
                    FROM class_subject cs
                    JOIN subject s ON cs.SubjectId = s.SubjectId
                    LEFT JOIN lecturer l ON cs.LecturerId = l.LecturerId
                    LEFT JOIN user u ON l.UserId = u.UserId
                    LEFT JOIN staff st ON l.staff_Id = st.staff_Id
                    WHERE cs.ClassId = ?
                    ORDER BY s.subject_code
                ");
                $stmt->bind_param("i", $classId);
                $stmt->execute();
                $result = $stmt->get_result();
                $subjects = [];
                while ($row = $result->fetch_assoc()) {
                    $subjects[] = $row;
                }
                echo json_encode(['success' => true, 'data' => $subjects]);
            } else {
                // Get all
                $result = $conn->query("
                    SELECT cs.*, s.subject_code, s.subject_name, s.credits,
                           c.class_name, c.year,
                           u.User_Name as lecturer_name, st.staff_Id as lecturer_staffId
                    FROM class_subject cs
                    JOIN subject s ON cs.SubjectId = s.SubjectId
                    JOIN class c ON cs.ClassId = c.ClassId
                    LEFT JOIN lecturer l ON cs.LecturerId = l.LecturerId
                    LEFT JOIN user u ON l.UserId = u.UserId
                    LEFT JOIN staff st ON l.staff_Id = st.staff_Id
                    ORDER BY c.year, c.class_name, s.subject_code
                ");
                $subjects = [];
                while ($row = $result->fetch_assoc()) {
                    $subjects[] = $row;
                }
                echo json_encode(['success' => true, 'data' => $subjects]);
            }
            break;

        case 'POST':
            $data = json_decode(file_get_contents('php://input'), true);

            // Get SubjectId from subject_code if provided
            $subjectId = $data['SubjectId'] ?? null;
            if (!$subjectId && isset($data['subject_code'])) {
                $stmt = $conn->prepare("SELECT SubjectId FROM subject WHERE subject_code = ?");
                $stmt->bind_param("s", $data['subject_code']);
                $stmt->execute();
                $result = $stmt->get_result();
                $row = $result->fetch_assoc();
                $subjectId = $row ? $row['SubjectId'] : null;
            }

            // Get LecturerId from staff_Id if provided
            $lecturerId = $data['LecturerId'] ?? null;
            if (!$lecturerId && isset($data['lecturer_staffId'])) {
                $stmt = $conn->prepare("SELECT LecturerId FROM lecturer WHERE staff_Id = ?");
                $stmt->bind_param("s", $data['lecturer_staffId']);
                $stmt->execute();
                $result = $stmt->get_result();
                $row = $result->fetch_assoc();
                $lecturerId = $row ? $row['LecturerId'] : null;
            }

            $stmt = $conn->prepare("INSERT INTO class_subject (ClassId, SubjectId, LecturerId, student_count) VALUES (?, ?, ?, ?)");
            $stmt->bind_param("iiii", $data['ClassId'], $subjectId, $lecturerId, $data['student_count']);

            if ($stmt->execute()) {
                echo json_encode(['success' => true, 'id' => $conn->insert_id, 'message' => 'Subject enrolled']);
            } else {
                throw new Exception($stmt->error);
            }
            break;

        case 'PUT':
            $data = json_decode(file_get_contents('php://input'), true);

            // Get LecturerId from staff_Id if provided
            $lecturerId = $data['LecturerId'] ?? null;
            if (!$lecturerId && isset($data['lecturer_staffId'])) {
                $stmt = $conn->prepare("SELECT LecturerId FROM lecturer WHERE staff_Id = ?");
                $stmt->bind_param("s", $data['lecturer_staffId']);
                $stmt->execute();
                $result = $stmt->get_result();
                $row = $result->fetch_assoc();
                $lecturerId = $row ? $row['LecturerId'] : null;
            }

            $stmt = $conn->prepare("UPDATE class_subject SET LecturerId = ?, student_count = ? WHERE ClassSubjectId = ?");
            $stmt->bind_param("iii", $lecturerId, $data['student_count'], $data['id']);

            if ($stmt->execute()) {
                echo json_encode(['success' => true, 'message' => 'Enrollment updated']);
            } else {
                throw new Exception($stmt->error);
            }
            break;

        case 'DELETE':
            $id = $_GET['id'] ?? null;

            if (!$id) {
                throw new Exception('ClassSubject ID required');
            }

            $stmt = $conn->prepare("DELETE FROM class_subject WHERE ClassSubjectId = ?");
            $stmt->bind_param("i", $id);

            if ($stmt->execute()) {
                echo json_encode(['success' => true, 'message' => 'Subject removed from class']);
            } else {
                throw new Exception($stmt->error);
            }
            break;

        default:
            http_response_code(405);
            echo json_encode(['success' => false, 'error' => 'Method not allowed']);
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => $e->getMessage()]);
}

$conn->close();
?>