'use client';

import { useEffect, useState, useRef } from 'react';
//next
import { redirect } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
//types
import { Product } from '@/types';

export default function AdminDashboard() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  // we will put here the editing product.( null if there is editing product)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [roleChecked, setRoleChecked] = useState(false);

  // we made it to scroll to the edit form
  const editFormRef = useRef<HTMLDivElement | null>(null);

  // if not admin => return him to home page, if admin keep him 
  useEffect(() => {
    const role = localStorage.getItem('role');
    if (role !== 'admin') {
      redirect('/');
    } else {
      setRoleChecked(true);
    }
  }, []);

  useEffect(() => {
    // if the rolechecked is false means he is not admin so dont fetch the data
    if (!roleChecked) return;
    fetch('http://localhost:8082/app-api/products/get.php')
      .then(res => res.json())
      .then((data: Product[]) => {
        setProducts(data);
        // got the data? then remove the loading
        setLoading(false);
      });
  }, [roleChecked]);
  
  // filter by id, category and title
  const filteredProducts = products.filter((product) => {
    const term = search.toLowerCase();
    return (
      product.title.toLowerCase().includes(term) ||
      product.category.toLowerCase().includes(term) ||
      product.id.toString().includes(term)
    );
  });

// delete function
  const handleDelete = async (id: number) => {
    const res = await fetch('http://localhost:8082/app-api/products/delete.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id })
    });

    const data = await res.json();

    if (data.success) {
      // filter it in the browser so you dont need to refresh
      setProducts(prev => prev.filter(p => p.id !== id));
      alert("product deleted")
    } else {
      alert(data.error);
    }
  };

// update function
  const handleUpdateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    const res = await fetch("http://localhost:8082/app-api/products/edit.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(editingProduct),
    });

    const data = await res.json();

    if (data.success) {
      // just edit the updated product
      setProducts(prev =>
        prev.map(p => (p.id === editingProduct.id ? editingProduct : p))
      );
      // scroll to the top (after editing the product)
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 0);
      setEditingProduct(null);
    } else {
      alert("failed to update product");
    }
  };

  // if not an admin dont return anything
  if (!roleChecked) return null;

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-6">
      <div className="mb-4 flex justify-center">
        <input
          type="text"
          placeholder="Search by title, ID, or category..."
          className="w-full md:w-1/2 px-4 py-2 border rounded"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <p className="mb-4 text-center text-red-700">
        Please, Dont try deleting a product that in a user cart
      </p>
      <div className="max-w-6xl mx-auto bg-white p-4 md:p-6 rounded shadow overflow-x-auto">
        <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-2">
          <h1 className="text-2xl font-bold text-gray-800">Products Dashboard</h1>
          <Link href="/admin/add" className="bg-gray-900 text-white px-4 py-2 rounded hover:bg-gray-950 transition text-center">
            + Add Product
          </Link>
        </div>

        {loading ? (
          <div className="min-h-[300px] flex justify-center items-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-gray-900" />
          </div>
        ) : (
          <table className="w-full table-auto border text-sm md:text-base">
            <thead>
              <tr className="bg-gray-200 text-left">
                <th className="p-2 border">ID</th>
                <th className="p-2 border">Image</th>
                <th className="p-2 border">Title</th>
                <th className="p-2 border">Price</th>
                <th className="p-2 border">Category</th>
                <th className="p-2 border text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map(product => (
                <tr key={product.id} className="hover:bg-gray-50">
                  <td className="p-2 border">{product.id}</td>
                  <td className="p-2 border">
                    <Image src={product.image.trim()} alt={product.title} width={50} height={50} />
                  </td>
                  <td className="p-2 border">
                    {product.title.length > 30 ? `${product.title.slice(0, 30)}...` : product.title}
                  </td>
                  <td className="p-2 border">{product.price} EGP</td>
                  <td className="p-2 border">{product.category}</td>
                  <td className="p-2 border text-center space-x-2 flex flex-wrap justify-center align-center">
                    <button
                      className="bg-yellow-800 w-18 m-auto mt-0.5  text-white px-3 py-1 rounded text-sm hover:bg-yellow-900"
                      onClick={() => {
                        setEditingProduct(product);
                        // scroll to the form (after .1s to make sure it is exist)
                        setTimeout(() => {
                          editFormRef.current?.scrollIntoView({ behavior: 'smooth' });
                        }, 100);
                      }}
                    >
                      Edit
                    </button>
                    <button
                      className="bg-red-800 w-18 m-auto mt-0.5  text-white px-3 py-1 rounded text-sm hover:bg-red-900"
                      onClick={() => handleDelete(product.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {editingProduct && (
          <div ref={editFormRef} className="mt-6 bg-gray-50 p-4 rounded shadow">
            <h2 className="text-xl font-bold mb-4">Edit Product</h2>
            <form onSubmit={handleUpdateSubmit} className="flex flex-col gap-2">
              <input
                type="text"
                value={editingProduct.title}
                onChange={(e) =>
                  setEditingProduct({ ...editingProduct, title: e.target.value })
                }
                className="block mb-2 p-2 w-full border rounded"
                placeholder="Title"
              />
              <input
                type="text"
                value={editingProduct.description}
                onChange={(e) =>
                  setEditingProduct({ ...editingProduct, description: e.target.value })
                }
                className="block mb-2 p-2 w-full border rounded"
                placeholder="Description"
              />
              <input
                type="number"
                value={editingProduct.price}
                onChange={(e) =>
                  setEditingProduct({ ...editingProduct, price: +e.target.value })
                }
                className="block mb-2 p-2 w-full border rounded"
                placeholder="Price"
              />
              <input
                type="text"
                value={editingProduct.image}
                onChange={(e) =>
                  setEditingProduct({ ...editingProduct, image: e.target.value })
                }
                className="block mb-2 p-2 w-full border rounded"
                placeholder="Image URL"
              />
              <input
                type="text"
                value={editingProduct.category}
                onChange={(e) =>
                  setEditingProduct({ ...editingProduct, category: e.target.value })
                }
                className="block mb-2 p-2 w-full border rounded"
                placeholder="Category"
              />

              <div className="flex flex-wrap gap-2 mt-2">
                <button
                  type="submit"
                  className="bg-gray-700 text-white px-4 py-2 rounded hover:bg-gray-950 transition"
                >
                  Save Changes
                </button>
                <button
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  className="ml-2 text-gray-600 px-4 py-2 border rounded"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
