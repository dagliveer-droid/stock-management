export function KpiCard({
  title,
  value,
  icon: Icon,
  tone,
  caption,
  accent = "brand",
  subtleTone = "text-slate-400",
}) {
  const iconTone =
    accent === "warning"
      ? "bg-amber-500/15 text-amber-200"
      : "bg-emerald-500/15 text-emerald-200";

  return (
    <div className={`rounded-3xl border p-5 shadow-soft ${tone}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className={`text-sm ${subtleTone}`}>{title}</p>
          <p className="mt-4 text-4xl font-extrabold tracking-tight">{value}</p>
        </div>
        <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${iconTone}`}>
          <Icon className="h-6 w-6" />
        </div>
      </div>
      <p className={`mt-4 text-sm ${subtleTone}`}>{caption}</p>
    </div>
  );
}
