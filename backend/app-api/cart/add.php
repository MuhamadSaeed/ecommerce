<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST");
header('Content-Type: application/json');


include '../db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  echo json_encode(["success" => false, "message" => "Invalid request method"]);
  exit;
}

$data = json_decode(file_get_contents("php://input"), true);

$user_id = $data['user_id'] ?? null;
$product_id = $data['product_id'] ?? null;
$quantity = $data['quantity'] ?? 1;

if (!$user_id || !$product_id) {
  http_response_code(400);
  echo json_encode(["success" => false, "message" => "Missing user_id or product_id"]);
  exit;
}

$checkCart = $conn->prepare("SELECT id FROM carts WHERE user_id = ?");
$checkCart->bind_param("i", $user_id);
$checkCart->execute();
$checkCart->store_result();

if ($checkCart->num_rows > 0) {
  $checkCart->bind_result($cart_id);
  $checkCart->fetch();
} else {
  $createCart = $conn->prepare("INSERT INTO carts (user_id) VALUES (?)");
  $createCart->bind_param("i", $user_id);
  $createCart->execute();
  $cart_id = $createCart->insert_id;
}

$checkItem = $conn->prepare("SELECT id, quantity FROM cart_items WHERE cart_id = ? AND product_id = ?");
$checkItem->bind_param("ii", $cart_id, $product_id);
$checkItem->execute();
$result = $checkItem->get_result();

if ($item = $result->fetch_assoc()) {
  $newQty = $item['quantity'] + $quantity;
  $update = $conn->prepare("UPDATE cart_items SET quantity = ? WHERE id = ?");
  $update->bind_param("ii", $newQty, $item['id']);
  $update->execute();
} else {
  $insert = $conn->prepare("INSERT INTO cart_items (cart_id, product_id, quantity) VALUES (?, ?, ?)");
  $insert->bind_param("iii", $cart_id, $product_id, $quantity);
  $insert->execute();
}

echo json_encode(["success" => true, "message" => "Product added to cart"]);
