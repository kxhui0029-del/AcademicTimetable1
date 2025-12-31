<?php
require_once "Controller/dbConnection.php";
?>

<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login - Student Timetable System</title>
    <meta name="description" content="Login to UTeM FTMK Student Timetable Management System">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="css/main.css">
    <link rel="stylesheet" href="css/auth.css">
</head>

<?php

session_start();
if (isset($_SESSION['flash'])):
    $flash = $_SESSION['flash'];
    unset($_SESSION['flash']); // IMPORTANT: show once
    ?>
    <script>
        document.addEventListener('DOMContentLoaded', () => {
            showNotification(
                <?= json_encode($flash['message']) ?>,
                <?= json_encode($flash['type']) ?>
            );
        });
    </script>

<?php endif; ?>


<body>
    <div class="auth-wrapper">
        <div class="auth-container">
            <div class="auth-card">
                <div class="auth-header">
                    <div class="auth-logos">
                        <img src="assets/images/utem-logo.jpg" alt="UTeM Logo" class="logo-img">
                        <img src="assets/images/ftmk-logo.png" alt="FTMK Logo" class="logo-img">
                    </div>
                    <h1 class="auth-title">Timetable System</h1>
                    <p class="auth-subtitle">Universiti Teknikal Malaysia Melaka</p>
                </div>

                <!-- Login Section -->
                <div id="loginSection" class="form-section">
                    <form id="loginForm" method="POST" action="controller/login.php" class="auth-form">
                        <div class="form-group">
                            <label class="form-label">Email Address</label>
                            <input class="form-control" type="email" name="email" required>
                        </div>

                        <div class="form-group">
                            <label class="form-label">Password</label>
                            <input class="form-control" type="password" name="password" required>
                        </div>

                        <button type="submit" class="btn btn-primary w-full">
                            Sign In
                        </button>
                    </form>

                    <div class="demo-credentials">
                        <h4>🔑 Demo Credentials</h4>
                        <p><strong>Admin:</strong> admin@utem.edu.my / admin123</p>
                    </div>

                    <div class="form-footer">
                        <p>Don't have an account? <span id="showRegister" class="link-button">Register here</span></p>
                    </div>
                </div>

                <!-- Register Section -->
                <div id="registerSection" class="form-section hidden">
                    <form method="POST" action="controller/register.php" class="auth-form">

                        <input type="hidden" name="role" value="admin">

                        <div class="form-group">
                            <label class="form-label">Full Name</label>
                            <input type="text" name="name" class="form-control" placeholder="Enter your full name"
                                required>
                        </div>

                        <div class="form-group">
                            <label for="registerEmail" class="form-label">Email Address</label>
                            <input type="email" name="email" class="form-control" placeholder="your.email@utem.edu.my"
                                required>
                        </div>



                        <div class="form-group">
                            <label for="registerPassword" class="form-label">Password</label>
                            <input type="password" name="password" class="form-control"
                                placeholder="Create a password (min 6 characters)" required>
                        </div>

                        <div class="form-group">
                            <label for="confirmPassword" class="form-label">Confirm Password</label>
                            <input type="password" name="confirmPassword" class="form-control"
                                placeholder="Confirm your password" required>
                        </div>

                        <button type="submit" class="btn btn-primary w-full">
                            Create Account
                        </button>
                    </form>


                    <div class="form-footer">
                        <p>Already have an account? <span id="showLogin" class="link-button">Login here</span></p>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <script src="js/seed-data.js"></script>
    <script src="js/data-store.js"></script>
    <script src="js/utils.js"></script>
    <script src="js/auth.js"></script>
</body>

</html>