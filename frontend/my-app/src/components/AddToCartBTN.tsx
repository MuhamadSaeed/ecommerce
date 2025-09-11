'use client';

import { handleAddToCart } from '@/lib/cart';

export default function AddToCartButton({ productId }: { productId: number }) {
  return (
    <button
      onClick={() => handleAddToCart(productId)}
      className="bg-gray-900 text-white px-6 py-2 rounded hover:bg-gray-950 transition cursor-pointer"
    >
      add to cart
    </button>
  );
}
