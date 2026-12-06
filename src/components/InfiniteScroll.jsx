import { useEffect, useRef } from "react"
import ProductsPage from "./ProductsPage"
import { Button } from "./ui/Button"

export default function InfiniteScroll({
  products, hasNextPage, fetchNextPage, isFetching, isFetchingNextPage, isFetchNextPageError,
}) {
  const sentinel = useRef(null)

  useEffect(() => {
    if (!hasNextPage || isFetching || isFetchNextPageError || !window.IntersectionObserver) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        observer.disconnect()
        fetchNextPage({ cancelRefetch: false })
      }
    }, { rootMargin: "400px 0px" })
    observer.observe(sentinel.current)
    return () => observer.disconnect()
  }, [hasNextPage, isFetching, isFetchNextPageError, fetchNextPage, products.length])

  return (
    <>
      <ProductsPage products={products} skeletonCount={isFetchingNextPage ? 12 : 0} />
      <div ref={sentinel} className="h-px" aria-hidden="true" />
      <div className="py-4 text-center">
        <p role="status">
          {isFetchNextPageError && "Couldn't load more products."}
          {isFetchingNextPage && <span className="sr-only">Loading more products…</span>}
          {!hasNextPage && "You've seen all the products."}
        </p>
        {hasNextPage && !isFetchingNextPage && (
          <Button disabled={isFetching} onClick={() => fetchNextPage({ cancelRefetch: false })}>
            {isFetchNextPageError ? "Retry" : "Load more"}
          </Button>
        )}
      </div>
    </>
  )
}
