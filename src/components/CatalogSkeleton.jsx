import ProductsPage from "./ProductsPage";

// Each skeleton copies the markup/classes of the real page it stands in for,
// so swapping skeleton -> content doesn't shift the layout.
const bar = "rounded bg-gray-300";

function CategoriesSkeleton() {
  return (
    <ul aria-hidden="true" className="mt-4 grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 animate-pulse">
      {Array.from({ length: 12 }, (_, index) => (
        <li key={index} className="rounded-md bg-gray-100 p-4 shadow-md">
          {/* text-lg line = 28px */}
          <div className="h-7 flex items-center">
            <div className={`h-5 ${["w-1/2", "w-2/3", "w-3/5", "w-3/4"][index % 4]} ${bar}`} />
          </div>
        </li>
      ))}
    </ul>
  );
}

function DetailsSkeleton() {
  return (
    <div aria-hidden="true" className="w-full p-4 animate-pulse">
      <section className="max-w-4xl mx-auto min-h-screen">
        <div className="p-4 flex flex-col gap-2">
          {/* title: text-2xl centered */}
          <div className="h-8 flex justify-center items-center">
            <div className={`h-6 w-1/2 ${bar}`} />
          </div>
          {/* image */}
          <div className="w-full aspect-square rounded-md bg-gray-300" />
          {/* description */}
          <div className="flex flex-col items-center gap-2 py-1">
            <div className={`h-4 w-11/12 ${bar}`} />
            <div className={`h-4 w-3/4 ${bar}`} />
          </div>
          {/* category pill + price */}
          <div className="flex justify-between items-center mt-2">
            <div className="h-11 w-32 rounded-md bg-gray-300" />
            <div className={`h-6 w-48 ${bar}`} />
          </div>
          {/* rating / stock / tags */}
          <div className="flex justify-between items-center mt-2">
            <div className={`h-5 w-24 ${bar}`} />
            <div className={`h-5 w-24 ${bar}`} />
            <div className="flex gap-4">
              <div className={`h-8 w-16 ${bar}`} />
              <div className={`h-8 w-16 ${bar}`} />
            </div>
          </div>
          {/* return button */}
          <div className="h-10 w-full rounded bg-gray-300 mt-4" />
        </div>
      </section>
    </div>
  );
}

export default function CatalogSkeleton({ layout, title }) {
  return (
    <>
      <p role="status" className="sr-only">{title}</p>
      {layout === "products" && <ProductsPage products={[]} skeletonCount={12} />}
      {layout === "categories" && <CategoriesSkeleton />}
      {layout === "details" && <DetailsSkeleton />}
    </>
  );
}
