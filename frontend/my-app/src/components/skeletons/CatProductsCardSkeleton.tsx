export default function ProductCardSkeleton() {
  return (
    <div className="bg-white shadow rounded overflow-hidden flex flex-col items-center text-center p-4 h-[400px] animate-pulse">
      <div className="bg-gray-200 w-[200px] h-[200px] mb-4 rounded" />
      <div className="bg-gray-300 h-5 w-3/4 mb-2 rounded" />
      <div className="bg-gray-300 h-5 w-1/2 mb-4 rounded" />
      <div className="bg-gray-300 h-[38px] w-1/2 mb-2 rounded" />
      <div className="bg-gray-300 h-[38px] w-1/2 rounded" />
    </div>
  );
}
