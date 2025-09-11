'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
//
import Logo from '@/assets/logo.png'; 

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-6 mt-12">
      <div className="container mx-auto px-4 flex flex-col items-center text-center">
        <Image
          src={Logo}
          alt="logo"
          width={50}
          height={50}
          className="mb-3 rounded-full"
        />
        <Link
          href="/contact"
          className="text-white font-bold border px-4 py-1 rounded hover:bg-white hover:text-gray-900 transition"
        >
           Contact us
        </Link>
        <p className="mt-3 mb-0 text-sm">
          {new Date().getFullYear()} All rights reserved
        </p>
      </div>
    </footer>
  );
}
