export function Button({ onClick, loading, children, ...props }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={loading}
      {...props}
      className={`rounded-md border border-slate-300 bg-white px-3 py-1 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${props.className || ""}`}
    >
      {loading ? "Loading..." : children}
    </button>
  );
}