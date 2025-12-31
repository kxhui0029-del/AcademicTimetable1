<?php
require_once "dbConnection.php";

//echo var_dump($_POST);



$name     = $_POST['name'];
$email    = $_POST['email'];

if(isset($_POST['matrix'])){
    $matric    = $_POST['matrix'];
}

$password = $_POST['password'];
$confirm  = $_POST['confirmPassword'];
$role     = $_POST['role']; // student | lecturer | admin

if ($password !== $confirm) {
    die("Passwords do not match");
}

$hashedPassword = hash('sha256', $password);

/* Determine user_role & staff_type */
$userRole  = ($role === 'student') ? 'Student' : 'Staff';
$staffType = ($role !== 'student') ? ucfirst($role) : null;


/* Insert into user table */
$stmt = $conn->prepare("
    INSERT INTO user (User_Name, User_Email, User_Password, User_Role)
    VALUES (?, ?, ?, ?)
");
$stmt->bind_param("ssss", $name, $email, $hashedPassword, $userRole);
$stmt->execute();

$userId = $stmt->insert_id;

/* Student table */
if ($userRole === 'Student') {

    $stmt = $conn->prepare("
        INSERT INTO student (UserId, Matric_Num)
        VALUES (?, ?)
    ");
    $stmt->bind_param("is", $userId, $matric);
    $stmt->execute();
}

/* Staff table */
if ($userRole === 'Staff') {
    $staffId = 'SID' . substr(uniqid('', true), -6);
    $stmt = $conn->prepare("
        INSERT INTO staff (UserId, staff_Id, staff_type)
        VALUES (?, ?, ?)
    ");
    $stmt->bind_param("iss", $userId, $staffId, $staffType);
    $stmt->execute();

    /* Map staff_type to table name */
    $staffTables = [
        'Admin'      => 'admin',
        'Lecturer'   => 'lecturer',
        'Lab Staff'  => 'lab_staff'
    ];

    if (isset($staffTables[$staffType])) {
        $table = $staffTables[$staffType];

        $stmt = $conn->prepare("
            INSERT INTO {$table} (UserId)
            VALUES (?)
        ");
        $stmt->bind_param("i", $userId);
        $stmt->execute();
    }
}

// After successful registration
$_SESSION['flash'] = [
    'message' => 'Registration successful! Please login.',
    'type'    => 'success'
];

header("Location: ../index.php");
exit;
