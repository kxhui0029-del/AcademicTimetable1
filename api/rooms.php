<?php
/* ===============================
   API: Rooms
   CRUD operations for rooms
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
                // Get single room
                $stmt = $conn->prepare("SELECT * FROM room WHERE RoomId = ?");
                $stmt->bind_param("i", $_GET['id']);
                $stmt->execute();
                $result = $stmt->get_result();
                $room = $result->fetch_assoc();

                if ($room) {
                    echo json_encode(['success' => true, 'data' => $room]);
                } else {
                    http_response_code(404);
                    echo json_encode(['success' => false, 'error' => 'Room not found']);
                }
            } else {
                // Get all rooms
                $result = $conn->query("SELECT * FROM room ORDER BY room_type, room_name");
                $rooms = [];
                while ($row = $result->fetch_assoc()) {
                    $rooms[] = $row;
                }
                echo json_encode(['success' => true, 'data' => $rooms]);
            }
            break;

        case 'POST':
            $data = json_decode(file_get_contents('php://input'), true);

            $stmt = $conn->prepare("INSERT INTO room (room_name, capacity, room_type, building, facilities) VALUES (?, ?, ?, ?, ?)");
            $stmt->bind_param(
                "sisss",
                $data['room_name'],
                $data['capacity'],
                $data['room_type'],
                $data['building'],
                $data['facilities']
            );

            if ($stmt->execute()) {
                echo json_encode(['success' => true, 'id' => $conn->insert_id, 'message' => 'Room created']);
            } else {
                throw new Exception($stmt->error);
            }
            break;

        case 'PUT':
            $data = json_decode(file_get_contents('php://input'), true);
            $id = $_GET['id'] ?? $data['RoomId'] ?? null;

            if (!$id) {
                throw new Exception('Room ID required');
            }

            $stmt = $conn->prepare("UPDATE room SET room_name = ?, capacity = ?, room_type = ?, building = ?, facilities = ? WHERE RoomId = ?");
            $stmt->bind_param(
                "sisssi",
                $data['room_name'],
                $data['capacity'],
                $data['room_type'],
                $data['building'],
                $data['facilities'],
                $id
            );

            if ($stmt->execute()) {
                echo json_encode(['success' => true, 'message' => 'Room updated']);
            } else {
                throw new Exception($stmt->error);
            }
            break;

        case 'DELETE':
            $id = $_GET['id'] ?? null;

            if (!$id) {
                throw new Exception('Room ID required');
            }

            $stmt = $conn->prepare("DELETE FROM room WHERE RoomId = ?");
            $stmt->bind_param("i", $id);

            if ($stmt->execute()) {
                echo json_encode(['success' => true, 'message' => 'Room deleted']);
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