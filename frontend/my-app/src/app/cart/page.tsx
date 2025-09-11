'use client';
import { useEffect, useState } from 'react';
//next
import Image from 'next/image';
//types
import {CartItem} from "@/types/index"
// 
import { useRouter } from 'next/navigation';

import { notFound } from 'next/navigation';
import CheckoutBTN from '@/components/CheckoutBTN';

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);

  const router = useRouter()
  //fetching the user id items
  useEffect(() => {
    // get the user id, if doesnt exist tell him to login
    const userId = localStorage.getItem('userId');
    if (!userId) {
      alert("Please login to view your cart");
      router.push('/login');
      return;
    }
    // fetch
    fetch("http://localhost:8082/app-api/cart/get.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id: Number(userId) }),
    })
      .then(res => res.json())  
      .then(data => {
        if (data.success) {
          setCartItems(data.cart);
        } else {
          alert(data.message);
        }
        // stop the loading if got data or got an error
        setLoading(false);
      })
      .catch(err => {
        console.error("fetch error: ", err);
        setLoading(false);
      });
  }, []);

  // delete:)
  const handleDelete = async (cartItemId: number) => {
  //confirmed msg 
  const confirmed = confirm("Are you sure you want to remove this item from cart?");
  // if said no, dont delete
  if (!confirmed) return;

  const res = await fetch('http://localhost:8082/app-api/cart/delete.php', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ cart_item_id: cartItemId }),
  });

  const data = await res.json();
  if (data.success) {
    // delete the item from the broswer without refresh (immutable update)
    setCartItems(prev => prev.filter(item => item.cart_item_id !== cartItemId));
  } else {
    // failed msg
    alert(data.message);
  }
};

// just updating the quantity
const handleQuantityChange = async (cartItemId: number, newQuantity: number) => {
  if (newQuantity < 1) return;

  const res = await fetch('http://localhost:8082/app-api/cart/update.php', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ cart_item_id: cartItemId, quantity: newQuantity }),
  });

  const data = await res.json();
  if (data.success) {
    // update the cart item *Quantity* without refreshing
    setCartItems(prev =>
      prev.map(item =>
        item.cart_item_id === cartItemId ? { ...item, quantity: newQuantity } : item
      )
    );
  } else {
    // failed msg
    alert(data.message);
  }
};

// get total price
const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

// we made it here cuz we use client so we cant use the loading page
if (loading) return  <div className="min-h-screen flex justify-center items-center">
    <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-gray-900" />
  </div>;

  return (
    <div className="max-w-4xl min-h-screen mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">Your Cart</h1>

      {cartItems.length === 0 ? (
        <p>No products in cart</p>
      ) : (
        <>
          <div className="space-y-4">
            {cartItems.map((item) => (
              <div key={item.cart_item_id} className="flex items-center border rounded p-4 gap-4">
                <Image src={item.image.trim()} alt={item.title} width={80} height={80} className="object-contain" />
                <div className="flex-grow">
                    <h2 className="font-semibold">{item.title}</h2>
                    <div className="flex items-center gap-2 mt-2">
                    <span>Qty:</span>
                    <input
                        type="number"
                        min={1}
                        value={item.quantity}
                        onChange={(e) => handleQuantityChange(item.cart_item_id, Number(e.target.value))}
                        className="w-16 border px-2 py-1 rounded"
                    />
                    </div>
                    <button
                    onClick={() => handleDelete(item.cart_item_id)}
                    className="text-red-800 hover:text-red-500 text-sm mt-2 cursor-pointer" 
                    >
                    Remove
                    </button>
                </div>
                <div className="font-bold">{item.price * item.quantity} EGP</div>
                </div>
            ))}
          </div>
          <div className="text-right mt-6 text-xl font-bold text-gray-800">
            Total: {totalPrice} EGP
          </div>
          <CheckoutBTN products={cartItems}/>
        </>
      )}
    </div>
  );
}
