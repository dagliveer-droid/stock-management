import { InventoryItem } from "../models/inventory-item.js";
import { ApiError } from "../utils/api-error.js";
import { formatInventoryItem } from "../utils/format-item.js";

const parseSort = (sortBy = "updatedAt", order = "desc") => {
  const allowedSortFields = new Set(["name", "quantity", "updatedAt"]);
  const safeSortBy = allowedSortFields.has(sortBy) ? sortBy : "updatedAt";
  const safeOrder = order === "asc" ? 1 : -1;

  return { [safeSortBy]: safeOrder };
};

export const listInventoryItems = async ({
  page = 1,
  limit = 10,
  search = "",
  category = "all",
  lowStockOnly = false,
  sortBy = "updatedAt",
  order = "desc",
}) => {
  const query = {};

  if (search) {
    query.name = { $regex: search, $options: "i" };
  }

  if (category && category !== "all") {
    query.category = category;
  }

  if (lowStockOnly) {
    // Low-stock filtering is computed server-side so the alerts view paginates correctly.
    query.$expr = {
      $lt: ["$quantity", "$minimumThreshold"],
    };
  }

  const [items, total] = await Promise.all([
    InventoryItem.find(query)
      .sort(parseSort(sortBy, order))
      .skip((page - 1) * limit)
      .limit(limit),
    InventoryItem.countDocuments(query),
  ]);

  return {
    data: items.map(formatInventoryItem),
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.max(1, Math.ceil(total / limit)),
    },
  };
};

export const getInventorySummary = async () => {
  const [items, totalItems, lowStockItems] = await Promise.all([
    InventoryItem.find().sort({ updatedAt: -1 }),
    InventoryItem.countDocuments(),
    InventoryItem.countDocuments({
      $expr: {
        $lt: ["$quantity", "$minimumThreshold"],
      },
    }),
  ]);

  const recentlyUpdatedItems = items
    .slice(0, 5)
    .map(formatInventoryItem);
  const lowStockPreview = items
    .filter((item) => item.quantity < item.minimumThreshold)
    .slice(0, 5)
    .map(formatInventoryItem);

  const stockByCategory = items.reduce((accumulator, item) => {
    const existing = accumulator.find((entry) => entry.category === item.category);

    if (existing) {
      existing.quantity += item.quantity;
    } else {
      accumulator.push({
        category: item.category,
        quantity: item.quantity,
      });
    }

    return accumulator;
  }, []);

  return {
    kpis: {
      totalItems,
      lowStockItems,
      recentlyUpdatedItems: recentlyUpdatedItems.length,
    },
    stockByCategory,
    recentItems: recentlyUpdatedItems,
    lowStockPreview,
  };
};

export const createInventoryItem = async (payload) => {
  const item = await InventoryItem.create(payload);
  return formatInventoryItem(item);
};

export const updateInventoryItem = async (itemId, payload) => {
  const item = await InventoryItem.findByIdAndUpdate(itemId, payload, {
    new: true,
    runValidators: true,
  });

  if (!item) {
    throw new ApiError(404, "Inventory item not found.");
  }

  return formatInventoryItem(item);
};

export const deleteInventoryItem = async (itemId) => {
  const item = await InventoryItem.findByIdAndDelete(itemId);

  if (!item) {
    throw new ApiError(404, "Inventory item not found.");
  }

  return formatInventoryItem(item);
};
