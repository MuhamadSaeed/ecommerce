import { notFound } from 'next/navigation';
import Image from 'next/image';
//types
import {Product} from "@/types"
// add to cart
import  AddToCartBTN from '@/components/AddToCartBTN';

export default async function ProductPage({ params }: { params: { product: string } }) {
  const id = params.product;
  
  const res = await fetch(`http://localhost:8082/app-api/products/get_one.php?id=${id}`);
  if (!res.ok) return notFound();

  let product: Product;
  
  try {
      product = await res.json();
  } catch {
      return notFound();
  }

  if (!product || typeof product !== 'object' || !('id' in product)) {
      return notFound();
  }

  return (
    <main className="min-h-screen bg-gray-100 p-6 flex justify-center">
      <div className="max-w-2xl w-full bg-white rounded-xl shadow-lg overflow-hidden flex flex-col items-center">

        <div className="bg-gray-100 w-full flex justify-center p-6">
          <Image
            src={product.image.trim()}
            alt={product.title}
            width={300}
            height={300}
            className="object-contain h-[300px]"
          />
        </div>

        <div className="w-full px-6 pb-10 flex flex-col gap-4 text-gray-900">
          <h1 className="text-2xl md:text-3xl font-bold text-center mt-4">{product.title}</h1>

          <p className="text-center text-sm text-gray-400">{product.category}</p>

          <p className="text-xl font-semibold text-center text-gray-950">{product.price} $</p>

          <p className="text-gray-700 text-base leading-relaxed text-center">
            {product.description}
          </p>

          <div className="flex justify-center mt-4">
              <AddToCartBTN productId={product.id} />
          </div>
        </div>
      </div>
    </main>
  );
}
