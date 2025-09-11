<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

include '../db.php';

if (!isset($_GET['category'])) {
  http_response_code(400);
  echo json_encode(["error" => "missing category"]);
  exit;
}

$category = $_GET['category'];

$stmt = $conn->prepare("SELECT * FROM products WHERE category = ?");
$stmt->bind_param("s", $category);
$stmt->execute();

$result = $stmt->get_result();

$products = [];

if ($result->num_rows > 0) {
  while ($row = $result->fetch_assoc()) {
    $products[] = $row;
  }
}

echo json_encode($products);

$stmt->close(); 
$conn->close(); 
