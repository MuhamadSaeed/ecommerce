'use client';

import { useState } from 'react';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState(''); 

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('Sending...'); 

    try {
      const res = await fetch('http://localhost:8082/app-api/contact/send_emails.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      });

      const data = await res.json();

      if (data.success) {
        setStatus(data.message); 
        setName('');
        setEmail('');
        setMessage('');
      } else {
        setStatus(data.message); 
      }
    } catch (err) {
      console.error(err);
      setStatus('Error sending message'); 
    }
  };

  return (
    <main className="min-h-screen bg-gray-100 p-6 flex justify-center items-center">
      <div className="w-full max-w-xl bg-white shadow-lg rounded-xl p-8 space-y-6">
        <h1 className="text-2xl md:text-3xl font-bold text-center text-gray-900">
          Contact Us
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full p-3 border border-gray-300 rounded bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-900"
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full p-3 border border-gray-300 rounded bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-900"
          />

          <textarea
            placeholder="Message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={5}
            required
            className="w-full p-3 border border-gray-300 rounded bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-900 resize-none"
          />

          <button
            type="submit"
            className="w-full bg-gray-800 text-white py-3 rounded hover:bg-gray-950 transition"
          >
            Send
          </button>
        </form>

        {status && (
          <p className="text-center mt-4 text-gray-900 font-medium">{status}</p>
        )}
      </div>
    </main>
  );
}
