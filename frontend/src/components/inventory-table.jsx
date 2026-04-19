import {
  ArrowTrendingUpIcon,
  PencilSquareIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";
import { formatDateTime } from "../utils/formatters.js";

export function InventoryTable({
  items,
  pagination,
  filters,
  tone,
  subtleTone,
  isDarkMode,
  showOnlyLowStock,
  onPageChange,
  onEdit,
  onDelete,
  onRestock,
}) {
  return (
    <div className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full border-separate border-spacing-y-3">
          <thead>
            <tr className={`text-left text-xs uppercase tracking-[0.2em] ${subtleTone}`}>
              <th className="px-3">Item</th>
              <th className="px-3">Category</th>
              <th className="px-3">Quantity</th>
              <th className="px-3">Threshold</th>
              <th className="px-3">Last updated</th>
              <th className="px-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr
                key={item.id}
                className={`rounded-2xl border ${tone} ${
                  item.isLowStock ? "ring-1 ring-amber-400/30" : ""
                }`}
              >
                <td className="rounded-l-2xl px-3 py-4">
                  <div>
                    <p className="font-semibold">{item.name}</p>
                    {item.notes ? <p className={`mt-1 text-sm ${subtleTone}`}>{item.notes}</p> : null}
                  </div>
                </td>
                <td className="px-3 py-4">
                  <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-200">
                    {item.category}
                  </span>
                </td>
                <td className="px-3 py-4">
                  <div className="flex items-center gap-2">
                    <span className={`text-lg font-bold ${item.isLowStock ? "text-amber-300" : ""}`}>
                      {item.quantity}
                    </span>
                    {item.isLowStock ? (
                      <span className="rounded-full bg-amber-500/15 px-2 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-amber-200">
                        Low
                      </span>
                    ) : null}
                  </div>
                </td>
                <td className="px-3 py-4">{item.minimumThreshold}</td>
                <td className={`px-3 py-4 text-sm ${subtleTone}`}>{formatDateTime(item.updatedAt)}</td>
                <td className="rounded-r-2xl px-3 py-4">
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => onEdit(item)}
                      className="inline-flex items-center gap-2 rounded-2xl border border-brand-400/30 px-3 py-2 text-xs font-semibold text-brand-100"
                    >
                      <PencilSquareIcon className="h-4 w-4" />
                      Edit
                    </button>
                    {item.isLowStock ? (
                      <button
                        type="button"
                        onClick={() => onRestock(item)}
                        className="inline-flex items-center gap-2 rounded-2xl border border-amber-400/30 bg-amber-500/10 px-3 py-2 text-xs font-semibold text-amber-200"
                      >
                        <ArrowTrendingUpIcon className="h-4 w-4" />
                        Restock
                      </button>
                    ) : null}
                    <button
                      type="button"
                      onClick={() => onDelete(item.id)}
                      className="inline-flex items-center gap-2 rounded-2xl border border-rose-400/20 px-3 py-2 text-xs font-semibold text-rose-200"
                    >
                      <TrashIcon className="h-4 w-4" />
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {!showOnlyLowStock ? (
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className={`text-sm ${subtleTone}`}>
            Showing page {pagination.page} of {pagination.totalPages} - {pagination.total} matching items
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={filters.page <= 1}
              onClick={() => onPageChange(filters.page - 1)}
              className={`rounded-2xl border px-4 py-2 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-40 ${
                isDarkMode ? "border-white/10" : "border-slate-200"
              }`}
            >
              Previous
            </button>
            <button
              type="button"
              disabled={filters.page >= pagination.totalPages}
              onClick={() => onPageChange(filters.page + 1)}
              className={`rounded-2xl border px-4 py-2 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-40 ${
                isDarkMode ? "border-white/10" : "border-slate-200"
              }`}
            >
              Next
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
