export default function PageLoader() {
  return (
    <div
      role="status"
      aria-label="Loading"
      className="flex min-h-[60vh] flex-col items-center justify-center gap-4"
    >
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-brand border-t-black" />
      <span className="font-brand text-lg font-semibold">Lulita</span>
    </div>
  );
}