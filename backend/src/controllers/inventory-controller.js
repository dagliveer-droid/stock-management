import { STATIONERY_CATEGORIES } from "../constants/categories.js";
import {
  createInventoryItem,
  deleteInventoryItem,
  getInventorySummary,
  listInventoryItems,
  updateInventoryItem,
} from "../services/inventory-service.js";
import { asyncHandler } from "../utils/async-handler.js";
import { validateInventoryPayload } from "../validators/inventory-validator.js";

export const getInventoryMeta = asyncHandler(async (_request, response) => {
  response.json({
    categories: STATIONERY_CATEGORIES,
  });
});

export const getInventoryDashboard = asyncHandler(async (_request, response) => {
  const summary = await getInventorySummary();
  response.json(summary);
});

export const getInventoryList = asyncHandler(async (request, response) => {
  const result = await listInventoryItems({
    page: Number(request.query.page || 1),
    limit: Number(request.query.limit || 10),
    search: request.query.search || "",
    category: request.query.category || "all",
    lowStockOnly: request.query.lowStockOnly === "true",
    sortBy: request.query.sortBy || "updatedAt",
    order: request.query.order || "desc",
  });

  response.json(result);
});

export const createItem = asyncHandler(async (request, response) => {
  const payload = validateInventoryPayload(request.body);
  const item = await createInventoryItem(payload);

  response.status(201).json({
    message: "Inventory item created successfully.",
    item,
  });
});

export const updateItem = asyncHandler(async (request, response) => {
  const payload = validateInventoryPayload(request.body);
  const item = await updateInventoryItem(request.params.itemId, payload);

  response.json({
    message: "Inventory item updated successfully.",
    item,
  });
});

export const deleteItem = asyncHandler(async (request, response) => {
  const item = await deleteInventoryItem(request.params.itemId);

  response.json({
    message: "Inventory item deleted successfully.",
    item,
  });
});
