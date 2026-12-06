import { useMutation, useQueryClient } from "@tanstack/react-query"
import { createProduct } from "../api/product"

const inputClass =
  "w-full rounded-md border border-gray-300 bg-white px-3 py-2 focus:outline-green-600"

export default function Form() {
  const queryClient = useQueryClient()

  const mutation = useMutation({
    mutationFn: (newProduct) => createProduct(newProduct),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] }) // refetch every products query
    },
  })

  function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const values = Object.fromEntries(new FormData(form))
    mutation.mutate(
      { ...values, price: Number(values.price) },
      { onSuccess: () => form.reset() },
    )
  }

  return (
    <main className="w-full p-4">
      <form
        onSubmit={handleSubmit}
        className="mx-auto mt-4 flex w-full max-w-md flex-col gap-4 rounded-md bg-gray-100 p-6 shadow-md"
      >
        <h1 className="text-2xl font-bold">Add product</h1>

        <label className="flex flex-col gap-1 font-semibold">
          Title
          <input className={inputClass} name="title" required />
        </label>

        <label className="flex flex-col gap-1 font-semibold">
          Price ($)
          <input className={inputClass} name="price" type="number" min="0" step="0.01" required />
        </label>

        <button
          type="submit"
          disabled={mutation.isPending}
          className="cursor-pointer rounded bg-green-500 px-4 py-2 font-bold text-white hover:bg-green-600 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {mutation.isPending ? "Adding…" : "Add product"}
        </button>

        {mutation.isError && (
          <p role="alert" className="text-red-600">
            Couldn't add the product. {mutation.error.message}
          </p>
        )}
        {mutation.isSuccess && (
          <p role="status" className="text-green-700">
            Added “{mutation.data.title}”
          </p>
        )}
      </form>
    </main>
  )
}
