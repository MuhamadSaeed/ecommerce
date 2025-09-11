<?php

header('Content-Type: application/json');
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");

include '../db.php';

$defaultImage = '/app-api/uploads/default.png';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  echo json_encode(["success" => false, "message" => "Invalid request method"]);
  exit;
}

$title = $_POST['title'] ?? '';
$description = $_POST['description'] ?? '';
$price = floatval($_POST['price'] ?? 0); 
$category = $_POST['category'] ?? '';
//
$imagePath = $defaultImage;

if ($title && $price && $category) {
  $stmt = $conn->prepare("INSERT INTO products (title, description, price, image, category) VALUES (?, ?, ?, ?, ?)");
  $stmt->bind_param("ssdss", $title, $description, $price, $imagePath, $category);

  if ($stmt->execute()) {
    echo json_encode(["success" => true, "message" => "product added"]);
  } else {
    echo json_encode(["success" => false, "message" => "database error"]);
  }
  $stmt->close();
} else {
  echo json_encode(["success" => false, "message" => "all fields required"]);
}
