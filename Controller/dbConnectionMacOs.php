<?php
/* ===============================
   Database Connection for macOS MAMP
   Project: Intelligent Scheduling Assistants (ISA)
   Database: academic_timetable

   USE THIS FILE IF YOU ARE ON macOS WITH MAMP
================================ */

$host = "127.0.0.1";
$username = "root";
$password = "";           // MAMP default: empty password
$database = "academic_timetable";
$port = 8889;             // MAMP default MySQL port

try {
    $conn = new mysqli($host, $username, $password, $database, $port);

    if ($conn->connect_error) {
        throw new Exception("Connection failed: " . $conn->connect_error);
    }

    // Set charset to UTF-8 for proper encoding
    $conn->set_charset("utf8mb4");

} catch (Exception $e) {
    die("Database Error: " . $e->getMessage());
}
?>