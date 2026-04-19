import { STATIONERY_CATEGORIES } from "../constants/categories.js";
import { ApiError } from "../utils/api-error.js";

const asNumber = (value) => {
  if (value === "" || value === null || value === undefined) {
    return Number.NaN;
  }

  return Number(value);
};

export const validateInventoryPayload = (payload) => {
  const errors = {};
  const name = payload.name?.trim?.() || "";
  const category = payload.category;
  const quantity = asNumber(payload.quantity);
  const minimumThreshold = asNumber(payload.minimumThreshold);
  const notes = payload.notes?.trim?.() || "";

  if (!name) {
    errors.name = "Item name is required.";
  }

  if (!STATIONERY_CATEGORIES.includes(category)) {
    errors.category = "Please select a valid category.";
  }

  if (Number.isNaN(quantity) || quantity < 0) {
    errors.quantity = "Quantity must be 0 or greater.";
  }

  if (Number.isNaN(minimumThreshold) || minimumThreshold < 0) {
    errors.minimumThreshold = "Minimum threshold must be 0 or greater.";
  }

  if (Object.keys(errors).length > 0) {
    throw new ApiError(400, "Validation failed.", errors);
  }

  return {
    name,
    category,
    quantity,
    minimumThreshold,
    notes,
  };
};
