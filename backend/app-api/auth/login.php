<?php

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

include '../db.php';

// i should put it in .env 
$secret_key = "a1f9e0c7d3b8f2a64c9d5e7b6a1c4e3f9b2d7a8c6e1f3a5b4c7d9e2f1a6b3c8d";

function base64url_encode($data) {
  return rtrim(strtr(base64_encode($data), '+/', '-_'), '=');
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  echo json_encode(["success" => false, "message" => "Invalid request"]);
  exit;
}

$email = $_POST['email'] ?? '';
$password = $_POST['password'] ?? '';

if (!$email || !$password) {
  http_response_code(400);
  echo json_encode(["success" => false, "message" => "Email and password required"]);
  exit;
}

$stmt = $conn->prepare("SELECT id, name, password, role FROM users WHERE email = ?");
$stmt->bind_param("s", $email);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 0) {
  http_response_code(401);
  echo json_encode(["success" => false, "message" => "Invalid password or email"]);
  exit;
}

$user = $result->fetch_assoc();

if (!password_verify($password, $user['password'])) {
  http_response_code(401);
  echo json_encode(["success" => false, "message" => "Invalid password"]);
  exit;
}

$header = base64url_encode(json_encode(["alg" => "HS256", "typ" => "JWT"]));
$payload = base64url_encode(json_encode([
  "id" => $user['id'],
  "name" => $user['name'],
  "role" => $user['role'],
  "exp" => time() + (60 * 60 * 24) // 24 h
]));

$signature = base64url_encode(hash_hmac('sha256', "$header.$payload", $secret_key, true));

$jwt = "$header.$payload.$signature";

echo json_encode([
  "success" => true,
  "token" => $jwt,
  "user" => [
    "id" => $user['id'],
    "name" => $user['name'],
    "role" => $user['role'],
  ]
]);
