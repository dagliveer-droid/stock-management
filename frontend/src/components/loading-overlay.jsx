export function LoadingOverlay({ visible, label }) {
  if (!visible) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[55] flex items-center justify-center bg-slate-950/45 backdrop-blur-sm">
      <div className="rounded-3xl border border-white/10 bg-slate-900 px-6 py-5 text-center shadow-soft">
        <div className="mx-auto mb-3 h-10 w-10 animate-spin rounded-full border-4 border-emerald-300/20 border-t-emerald-300" />
        <p className="text-sm font-semibold text-slate-100">{label}</p>
      </div>
    </div>
  );
}
