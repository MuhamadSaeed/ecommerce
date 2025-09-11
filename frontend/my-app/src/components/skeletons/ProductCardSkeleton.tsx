import React from 'react';

export default function ProductCardSkeleton() {
  return (
    <div className="bg-white shadow rounded overflow-hidden flex flex-col items-center text-center p-4 h-[400px] animate-pulse">
      <div className="w-[200px] h-[200px] bg-gray-200 rounded mb-4" />

      <div className="w-3/4 h-5 bg-gray-300 rounded mb-2" />

      <div className="w-1/3 h-5 bg-gray-300 rounded mb-4" />

      <div className="w-1/2 h-9 bg-gray-300 rounded mb-2" />

      <div className="w-1/2 h-9 bg-gray-300 rounded" />
    </div>
  );
}
