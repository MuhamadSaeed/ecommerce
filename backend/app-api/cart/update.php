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
$newQuantity = $data['quantity'] ?? null;

if (!$cartItemId || !$newQuantity || $newQuantity < 1) {
  http_response_code(400);
  echo json_encode(["success" => false, "message" => "missing data"]);
  exit;
}

$stmt = $conn->prepare("UPDATE cart_items SET quantity = ? WHERE id = ?");
$stmt->bind_param("ii", $newQuantity, $cartItemId);

if ($stmt->execute()) {
  echo json_encode(["success" => true]);
} else {
  echo json_encode(["success" => false, "message" => "Failed to update quantity"]);
}
