// Mirrors the product card in ProductsPage: same <li> box, same image height,
// same line heights, so swapping skeleton -> real card doesn't shift the layout.
export default function ProductCardSkeleton() {
  return (
    <li aria-hidden="true" className="bg-gray-100 p-4 rounded-md shadow-md animate-pulse">
      {/* image: w-full h-48 mb-2 */}
      <div className="w-full h-48 rounded-md mb-2 bg-gray-300" />
      {/* title: text-lg line (28px) */}
      <div className="h-7 flex items-center">
        <div className="h-5 w-3/4 rounded bg-gray-300" />
      </div>
      {/* description: text-sm, 3 lines (20px each) */}
      <div className="space-y-0">
        {["w-full", "w-11/12", "w-2/3"].map((width) => (
          <div key={width} className="h-5 flex items-center">
            <div className={`h-3 ${width} rounded bg-gray-300`} />
          </div>
        ))}
      </div>
      {/* category: base text line (24px) */}
      <div className="h-6 flex items-center">
        <div className="h-4 w-1/3 rounded bg-gray-300" />
      </div>
      {/* price + rating row */}
      <div className="flex items-center justify-between mt-2 h-6">
        <div className="h-4 w-1/3 rounded bg-gray-300" />
        <div className="h-4 w-1/4 rounded bg-gray-300" />
      </div>
    </li>
  );
}
