<?php
/* ===============================
   API: Lecturers
   Read-only operations for lecturers
================================ */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once '../Controller/dbConnection.php';

$method = $_SERVER['REQUEST_METHOD'];

try {
    if ($method !== 'GET') {
        http_response_code(405);
        echo json_encode(['success' => false, 'error' => 'Method not allowed']);
        exit;
    }

    $id = $_GET['id'] ?? null;
    $staffId = $_GET['staffId'] ?? null;

    if ($id) {
        $stmt = $conn->prepare("
            SELECT l.LecturerId, l.staff_Id, u.User_Name as name, u.User_Email as email, 
                   s.phone, s.department
            FROM lecturer l
            JOIN user u ON l.UserId = u.UserId
            LEFT JOIN staff s ON l.staff_Id = s.staff_Id
            WHERE l.LecturerId = ?
        ");
        $stmt->bind_param("i", $id);
        $stmt->execute();
        $result = $stmt->get_result();
        $lecturer = $result->fetch_assoc();

        echo json_encode(['success' => true, 'data' => $lecturer]);
    } else if ($staffId) {
        $stmt = $conn->prepare("
            SELECT l.LecturerId, l.staff_Id, u.User_Name as name, u.User_Email as email, 
                   s.phone, s.department
            FROM lecturer l
            JOIN user u ON l.UserId = u.UserId
            LEFT JOIN staff s ON l.staff_Id = s.staff_Id
            WHERE l.staff_Id = ?
        ");
        $stmt->bind_param("s", $staffId);
        $stmt->execute();
        $result = $stmt->get_result();
        $lecturer = $result->fetch_assoc();

        echo json_encode(['success' => true, 'data' => $lecturer]);
    } else {
        $result = $conn->query("
            SELECT l.LecturerId, l.staff_Id, u.User_Name as name, u.User_Email as email, 
                   s.phone, s.department
            FROM lecturer l
            JOIN user u ON l.UserId = u.UserId
            LEFT JOIN staff s ON l.staff_Id = s.staff_Id
            ORDER BY u.User_Name
        ");
        $lecturers = [];
        while ($row = $result->fetch_assoc()) {
            $lecturers[] = $row;
        }
        echo json_encode(['success' => true, 'data' => $lecturers]);
    }

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => $e->getMessage()]);
}

$conn->close();
?>