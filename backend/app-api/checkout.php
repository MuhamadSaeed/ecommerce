<?php
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

header('Content-Type: application/json');

$env = parse_ini_file(__DIR__ . '/.env');
$stripe_secret = $env['STRIPE_SECRET'] ?? '';

try {
    $raw = file_get_contents('php://input');
    $input = json_decode($raw, true);

    if (!$input || !isset($input['products']) || !is_array($input['products'])) {
        http_response_code(400);
        echo json_encode(['error' => 'Products not provided or invalid', 'received' => $raw]);
        exit;
    }

    $YOUR_PRODUCTS = $input['products'];
    $line_items = [];

    foreach ($YOUR_PRODUCTS as $product) {
        if (!isset($product['product_id'], $product['quantity'], $product['title'])) {
            throw new Exception("Product data missing: " . json_encode($product));
        }

        $price = getPriceFromDB($product['product_id']);
        if ($price === null) {
            throw new Exception("Product ID {$product['product_id']} not found in DB");
        }

        $line_items[] = [
            'price_data' => [
                'currency' => 'usd',
                'product_data' => [
                    'name' => $product['title']
                ],
                'unit_amount' => $price * 100,
            ],
            'quantity' => $product['quantity'],
        ];
    }

    $data = [
        'payment_method_types' => ['card'],
        'line_items' => $line_items,
        'mode' => 'payment',
        'success_url' => 'http://localhost:3000/success?session_id={CHECKOUT_SESSION_ID}',
        'cancel_url' => 'http://localhost:3000/cancel',
    ];

    $ch = curl_init('https://api.stripe.com/v1/checkout/sessions');
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_POST, true);
    curl_setopt($ch, CURLOPT_USERPWD, $stripe_secret . ":"); 
    curl_setopt($ch, CURLOPT_POSTFIELDS, http_build_query($data));
    $response = curl_exec($ch);

    if(curl_errno($ch)){
        throw new Exception(curl_error($ch));
    }
    curl_close($ch);

    $json_response = json_decode($response, true);
    echo json_encode(['id' => $json_response['id'] ?? null]);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["error" => $e->getMessage()]);
}

function getPriceFromDB($product_id) {
    $conn = new mysqli('localhost', 'root', '', 'store');

    if ($conn->connect_error) {
        throw new Exception("DB connection failed: " . $conn->connect_error);
    }

    $stmt = $conn->prepare("SELECT price FROM products WHERE id=?");
    $stmt->bind_param("i", $product_id);
    $stmt->execute();
    $result = $stmt->get_result();
    $row = $result->fetch_assoc();
    $stmt->close();
    $conn->close();

    return $row ? $row['price'] : null;
}
