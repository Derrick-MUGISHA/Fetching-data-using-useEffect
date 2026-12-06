import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { fetchProducts } from "../api/product";
import LoadingPage from "../pages/LoadingPage";
import ProductsPage from "../components/ProductsPage";
import { RefreshCcw } from "lucide-react";
import ErrorPage from "../pages/ErrorPage";
import { useState } from "react";
import Pagination from "../components/Pagination";

const PAGE_SIZE = 12;

export const ProductQuerry = () => {
  const [page, setPage] = useState(1);
  const { data, isPending, isError, isFetching, refetch, isPlaceholderData } =
    useQuery({
      queryKey: ["products", "list", { page }],  
      queryFn: ({ signal }) =>
        fetchProducts({
          limit: PAGE_SIZE,
          skip: (page - 1) * PAGE_SIZE,
          signal,
        }),
      // select: (data) => data.products,
      placeholderData: keepPreviousData,
    });

  if (isPending)
    return (
      <LoadingPage layout="products" title="Loading Products">
        Please wait while we are Loading the products.
      </LoadingPage>
    );
  if (isError) return <ErrorPage error={isError} refetch={refetch} />;

  const totalPages = Math.ceil(data.total / PAGE_SIZE);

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
        <ProductsPage products={data} />
      </div>
    <Pagination
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
        disabled={isPlaceholderData}
      />

    </section>
  );
};
