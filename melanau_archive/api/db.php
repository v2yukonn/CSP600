<?php
// api/db.php - Database Connection Script
header('Content-Type: application/json; charset=utf-8');

$host = 'localhost';
$user = 'root';      // Default XAMPP username
$pass = '';          // Default XAMPP password is empty
$dbname = 'melanau_archive_db';

$conn = new mysqli($host, $user, $pass, $dbname);

// Check for connection errors
if ($conn->connect_error) {
    http_response_code(500);
    echo json_encode([
        'status' => 'error',
        'message' => 'Database connection failed: ' . $conn->connect_error
    ]);
    exit;
}

// Ensure UTF-8 encoding for special characters
$conn->set_charset('utf8mb4');
?>