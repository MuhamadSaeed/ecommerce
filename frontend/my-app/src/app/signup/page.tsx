'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const router = useRouter();

  // redirect to home if logged in
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      router.replace('/'); 
    }
  }, [router]);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('name', name);
    formData.append('email', email);
    formData.append('password', password);

    try {
      const res = await fetch('http://localhost:8082/app-api/auth/reg.php', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();

      if (data.success) {
        setMessage(data.message);
        setName('');
        setEmail('');
        setPassword('');
        router.push('/login');
      } else {
        setMessage(data.message);
      }
    } catch (error: any) {
      setMessage('Error: ' + error.message);
      console.error(error);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <form
        onSubmit={handleRegister}
        className="w-full max-w-md bg-white shadow-md rounded-xl p-8 flex flex-col gap-6"
      >
        <h1 className="text-2xl font-bold text-gray-900 text-center">create an account</h1>

        {message && <p className="text-center text-sm">{message}</p>}

        <input
          type="text"
          placeholder="Full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="p-3 border border-gray-300 rounded bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-900"
          required
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="p-3 border border-gray-300 rounded bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-900"
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="p-3 border border-gray-300 rounded bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-900"
          required
        />

        <button
          type="submit"
          className="bg-gray-900 text-white py-3 rounded hover:bg-gray-950 transition"
        >
          create an account
        </button>
      </form>
    </main>
  );
}
