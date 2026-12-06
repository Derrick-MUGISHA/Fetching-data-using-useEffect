import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "../api/product";
// import { useState } from "react";
import LoadingPage from "../pages/LoadingPage";
import ErrorPage from "../pages/ErrorPage";
import { RefreshCcw } from "lucide-react";
// import ProductsPage from "../components/ProductsPage";
import InfiniteScroll from "../components/InfiniteScroll";


export function ProductQuerry2() {
//   const [page, setPage] = useState(1);
  const { data, isPending, isError, isFetching, refetch, isPlaceholderData } =
    useQuery({
      queryKey: ["products", "list",],  
      queryFn: ({ signal }) =>
        fetchProducts({
            limit: {},
            skip: {},
            signal,
        }),
      // select: (data) => data.products,
    //   placeholderData: keepPreviousData,
    });

  if (isPending)
    return (
      <LoadingPage layout="products" title="Loading Products">
        Please wait while we are Loading the products.
      </LoadingPage>
    );
  if (isError) return <ErrorPage error={isError} refetch={refetch} />;

//   const totalPages = Math.ceil(data.total / PAGE_SIZE);

  return (
    <section aria-busy={isFetching}>
      <div
        className={
          isPlaceholderData
            ? "opacity-60 transition-opacity"
            : "transition-opacity"
        }
      >
        {isFetching && <RefreshCcw />}
        <InfiniteScroll products={data} />
      </div>
    {/* <Pagination
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
        disabled={isPlaceholderData}
      /> */}

    </section>
  );
}