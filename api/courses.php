<?php
/* ===============================
   API: Courses
   CRUD operations for courses table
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
            // Get all courses or single course
            $id = $_GET['id'] ?? null;

            if ($id) {
                $stmt = $conn->prepare("SELECT * FROM course WHERE CourseId = ?");
                $stmt->bind_param("i", $id);
                $stmt->execute();
                $result = $stmt->get_result();
                $course = $result->fetch_assoc();

                echo json_encode(['success' => true, 'data' => $course]);
            } else {
                $result = $conn->query("SELECT * FROM course ORDER BY course_code");
                $courses = [];
                while ($row = $result->fetch_assoc()) {
                    $courses[] = $row;
                }
                echo json_encode(['success' => true, 'data' => $courses]);
            }
            break;

        case 'POST':
            // Add new course
            $data = json_decode(file_get_contents('php://input'), true);

            $stmt = $conn->prepare("INSERT INTO course (course_code, course_name, faculty) VALUES (?, ?, ?)");
            $stmt->bind_param("sss", $data['course_code'], $data['course_name'], $data['faculty']);

            if ($stmt->execute()) {
                echo json_encode(['success' => true, 'id' => $conn->insert_id, 'message' => 'Course added']);
            } else {
                throw new Exception($stmt->error);
            }
            break;

        case 'PUT':
            // Update course
            $data = json_decode(file_get_contents('php://input'), true);

            $stmt = $conn->prepare("UPDATE course SET course_code = ?, course_name = ?, faculty = ? WHERE CourseId = ?");
            $stmt->bind_param("sssi", $data['course_code'], $data['course_name'], $data['faculty'], $data['id']);

            if ($stmt->execute()) {
                echo json_encode(['success' => true, 'message' => 'Course updated']);
            } else {
                throw new Exception($stmt->error);
            }
            break;

        case 'DELETE':
            // Delete course
            $id = $_GET['id'] ?? null;

            if (!$id) {
                throw new Exception('Course ID required');
            }

            $stmt = $conn->prepare("DELETE FROM course WHERE CourseId = ?");
            $stmt->bind_param("i", $id);

            if ($stmt->execute()) {
                echo json_encode(['success' => true, 'message' => 'Course deleted']);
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