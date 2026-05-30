<?php
include "db.php";

$data = json_decode(file_get_contents("php://input"), true);

$id = $data["id"];
$title = $data["title"];
$author = $data["author"];
$genre = $data["genre"];
$year_published = $data["year_published"];

$sql = "UPDATE books SET
        title='$title',
        author='$author',
        genre='$genre',
        year_published='$year_published'
        WHERE id=$id";

if ($conn->query($sql)) {
    echo json_encode(["success" => true, "message" => "Book updated successfully"]);
} else {
    echo json_encode(["success" => false, "message" => "Failed to update book"]);
}
?>