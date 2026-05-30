<?php
$conn = new mysqli("localhost", "root", "", "personal_library_db");

if ($conn->connect_error) {
    die(json_encode([
        "success" => false,
        "message" => "Database connection failed"
    ]));
}

header("Content-Type: application/json");
?>