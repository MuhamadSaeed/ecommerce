"use client";

import { loadStripe } from "@stripe/stripe-js";

const stripePromise = loadStripe("pk_test_51S67nfAC4plKukNMpQAppszyTGnQ0qkn1uMVj4LERtvmQcZdlvQeFaImjk2LNShdpD2r0zXzp38aDQWuquBFc1u400j7gTaCVn");

export default function CheckoutBTN({ products }: { products: any[] }) {
  const handleCheckout = async () => {
    const res = await fetch("http://localhost:8082/app-api/checkout.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ products }),
    });

    const data = await res.json();

    if (data.error) {
      alert(data.error);
      return;
    }

    const stripe = await stripePromise;
    await stripe?.redirectToCheckout({ sessionId: data.id });
  };

  return <button onClick={handleCheckout}     
  className="
      bg-gray-800 
      hover:bg-gray-900 
      text-white 
      font-semibold 
      py-2 
      px-6 
      cursor-pointer
      rounded-lg 
      transition 
      duration-200 
      ease-in-out
      shadow-md
      hover:shadow-lg
    "
  >Checkout</button>;
}
