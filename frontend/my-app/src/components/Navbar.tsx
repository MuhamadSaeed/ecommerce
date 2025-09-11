'use client';
import { useEffect, useState } from "react";

// next 
import Image from "next/image";
import Link from "next/link";

// components
import LogoutButton from "./Logout";
//logo
import Logo from "@/assets/logo.png";
// react icons
import { FaCartShopping } from "react-icons/fa6";

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    setIsLoggedIn(!!token);  // setIsLoggedIn(token ? true : false);
  }, []);

  return (
    <nav className="bg-white shadow-sm py-2 px-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center">
          <Image
            src={Logo}
            alt="logo"
            width={70}
            height={70}
            className="rounded-full w-12 hidden sm:block"
          />
        </Link>

        <ul className="flex gap-2 items-center">
          <li>
            <Link href="/" className="text-gray-900 hover:text-gray-400">home</Link>
          </li>
          <li>
            <Link href="/products" className="text-gray-900 hover:text-gray-400">products</Link>
          </li>
          <li>
            <Link href="/contact" className="text-gray-900 hover:text-gray-400">contact us</Link>
          </li>
          {isLoggedIn && (
            <li>
              <Link href="/cart" className="text-gray-900 hover:text-gray-400 flex items-center gap-1">
                <FaCartShopping className="text-gray-600" />
                cart
              </Link>
            </li>
          )}

          {!isLoggedIn && (
            <li>
              <Link href="/login" className="text-gray-900 hover:text-gray-400">login</Link>
            </li>
          )}

          {isLoggedIn && (
            <li>
              <LogoutButton onLogout={() => setIsLoggedIn(false)}/>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
}