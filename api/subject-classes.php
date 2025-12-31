<?php
/* ===============================
   API: Subject Classes
   Get all classes that have a specific subject enrolled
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

try {
    $subjectId = $_GET['subjectId'] ?? null;

    if (!$subjectId) {
        throw new Exception('Subject ID required');
    }

    // Get subject info
    $stmt = $conn->prepare("SELECT * FROM subject WHERE SubjectId = ?");
    $stmt->bind_param("i", $subjectId);
    $stmt->execute();
    $subject = $stmt->get_result()->fetch_assoc();

    if (!$subject) {
        throw new Exception('Subject not found');
    }

    // Get all classes that have this subject with their lecturers
    $stmt = $conn->prepare("
        SELECT cs.ClassSubjectId, cs.student_count,
               c.ClassId, c.class_name, c.year,
               co.course_code, co.course_name,
               l.LecturerId, u.User_Name as lecturer_name
        FROM class_subject cs
        JOIN class c ON cs.ClassId = c.ClassId
        JOIN course co ON c.CourseId = co.CourseId
        LEFT JOIN lecturer l ON cs.LecturerId = l.LecturerId
        LEFT JOIN user u ON l.UserId = u.UserId
        WHERE cs.SubjectId = ?
        ORDER BY co.course_code, c.year, c.class_name
    ");
    $stmt->bind_param("i", $subjectId);
    $stmt->execute();
    $result = $stmt->get_result();

    $classes = [];
    while ($row = $result->fetch_assoc()) {
        $classes[] = $row;
    }

    // Calculate totals
    $totalStudents = array_sum(array_column($classes, 'student_count'));

    echo json_encode([
        'success' => true,
        'data' => [
            'subject' => $subject,
            'classes' => $classes,
            'totalClasses' => count($classes),
            'totalStudents' => $totalStudents
        ]
    ]);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'error' => $e->getMessage()]);
}

$conn->close();
?>