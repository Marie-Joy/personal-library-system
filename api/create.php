<?php
include "db.php";

$data = json_decode(file_get_contents("php://input"), true);

$title = $data["title"];
$author = $data["author"];
$genre = $data["genre"];
$year_published = $data["year_published"];

$sql = "INSERT INTO books (title, author, genre, year_published)
        VALUES ('$title', '$author', '$genre', '$year_published')";

if ($conn->query($sql)) {
    echo json_encode(["success" => true, "message" => "Book added successfully"]);
} else {
    echo json_encode(["success" => false, "message" => "Failed to add book"]);
}
?>