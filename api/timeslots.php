<?php
/* ===============================
   API: Timeslots
   CRUD operations for timeslots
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
            if (isset($_GET['id'])) {
                // Get single timeslot
                $stmt = $conn->prepare("SELECT * FROM timeslot WHERE TimeslotId = ?");
                $stmt->bind_param("i", $_GET['id']);
                $stmt->execute();
                $result = $stmt->get_result();
                $timeslot = $result->fetch_assoc();

                if ($timeslot) {
                    echo json_encode(['success' => true, 'data' => $timeslot]);
                } else {
                    http_response_code(404);
                    echo json_encode(['success' => false, 'error' => 'Timeslot not found']);
                }
            } else {
                // Get all timeslots
                $result = $conn->query("SELECT * FROM timeslot ORDER BY day_of_week, start_time");
                $timeslots = [];
                while ($row = $result->fetch_assoc()) {
                    $timeslots[] = $row;
                }
                echo json_encode(['success' => true, 'data' => $timeslots]);
            }
            break;

        case 'POST':
            $data = json_decode(file_get_contents('php://input'), true);

            $stmt = $conn->prepare("INSERT INTO timeslot (day_of_week, start_time, end_time) VALUES (?, ?, ?)");
            $stmt->bind_param(
                "sss",
                $data['day_of_week'],
                $data['start_time'],
                $data['end_time']
            );

            if ($stmt->execute()) {
                echo json_encode(['success' => true, 'id' => $conn->insert_id, 'message' => 'Timeslot created']);
            } else {
                throw new Exception($stmt->error);
            }
            break;

        case 'PUT':
            $data = json_decode(file_get_contents('php://input'), true);
            $id = $_GET['id'] ?? $data['TimeslotId'] ?? null;

            if (!$id) {
                throw new Exception('Timeslot ID required');
            }

            $stmt = $conn->prepare("UPDATE timeslot SET day_of_week = ?, start_time = ?, end_time = ? WHERE TimeslotId = ?");
            $stmt->bind_param(
                "sssi",
                $data['day_of_week'],
                $data['start_time'],
                $data['end_time'],
                $id
            );

            if ($stmt->execute()) {
                echo json_encode(['success' => true, 'message' => 'Timeslot updated']);
            } else {
                throw new Exception($stmt->error);
            }
            break;

        case 'DELETE':
            $id = $_GET['id'] ?? null;

            if (!$id) {
                throw new Exception('Timeslot ID required');
            }

            $stmt = $conn->prepare("DELETE FROM timeslot WHERE TimeslotId = ?");
            $stmt->bind_param("i", $id);

            if ($stmt->execute()) {
                echo json_encode(['success' => true, 'message' => 'Timeslot deleted']);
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