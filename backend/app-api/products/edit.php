<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
  http_response_code(200);
  exit;
}

include '../db.php';

$data = json_decode(file_get_contents("php://input"), true);

if (!isset($data['id'], $data['title'], $data['description'], $data['price'], $data['image'], $data['category'])) {
  http_response_code(400);
  echo json_encode(["error" => "Missing fields"]);
  exit;
}

$id = intval($data['id'] ?? "");

$title = $data['title'] ?? "";
$description = $data['description'] ?? "";
$price = floatval($data['price'] ?? "");
$image = $data['image'] ?? "";
$category = $data['category'] ?? "";

$stmt = $conn->prepare("UPDATE products SET title = ?, description = ?, price = ?, image = ?, category = ? WHERE id = ?");
$stmt->bind_param("ssdssi", $title, $description, $price, $image, $category, $id);

if ($stmt->execute()) {
  echo json_encode(["success" => true]);
} else {
  http_response_code(500);
  echo json_encode(["error" => "Failed to update product"]);
}

$stmt->close();
$conn->close();
