<?php
include '../db.php';

$apiUrl = "https://fakestoreapi.com/products";

$jsonData = file_get_contents($apiUrl);

$products = json_decode($jsonData, true);

if (!empty($products)) {
  foreach ($products as $product) {
    $title = $conn->real_escape_string($product['title']);
    $description = $conn->real_escape_string($product['description']);
    $price = floatval($product['price']); // make sure it's a number
    $image = $conn->real_escape_string($product['image']);
    $category = $conn->real_escape_string($product['category']);

    $sql = "INSERT INTO products (title, description, price, image, category)
            VALUES ('$title', '$description', $price, '$image', '$category')";

    if (!$conn->query($sql)) {
      echo "Failed to insert product: " . $conn->error . "<br>";
    }
  }

  echo "All products inserted";
} else {
  echo " No data found from the API";
}
?>
