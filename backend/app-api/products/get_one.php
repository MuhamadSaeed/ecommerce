<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

include '../db.php';

if (!isset($_GET['id'])) {
  http_response_code(400);
  echo json_encode(["error" => "missing product ID"]);
  exit;
}

$id = $_GET['id'];

$stmt = $conn->prepare("SELECT * FROM products WHERE id = ?");
$stmt->bind_param("i", $id); 

$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 0) {
  http_response_code(404);
  echo json_encode(["error" => "product not found"]);
  exit;
}

$product = $result->fetch_assoc();
echo json_encode($product);

$stmt->close();
$conn->close();
?>
