import { useEffect, useState } from "react";
import { apiRequest } from "../lib/api.js";

const defaultFilters = {
  page: 1,
  limit: 10,
  search: "",
  category: "all",
  lowStockOnly: false,
  sortBy: "updatedAt",
  order: "desc",
};

const createToast = (tone, title) => ({
  id: crypto.randomUUID(),
  tone,
  title,
});

export const useInventoryData = () => {
  const [dashboard, setDashboard] = useState(null);
  const [categories, setCategories] = useState([]);
  const [items, setItems] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 1,
  });
  const [filters, setFilters] = useState(defaultFilters);
  const [loading, setLoading] = useState(true);
  const [mutationLoading, setMutationLoading] = useState(false);
  const [toasts, setToasts] = useState([]);

  const fetchDashboard = async () => {
    const summary = await apiRequest("/inventory/dashboard");
    setDashboard(summary);
  };

  const fetchMeta = async () => {
    const meta = await apiRequest("/inventory/meta");
    setCategories(meta.categories);
  };

  const fetchItems = async (activeFilters) => {
    const query = new URLSearchParams(activeFilters).toString();
    const payload = await apiRequest(`/inventory?${query}`);
    setItems(payload.data);
    setPagination(payload.pagination);
  };

  const refreshAll = async () => {
    setLoading(true);

    try {
      await Promise.all([fetchMeta(), fetchDashboard(), fetchItems(filters)]);
    } catch (error) {
      setToasts((current) => [...current, createToast("error", error.message)]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const initialize = async () => {
      setLoading(true);

      try {
        await Promise.all([fetchMeta(), fetchDashboard()]);
      } catch (error) {
        setToasts((current) => [...current, createToast("error", error.message)]);
      } finally {
        setLoading(false);
      }
    };

    initialize();
  }, []);

  useEffect(() => {
    let cancelled = false;

    const fetchFilteredItems = async () => {
      setLoading(true);
      try {
        const query = new URLSearchParams(filters).toString();
        const payload = await apiRequest(`/inventory?${query}`);

        if (!cancelled) {
          setItems(payload.data);
          setPagination(payload.pagination);
        }
      } catch (error) {
        if (!cancelled) {
          setToasts((current) => [...current, createToast("error", error.message)]);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchFilteredItems();

    return () => {
      cancelled = true;
    };
  }, [filters]);

  useEffect(() => {
    if (!toasts.length) {
      return undefined;
    }

    const timeout = window.setTimeout(() => {
      setToasts((current) => current.slice(1));
    }, 3200);

    return () => window.clearTimeout(timeout);
  }, [toasts]);

  const mutate = async (requestFactory, successMessage) => {
    setMutationLoading(true);

    try {
      await requestFactory();
      // Refresh both the dashboard and table after every mutation so KPIs and alerts stay in sync.
      await Promise.all([fetchDashboard(), fetchItems(filters)]);
      setToasts((current) => [...current, createToast("success", successMessage)]);
    } catch (error) {
      const validationErrors = error.details
        ? Object.values(error.details).join(" ")
        : error.message;
      setToasts((current) => [...current, createToast("error", validationErrors)]);
      throw error;
    } finally {
      setMutationLoading(false);
    }
  };

  return {
    dashboard,
    categories,
    items,
    pagination,
    filters,
    loading,
    mutationLoading,
    toasts,
    setFilters,
    refreshAll,
    dismissToast: (toastId) =>
      setToasts((current) => current.filter((toast) => toast.id !== toastId)),
    createItem: (payload) =>
      mutate(
        () =>
          apiRequest("/inventory", {
            method: "POST",
            body: JSON.stringify(payload),
          }),
        "Item created successfully.",
      ),
    updateItem: (itemId, payload) =>
      mutate(
        () =>
          apiRequest(`/inventory/${itemId}`, {
            method: "PUT",
            body: JSON.stringify(payload),
          }),
        "Item updated successfully.",
      ),
    deleteItem: (itemId) =>
      mutate(
        () =>
          apiRequest(`/inventory/${itemId}`, {
            method: "DELETE",
          }),
        "Item deleted successfully.",
      ),
  };
};
