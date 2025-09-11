'use client';
// 
import { useEffect, useState } from 'react';
// 
import { useParams } from 'next/navigation';
//next
import Link from 'next/link';
import Image from 'next/image';
//types
import {Product} from "@/types"
//skeleton
import ProductCardSkeleton from "@/components/skeletons/CatProductsCardSkeleton"
// add to cart fun
import { handleAddToCart } from '@/lib/cart';

export default function CategoryPage() {
  // get the category name (that we sent in the home page)
  const params = useParams();
  const category = params.category as string;

  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true); 

  useEffect(() => {
    if (category) {
      setLoading(true); 
      setProducts([]);
      fetch(`http://localhost:8082/app-api/products/get_by_cate.php?category=${category}`)
        .then((res) => res.json())
        .then((data) => {        // not correct
        setProducts(data);       // .then((data) => setProducts(data));
        setLoading(false);       // setLoading(false);
       })
      }
  }, [category]);

  // filter search 
  const filtered = products.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );

  const cleanCategoryName = category.replace(/%20/g, ' ');

  return (
    <div className="min-h-screen p-6 max-w-7xl mx-auto">

      <h1 className="text-2xl font-bold text-center mb-6">
        Category: <span className="text-gray-500">{cleanCategoryName}</span>
      </h1>

      <div className="flex justify-center mb-6">
        <input
          type="text"
          placeholder="search ..."
          className="w-full md:w-1/2 p-2 border rounded"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

     <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
       {/* make an arr of 12 elements (val = undifined) */}
        {loading ? (
          Array.from({ length: 12 }).map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))
        ) : filtered.length > 0 ? (
              filtered.map((product) => (
                <div key={product.id} className="bg-white shadow rounded overflow-hidden flex flex-col items-center text-center p-4 h-[400px]">
                  <Link href={`/products/${product.id}`}>
                    <Image
                      src={product.image.trim()}
                      alt={product.title}
                      width={200}
                      height={200}
                      className="mx-auto h-[200px] object-contain"
                    />
                  </Link>
                  <div className="mt-4">
                    <p className="text-lg font-medium text-gray-800">
                      {product.title.length > 30 ? `${product.title.substring(0, 30)}...` : product.title}
                    </p>
                    <h5 className="text-gray-900 text-xl my-2">{product.price} pound</h5>
                    <button
                      onClick={() => handleAddToCart(product.id)}
                      className="bg-gray-900 text-white px-4 py-2 rounded m-2 h-[38px] cursor-pointer">add to cart </button>
                    <Link
                      href={`/products/${product.id}`}
                      className="bg-gray-900 text-white px-4 py-2 rounded inline-block h-[38px]"> see details </Link>
                  </div>
                </div>
            ))
          ) : (
            <p className="text-center col-span-3">no products </p>
          )}
      </div>
    </div>
  );
}