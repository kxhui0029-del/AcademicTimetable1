<?php
/* ===============================
   API: Classes
   CRUD operations for class table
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
            $courseId = $_GET['courseId'] ?? null;
            $year = $_GET['year'] ?? null;

            if ($id) {
                // Get single class
                $stmt = $conn->prepare("SELECT c.*, co.course_code, co.course_name 
                    FROM class c 
                    JOIN course co ON c.CourseId = co.CourseId 
                    WHERE c.ClassId = ?");
                $stmt->bind_param("i", $id);
                $stmt->execute();
                $result = $stmt->get_result();
                $class = $result->fetch_assoc();

                echo json_encode(['success' => true, 'data' => $class]);
            } else if ($courseId) {
                // Get classes by course
                $sql = "SELECT c.*, co.course_code, co.course_name 
                    FROM class c 
                    JOIN course co ON c.CourseId = co.CourseId 
                    WHERE c.CourseId = ?";
                if ($year) {
                    $sql .= " AND c.year = ?";
                    $stmt = $conn->prepare($sql . " ORDER BY c.year, c.class_name");
                    $stmt->bind_param("ii", $courseId, $year);
                } else {
                    $stmt = $conn->prepare($sql . " ORDER BY c.year, c.class_name");
                    $stmt->bind_param("i", $courseId);
                }
                $stmt->execute();
                $result = $stmt->get_result();
                $classes = [];
                while ($row = $result->fetch_assoc()) {
                    $classes[] = $row;
                }
                echo json_encode(['success' => true, 'data' => $classes]);
            } else {
                // Get all classes
                $result = $conn->query("SELECT c.*, co.course_code, co.course_name 
                    FROM class c 
                    JOIN course co ON c.CourseId = co.CourseId 
                    ORDER BY co.course_code, c.year, c.class_name");
                $classes = [];
                while ($row = $result->fetch_assoc()) {
                    $classes[] = $row;
                }
                echo json_encode(['success' => true, 'data' => $classes]);
            }
            break;

        case 'POST':
            $data = json_decode(file_get_contents('php://input'), true);

            $stmt = $conn->prepare("INSERT INTO class (class_name, CourseId, year, student_count) VALUES (?, ?, ?, ?)");
            $stmt->bind_param("siii", $data['class_name'], $data['CourseId'], $data['year'], $data['student_count']);

            if ($stmt->execute()) {
                echo json_encode(['success' => true, 'id' => $conn->insert_id, 'message' => 'Class added']);
            } else {
                throw new Exception($stmt->error);
            }
            break;

        case 'PUT':
            $data = json_decode(file_get_contents('php://input'), true);

            $stmt = $conn->prepare("UPDATE class SET class_name = ?, CourseId = ?, year = ?, student_count = ? WHERE ClassId = ?");
            $stmt->bind_param("siiii", $data['class_name'], $data['CourseId'], $data['year'], $data['student_count'], $data['id']);

            if ($stmt->execute()) {
                echo json_encode(['success' => true, 'message' => 'Class updated']);
            } else {
                throw new Exception($stmt->error);
            }
            break;

        case 'DELETE':
            $id = $_GET['id'] ?? null;

            if (!$id) {
                throw new Exception('Class ID required');
            }

            $stmt = $conn->prepare("DELETE FROM class WHERE ClassId = ?");
            $stmt->bind_param("i", $id);

            if ($stmt->execute()) {
                echo json_encode(['success' => true, 'message' => 'Class deleted']);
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