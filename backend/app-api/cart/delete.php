<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
  http_response_code(200);
  exit();
}

include '../db.php';

$data = json_decode(file_get_contents("php://input"), true);
$cartItemId = $data['cart_item_id'] ?? null;

if (!$cartItemId) {
  http_response_code(400);
  echo json_encode(["success" => false, "message" => "misiing cart_item_id"]);
  exit;
}

$stmt = $conn->prepare("DELETE FROM cart_items WHERE id = ?");
$stmt->bind_param("i", $cartItemId);

if ($stmt->execute()) {
  echo json_encode(["success" => true]);
} else {
  echo json_encode(["success" => false, "message" => "Failed to delete item"]);
}
