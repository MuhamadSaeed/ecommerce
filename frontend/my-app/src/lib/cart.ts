export const handleAddToCart = async (productId: number) => {
    const userId = localStorage.getItem('userId');
    if (!userId) {
        alert('Please login first');
        return;
    }

    const res = await fetch('http://localhost:8082/app-api/cart/add.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
        user_id: Number(userId),
        product_id: productId,
        quantity: 1
    })
    });

    const data = await res.json();
    if (data.success) {
        alert(data.message);
    } else {
        alert(data.message);
    }
};
