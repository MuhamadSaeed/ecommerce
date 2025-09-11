'use client';

import { useRouter } from 'next/navigation';

type LogoutButtonProps = {
  onLogout: () => void;
};

export default function LogoutButton({ onLogout }: LogoutButtonProps) {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem('token');    
    localStorage.removeItem('role');     
    localStorage.removeItem('userId');   
    localStorage.removeItem('userName'); 

    onLogout();               
    router.push('/');
    window.location.href = '/';
  };

  return (
    <button
      onClick={handleLogout}
      className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-700 transition"
    >
      Logout
    </button>
  );
}
