<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");

include '../db.php';

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

$data = json_decode(file_get_contents("php://input"), true);
$userId = $data['user_id'] ?? null;

if (!$userId) {
  http_response_code(400);
  echo json_encode(["success" => false, "message" => "missing user id"]);
  exit;
}

$stmt = $conn->prepare("
  SELECT ci.id AS cart_item_id, ci.quantity, p.id AS product_id, p.title, p.image, p.price
  FROM carts c
  JOIN cart_items ci ON c.id = ci.cart_id
  JOIN products p ON ci.product_id = p.id
  WHERE c.user_id = ?
");

$stmt->bind_param("i", $userId);
$stmt->execute();
$result = $stmt->get_result();

$cart = [];
while ($row = $result->fetch_assoc()) {
  $cart[] = $row;
}

echo json_encode(["success" => true, "cart" => $cart]);
