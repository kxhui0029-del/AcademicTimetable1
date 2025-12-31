<?php
/* ===============================
   API: Subjects
   CRUD operations for subject table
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
            $code = $_GET['code'] ?? null;

            if ($id) {
                $stmt = $conn->prepare("SELECT * FROM subject WHERE SubjectId = ?");
                $stmt->bind_param("i", $id);
                $stmt->execute();
                $result = $stmt->get_result();
                $subject = $result->fetch_assoc();

                echo json_encode(['success' => true, 'data' => $subject]);
            } else if ($code) {
                $stmt = $conn->prepare("SELECT * FROM subject WHERE subject_code = ?");
                $stmt->bind_param("s", $code);
                $stmt->execute();
                $result = $stmt->get_result();
                $subject = $result->fetch_assoc();

                echo json_encode(['success' => true, 'data' => $subject]);
            } else {
                $result = $conn->query("SELECT * FROM subject ORDER BY subject_code");
                $subjects = [];
                while ($row = $result->fetch_assoc()) {
                    $subjects[] = $row;
                }
                echo json_encode(['success' => true, 'data' => $subjects]);
            }
            break;

        case 'POST':
            $data = json_decode(file_get_contents('php://input'), true);

            $stmt = $conn->prepare("INSERT INTO subject (subject_code, subject_name, credits) VALUES (?, ?, ?)");
            $stmt->bind_param("ssi", $data['subject_code'], $data['subject_name'], $data['credits']);

            if ($stmt->execute()) {
                echo json_encode(['success' => true, 'id' => $conn->insert_id, 'message' => 'Subject added']);
            } else {
                throw new Exception($stmt->error);
            }
            break;

        case 'PUT':
            $data = json_decode(file_get_contents('php://input'), true);

            $stmt = $conn->prepare("UPDATE subject SET subject_code = ?, subject_name = ?, credits = ? WHERE SubjectId = ?");
            $stmt->bind_param("ssii", $data['subject_code'], $data['subject_name'], $data['credits'], $data['id']);

            if ($stmt->execute()) {
                echo json_encode(['success' => true, 'message' => 'Subject updated']);
            } else {
                throw new Exception($stmt->error);
            }
            break;

        case 'DELETE':
            $id = $_GET['id'] ?? null;

            if (!$id) {
                throw new Exception('Subject ID required');
            }

            $stmt = $conn->prepare("DELETE FROM subject WHERE SubjectId = ?");
            $stmt->bind_param("i", $id);

            if ($stmt->execute()) {
                echo json_encode(['success' => true, 'message' => 'Subject deleted']);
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