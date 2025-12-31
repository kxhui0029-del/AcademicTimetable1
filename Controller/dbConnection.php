<?php
/* ===============================
   Database Connection
   Project: Intelligent Scheduling Assistants (ISA)
   Database: academic_timetable

   AUTO-DETECT: Works with both XAMPP and MAMP
================================ */

$host = "127.0.0.1";
$username = "root";
$database = "academic_timetable";

// Try different port/password combinations
$configs = [
    ['port' => 3306, 'password' => ''],       // XAMPP default
    ['port' => 8889, 'password' => 'root'],   // MAMP default with password
    ['port' => 8889, 'password' => ''],       // MAMP without password
];

$conn = null;
$lastError = "";

foreach ($configs as $config) {
    try {
        @$testConn = new mysqli($host, $username, $config['password'], "", $config['port']);

        if (!$testConn->connect_error) {
            $conn = new mysqli($host, $username, $config['password'], $database, $config['port']);

            if ($conn->connect_error) {
                // Database doesn't exist, create it
                $conn = new mysqli($host, $username, $config['password'], "", $config['port']);
                $conn->query("CREATE DATABASE IF NOT EXISTS `$database`");
                $conn->select_db($database);
            }

            $conn->set_charset("utf8mb4");
            break;
        } else {
            $lastError = $testConn->connect_error;
        }
    } catch (Exception $e) {
        $lastError = $e->getMessage();
    }
}

if ($conn === null || $conn->connect_error) {
    die("Database Error: Could not connect to MySQL. Make sure XAMPP or MAMP is running. " . $lastError);
}
?>