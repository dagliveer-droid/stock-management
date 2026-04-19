import { useEffect, useState } from "react";
import { XMarkIcon } from "@heroicons/react/24/outline";

const getInitialValues = (item) => ({
  name: item?.name || "",
  category: item?.category || "",
  quantity: item?.quantity ?? 0,
  minimumThreshold: item?.minimumThreshold ?? 0,
  notes: item?.notes || "",
});

export function InventoryFormModal({
  open,
  item,
  categories,
  onClose,
  onSave,
  isDarkMode,
}) {
  const [values, setValues] = useState(getInitialValues(item));
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setValues(getInitialValues(item));
    setErrors({});
    setSubmitting(false);
  }, [item, open]);

  if (!open) {
    return null;
  }

  const validate = () => {
    const nextErrors = {};

    if (!values.name.trim()) {
      nextErrors.name = "Item name is required.";
    }

    if (!values.category) {
      nextErrors.category = "Please select a category.";
    }

    if (Number(values.quantity) < 0) {
      nextErrors.quantity = "Quantity must be 0 or greater.";
    }

    if (Number(values.minimumThreshold) < 0) {
      nextErrors.minimumThreshold = "Minimum threshold must be 0 or greater.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validate()) {
      return;
    }

    setSubmitting(true);

    try {
      await onSave(
        {
          ...values,
          quantity: Number(values.quantity),
          minimumThreshold: Number(values.minimumThreshold),
        },
        item,
      );
    } catch {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm">
      <div
        className={`w-full max-w-2xl rounded-[32px] border p-6 shadow-soft ${
          isDarkMode ? "border-white/10 bg-slate-900" : "border-slate-200 bg-white"
        }`}
      >
        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className={`text-sm ${isDarkMode ? "text-slate-400" : "text-slate-500"}`}>Inventory item</p>
            <h2 className="text-2xl font-bold">
              {item ? "Update stationery stock" : "Add a new stationery item"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className={`rounded-2xl border p-2 ${isDarkMode ? "border-white/10" : "border-slate-200"}`}
          >
            <XMarkIcon className="h-5 w-5" />
          </button>
        </div>

        <form className="grid gap-5 sm:grid-cols-2" onSubmit={handleSubmit}>
          <Field
            label="Name"
            error={errors.name}
            className="sm:col-span-2"
            control={
              <input
                type="text"
                value={values.name}
                onChange={(event) => setValues((current) => ({ ...current, name: event.target.value }))}
                className={`w-full rounded-2xl border px-4 py-3 outline-none ${
                  isDarkMode ? "border-white/10 bg-white/5" : "border-slate-200 bg-slate-50"
                }`}
              />
            }
          />

          <Field
            label="Category"
            error={errors.category}
            control={
              <select
                value={values.category}
                onChange={(event) => setValues((current) => ({ ...current, category: event.target.value }))}
                className={`w-full rounded-2xl border px-4 py-3 outline-none ${
                  isDarkMode ? "border-white/10 bg-white/5" : "border-slate-200 bg-slate-50"
                }`}
              >
                <option value="">Select category</option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            }
          />

          <Field
            label="Quantity"
            error={errors.quantity}
            control={
              <input
                type="number"
                min="0"
                value={values.quantity}
                onChange={(event) => setValues((current) => ({ ...current, quantity: event.target.value }))}
                className={`w-full rounded-2xl border px-4 py-3 outline-none ${
                  isDarkMode ? "border-white/10 bg-white/5" : "border-slate-200 bg-slate-50"
                }`}
              />
            }
          />

          <Field
            label="Minimum threshold"
            error={errors.minimumThreshold}
            control={
              <input
                type="number"
                min="0"
                value={values.minimumThreshold}
                onChange={(event) =>
                  setValues((current) => ({ ...current, minimumThreshold: event.target.value }))
                }
                className={`w-full rounded-2xl border px-4 py-3 outline-none ${
                  isDarkMode ? "border-white/10 bg-white/5" : "border-slate-200 bg-slate-50"
                }`}
              />
            }
          />

          <Field
            label="Notes"
            className="sm:col-span-2"
            control={
              <textarea
                rows="4"
                value={values.notes}
                onChange={(event) => setValues((current) => ({ ...current, notes: event.target.value }))}
                className={`w-full rounded-2xl border px-4 py-3 outline-none ${
                  isDarkMode ? "border-white/10 bg-white/5" : "border-slate-200 bg-slate-50"
                }`}
              />
            }
          />

          <div className="sm:col-span-2 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className={`rounded-2xl border px-4 py-3 text-sm font-semibold ${
                isDarkMode ? "border-white/10" : "border-slate-200"
              }`}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-2xl bg-brand-500 px-4 py-3 text-sm font-semibold text-white disabled:opacity-60"
            >
              {submitting ? "Saving..." : item ? "Save changes" : "Create item"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function Field({ label, error, control, className = "" }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-2 block text-sm font-semibold">{label}</span>
      {control}
      {error ? <span className="mt-2 block text-sm text-rose-400">{error}</span> : null}
    </label>
  );
}
