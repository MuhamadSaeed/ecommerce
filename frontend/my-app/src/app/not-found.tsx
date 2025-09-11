import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-gray-100 flex flex-col items-center justify-center text-center p-6">
      <h1 className="text-6xl font-bold text-gray-950 mb-4">404</h1>
      <p className="text-xl text-gray-900 mb-2">Page Not Found</p>
      <p className="text-gray-700 mb-6">Sorry, we couldnt find the page you were looking for.</p>
      <Link href="/" className="bg-gray-800 text-white px-6 py-3 rounded hover:bg-gray-950 transition">Back to Home</Link>
    </main>
  );
}
