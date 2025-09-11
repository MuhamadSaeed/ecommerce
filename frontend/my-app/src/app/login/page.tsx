'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';


export default function Login() {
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

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('email', email);
    formData.append('password', password);

    try {
      const res = await fetch('http://localhost:8082/app-api/auth/login.php', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();

      if (data.success) {
        // I shouldnt store the role and user info in localStorage
        // This is just temporary for learning purposes
        // I will handle it later
        localStorage.setItem('token', data.token);
        localStorage.setItem('role', data.user.role); // admin or user
        localStorage.setItem('userName', data.user.name);
        localStorage.setItem('userId', data.user.id); 
        setMessage(data.message);

        router.push('/');
        window.location.href = '/';
        
      } else {
        setMessage(data.message);
      }
    } catch (err: any) {
      setMessage(err.message);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <form
        onSubmit={handleLogin}
        className="w-full max-w-md bg-white shadow-md rounded-xl p-8 flex flex-col gap-6"
      >
        <h1 className="text-2xl font-bold text-center">Login</h1>
        {message && <p className="text-center text-sm">{message}</p>}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="p-3 border border-gray-300 rounded bg-gray-50"
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="p-3 border border-gray-300 rounded bg-gray-50"
          required
        />

        <button
          type="submit"
          className="bg-gray-900 text-white py-3 rounded hover:bg-gray-950 transition"
        >
          Login
        </button>
          <div className="text-center mt-4">
            <button
              type="button"
              onClick={() => router.push('/signup')} 
              className="text-gray-700 underline hover:text-gray-900 transition cursor-pointer"
            >
              Don't have an account? Sign Up
            </button>
        </div>
      </form>
    </main>
  );
}
