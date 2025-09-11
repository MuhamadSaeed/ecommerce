'use client';

import { useState } from 'react';

export default function AddProduct() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', description);
    formData.append('price', price);
    formData.append('category', category);

    try {
      const res = await fetch('http://localhost:8082/app-api/products/add.php', {
        method: 'POST',
        // we didnt use headers cuz we use form data and the browser will make it auto
        body: formData,
      });

      const data = await res.json();

      if (data.success) {
        setMessage(data.message);
        setTitle('');
        setDescription('');
        setPrice('');
        setCategory('');
      } else {
        setMessage(data.message);
      }
    } catch (err: any) {
      setMessage('error: ' + err.message);
      console.error(err);
    }
  };

  return (
    <main className="max-w-2xl mx-auto p-6 min-h-screen">
      <h1 className="text-2xl font-bold mb-6 text-center">Add New Product</h1>

      {message && <p className="mb-4 text-center">{message}</p>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border rounded p-2"
          required
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full border rounded p-2"
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="w-full border rounded p-2"
          required
        />
        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full border rounded p-2"
          required
        />
        <button
          type="submit"
          className="bg-gray-900 text-white px-4 py-2 rounded hover:opacity-90 cursor-pointer"
        >
          Add Product
        </button>
      </form>
    </main>
  );
}
