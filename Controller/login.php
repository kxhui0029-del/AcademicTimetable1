<?php
session_start();
require_once "dbConnection.php";

$email = $_POST['email'];
$password = $_POST['password'];

$hashedPassword = hash('sha256', $password);

$stmt = $conn->prepare("
    SELECT * FROM user WHERE User_Email = ?
");
$stmt->bind_param("s", $email);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 0) {
    die("User not found");
}

$user = $result->fetch_assoc();

if ($hashedPassword !== $user['User_Password']) {
    die("Invalid password");
}

echo $user['User_Name'];

/* Store session */
$_SESSION['user_id'] = $user['UserId'];
$_SESSION['user_role'] = $user['User_Role'];

/* Redirect to admin dashboard */
header("Location: ../pages/admin/dashboard.html");
exit;
