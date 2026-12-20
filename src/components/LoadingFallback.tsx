export function LoadingFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[55vh] flex-col items-center justify-center gap-4"
    >
      <div className="h-9 w-9 animate-spin rounded-full border-2 border-cyan-400/20 border-t-cyan-400" />
      <span className="text-sm text-slate-400">Loading page…</span>
    </div>
  );
}
