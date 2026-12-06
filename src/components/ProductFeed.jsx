import { useInfiniteQuery } from "@tanstack/react-query"
import { fetchProducts } from "../api/product"
import InfiniteScroll from "./InfiniteScroll"
import LoadingPage from "../pages/LoadingPage"
import ErrorPage from "../pages/ErrorPage"


export function ProductFeed() {
  const {
    data, status,
    fetchNextPage, hasNextPage, isFetching, isFetchingNextPage, isFetchNextPageError, error, refetch
  } = useInfiniteQuery({
    queryKey: ["products", "infinite"],
    queryFn: ({ pageParam, signal }) => fetchProducts({ limit: 12, skip: pageParam, signal }),
    initialPageParam: 0,
    getNextPageParam: (lastPage) => {
      const next = lastPage.skip + lastPage.products.length
      return lastPage.products.length && next < lastPage.total ? next : undefined     // undefined = no more pages
    },
  })

  if (status === "pending") return <LoadingPage layout="products" title="Loading Products">
          Please wait while we are Loading the products.
        </LoadingPage>
  if (!data) return <ErrorPage error={error} refresh={() => refetch()} />

  return (
    <InfiniteScroll
      products={data.pages.flatMap(page => page.products)}
      hasNextPage={hasNextPage}
      fetchNextPage={fetchNextPage}
      isFetching={isFetching}
      isFetchingNextPage={isFetchingNextPage}
      isFetchNextPageError={isFetchNextPageError}
    />
  )
}
