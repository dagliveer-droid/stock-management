import { Suspense, lazy, useEffect, useState } from "react";
import {
  ArchiveBoxIcon,
  Bars3Icon,
  ChartBarIcon,
  ExclamationTriangleIcon,
  MagnifyingGlassIcon,
  MoonIcon,
  PencilSquareIcon,
  PlusIcon,
  SunIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { EmptyState } from "./components/empty-state.jsx";
import { InventoryFormModal } from "./components/inventory-form-modal.jsx";
import { InventoryTable } from "./components/inventory-table.jsx";
import { KpiCard } from "./components/kpi-card.jsx";
import { LoadingOverlay } from "./components/loading-overlay.jsx";
import { Sidebar } from "./components/sidebar.jsx";
import { ToastViewport } from "./components/toast-viewport.jsx";
import { useInventoryData } from "./hooks/use-inventory-data.js";
import { exportItemsToCsv } from "./utils/export-csv.js";

const DashboardCharts = lazy(() =>
  import("./components/dashboard-charts.jsx").then((module) => ({
    default: module.DashboardCharts,
  })),
);

const navItems = [
  { id: "overview", label: "Overview", icon: ChartBarIcon },
  { id: "inventory", label: "Inventory", icon: ArchiveBoxIcon },
  { id: "alerts", label: "Low Stock", icon: ExclamationTriangleIcon },
];

export default function App() {
  const [activeView, setActiveView] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [modalState, setModalState] = useState({ open: false, item: null });
  const {
    dashboard,
    categories,
    items,
    pagination,
    filters,
    loading,
    mutationLoading,
    toasts,
    setFilters,
    createItem,
    updateItem,
    deleteItem,
    dismissToast,
    refreshAll,
  } = useInventoryData();

  useEffect(() => {
    document.documentElement.classList.toggle("light", !isDarkMode);
    document.body.classList.toggle("bg-slate-50", !isDarkMode);
  }, [isDarkMode]);

  useEffect(() => {
    setFilters((current) => ({
      ...current,
      page: 1,
      lowStockOnly: activeView === "alerts",
    }));
  }, [activeView, setFilters]);

  const handleSaveItem = async (formValues, existingItem) => {
    if (existingItem) {
      await updateItem(existingItem.id, formValues);
    } else {
      await createItem(formValues);
    }

    setModalState({ open: false, item: null });
  };

  const surfaceTone = isDarkMode
    ? "bg-white/6 border-white/10 text-slate-100"
    : "bg-white border-slate-200 text-slate-900";
  const subtleTone = isDarkMode ? "text-slate-400" : "text-slate-500";
  const pageTone = isDarkMode
    ? "text-slate-100"
    : "bg-slate-100 text-slate-900";

  return (
    <div className={`${pageTone} min-h-screen transition-colors duration-300`}>
      <ToastViewport toasts={toasts} onDismiss={dismissToast} />
      <LoadingOverlay visible={mutationLoading} label="Saving inventory changes..." />

      <div className="flex min-h-screen">
        <Sidebar
          isDarkMode={isDarkMode}
          items={navItems}
          activeView={activeView}
          onChangeView={(view) => {
            setActiveView(view);
            setSidebarOpen(false);
          }}
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        <main className="min-w-0 flex-1 px-4 py-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <header className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-start gap-3">
                <button
                  type="button"
                  className={`rounded-2xl border p-3 lg:hidden ${surfaceTone}`}
                  onClick={() => setSidebarOpen(true)}
                >
                  <Bars3Icon className="h-6 w-6" />
                </button>
                <div>
                  <p className={`mb-1 text-sm font-medium ${subtleTone}`}>Stationery Stock Management</p>
                  <h1 className="text-3xl font-extrabold tracking-tight">
                    Keep office inventory visible, healthy, and ready.
                  </h1>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsDarkMode((current) => !current)}
                  className={`inline-flex items-center gap-2 rounded-2xl border px-4 py-3 text-sm font-semibold ${surfaceTone}`}
                >
                  {isDarkMode ? <SunIcon className="h-5 w-5" /> : <MoonIcon className="h-5 w-5" />}
                  {isDarkMode ? "Light mode" : "Dark mode"}
                </button>
                <button
                  type="button"
                  onClick={() => exportItemsToCsv(items)}
                  className="inline-flex items-center gap-2 rounded-2xl border border-emerald-400/30 bg-emerald-500/15 px-4 py-3 text-sm font-semibold text-emerald-200 transition hover:bg-emerald-500/25"
                >
                  <ArchiveBoxIcon className="h-5 w-5" />
                  Export CSV
                </button>
                <button
                  type="button"
                  onClick={() => setModalState({ open: true, item: null })}
                  className="inline-flex items-center gap-2 rounded-2xl bg-brand-500 px-4 py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-brand-600"
                >
                  <PlusIcon className="h-5 w-5" />
                  Add item
                </button>
              </div>
            </header>

            <section className="mb-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              <KpiCard
                title="Total items"
                value={dashboard?.kpis.totalItems ?? 0}
                icon={ArchiveBoxIcon}
                tone={surfaceTone}
                caption="Tracked stationery products"
                subtleTone={subtleTone}
              />
              <KpiCard
                title="Low stock items"
                value={dashboard?.kpis.lowStockItems ?? 0}
                icon={ExclamationTriangleIcon}
                tone={surfaceTone}
                caption="Require replenishment soon"
                accent="warning"
                subtleTone={subtleTone}
              />
              <KpiCard
                title="Recently updated"
                value={dashboard?.kpis.recentlyUpdatedItems ?? 0}
                icon={PencilSquareIcon}
                tone={surfaceTone}
                caption="Most recent inventory changes"
                subtleTone={subtleTone}
              />
              <div className={`rounded-3xl border p-5 shadow-soft ${surfaceTone}`}>
                <p className={`text-sm ${subtleTone}`}>Operations snapshot</p>
                <p className="mt-2 text-lg font-semibold">Alerts stay proactive</p>
                <p className={`mt-3 text-sm leading-6 ${subtleTone}`}>
                  Items below threshold are highlighted across the table and grouped for quick restock actions.
                </p>
              </div>
            </section>

            <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
              <section className="space-y-6">
                <div className={`rounded-[28px] border p-4 shadow-soft sm:p-6 ${surfaceTone}`}>
                  <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                      <h2 className="text-xl font-bold">Inventory operations</h2>
                      <p className={`mt-1 text-sm ${subtleTone}`}>
                        Search, filter, sort, and update stock in real time.
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      <label className="relative min-w-[220px] flex-1">
                        <MagnifyingGlassIcon className={`pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 ${subtleTone}`} />
                        <input
                          type="search"
                          value={filters.search}
                          onChange={(event) =>
                            setFilters((current) => ({
                              ...current,
                              search: event.target.value,
                              page: 1,
                            }))
                          }
                          placeholder="Search item names"
                          className={`w-full rounded-2xl border px-11 py-3 text-sm outline-none transition focus:border-brand-500 ${surfaceTone}`}
                        />
                      </label>

                      <select
                        value={filters.category}
                        onChange={(event) =>
                          setFilters((current) => ({
                            ...current,
                            category: event.target.value,
                            page: 1,
                          }))
                        }
                        className={`rounded-2xl border px-4 py-3 text-sm outline-none transition focus:border-brand-500 ${surfaceTone}`}
                      >
                        <option value="all">All categories</option>
                        {categories.map((category) => (
                          <option key={category} value={category}>
                            {category}
                          </option>
                        ))}
                      </select>

                      <select
                        value={`${filters.sortBy}:${filters.order}`}
                        onChange={(event) => {
                          const [sortBy, order] = event.target.value.split(":");
                          setFilters((current) => ({
                            ...current,
                            sortBy,
                            order,
                          }));
                        }}
                        className={`rounded-2xl border px-4 py-3 text-sm outline-none transition focus:border-brand-500 ${surfaceTone}`}
                      >
                        <option value="updatedAt:desc">Recently updated</option>
                        <option value="name:asc">Name A-Z</option>
                        <option value="name:desc">Name Z-A</option>
                        <option value="quantity:asc">Quantity low-high</option>
                        <option value="quantity:desc">Quantity high-low</option>
                      </select>
                    </div>
                  </div>

                  {loading ? (
                    <div className="grid gap-3">
                      {Array.from({ length: 6 }).map((_, index) => (
                        <div
                          key={index}
                          className={`h-16 animate-pulse rounded-2xl ${isDarkMode ? "bg-white/5" : "bg-slate-200"}`}
                        />
                      ))}
                    </div>
                  ) : items.length === 0 ? (
                    <EmptyState
                      title="No inventory items found"
                      description="Try adjusting your search and category filters, or add your first stationery item."
                      actionLabel="Add first item"
                      onAction={() => setModalState({ open: true, item: null })}
                      isDarkMode={isDarkMode}
                    />
                  ) : (
                    <InventoryTable
                      items={items}
                      pagination={pagination}
                      filters={filters}
                      tone={surfaceTone}
                      subtleTone={subtleTone}
                      isDarkMode={isDarkMode}
                      showOnlyLowStock={activeView === "alerts"}
                      onPageChange={(page) =>
                        setFilters((current) => ({
                          ...current,
                          page,
                        }))
                      }
                      onEdit={(item) => setModalState({ open: true, item })}
                      onDelete={deleteItem}
                      onRestock={(item) => setModalState({ open: true, item })}
                    />
                  )}
                </div>

                <Suspense
                  fallback={
                    <div className={`grid gap-6 xl:grid-cols-2`}>
                      <div className={`h-80 rounded-[28px] border p-5 shadow-soft ${surfaceTone}`} />
                      <div className={`h-80 rounded-[28px] border p-5 shadow-soft ${surfaceTone}`} />
                    </div>
                  }
                >
                  <DashboardCharts
                    isDarkMode={isDarkMode}
                    dashboard={dashboard}
                    surfaceTone={surfaceTone}
                    subtleTone={subtleTone}
                  />
                </Suspense>
              </section>

              <section className="space-y-6">
                <div className={`rounded-[28px] border p-5 shadow-soft ${surfaceTone}`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-xl font-bold">Low stock watchlist</h2>
                      <p className={`mt-1 text-sm ${subtleTone}`}>
                        Critical inventory requiring attention.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveView("alerts");
                        setSidebarOpen(false);
                      }}
                      className="rounded-2xl border border-amber-400/30 bg-amber-500/10 px-3 py-2 text-xs font-semibold text-amber-200"
                    >
                      View all alerts
                    </button>
                  </div>

                  <div className="mt-5 space-y-3">
                    {dashboard?.lowStockPreview?.length ? (
                      dashboard.lowStockPreview.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setModalState({ open: true, item })}
                          className={`flex w-full items-center justify-between rounded-2xl border px-4 py-4 text-left transition ${
                            isDarkMode
                              ? "border-amber-400/20 bg-amber-500/10 hover:bg-amber-500/15"
                              : "border-amber-200 bg-amber-50 hover:bg-amber-100"
                          }`}
                        >
                          <div>
                            <p className="font-semibold">{item.name}</p>
                            <p className={`mt-1 text-sm ${subtleTone}`}>
                              {item.category} - Threshold {item.minimumThreshold}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-lg font-bold text-amber-300">{item.quantity}</p>
                            <p className={`text-xs uppercase tracking-[0.2em] ${subtleTone}`}>In stock</p>
                          </div>
                        </button>
                      ))
                    ) : (
                      <EmptyState
                        compact
                        title="No active alerts"
                        description="Your stock levels are currently healthy."
                        isDarkMode={isDarkMode}
                      />
                    )}
                  </div>
                </div>

                <div className={`rounded-[28px] border p-5 shadow-soft ${surfaceTone}`}>
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <h2 className="text-xl font-bold">Recent activity</h2>
                      <p className={`mt-1 text-sm ${subtleTone}`}>
                        Latest updated inventory items.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={refreshAll}
                      className={`rounded-2xl border px-3 py-2 text-sm font-semibold ${surfaceTone}`}
                    >
                      Refresh
                    </button>
                  </div>

                  <div className="space-y-3">
                    {(dashboard?.recentItems || []).map((item, index) => (
                      <div
                        key={item.id}
                        className={`rounded-2xl border p-4 animate-float-in ${isDarkMode ? "border-white/10 bg-white/5" : "border-slate-200 bg-slate-50"}`}
                        style={{ animationDelay: `${index * 80}ms` }}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-semibold">{item.name}</p>
                            <p className={`mt-1 text-sm ${subtleTone}`}>{item.category}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => setModalState({ open: true, item })}
                            className="rounded-2xl border border-brand-400/30 px-3 py-2 text-xs font-semibold text-brand-100"
                          >
                            Update
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            </div>
          </div>
        </main>
      </div>

      <InventoryFormModal
        open={modalState.open}
        item={modalState.item}
        categories={categories}
        onClose={() => setModalState({ open: false, item: null })}
        onSave={handleSaveItem}
        isDarkMode={isDarkMode}
      />

      {sidebarOpen ? (
        <button
          type="button"
          className="fixed inset-0 z-30 bg-slate-950/60 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar"
        >
          <XMarkIcon className="sr-only h-0 w-0" />
        </button>
      ) : null}
    </div>
  );
}
