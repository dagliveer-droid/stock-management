import mongoose from "mongoose";
import { STATIONERY_CATEGORIES } from "../constants/categories.js";

const inventoryItemSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    category: {
      type: String,
      required: true,
      enum: STATIONERY_CATEGORIES,
    },
    quantity: {
      type: Number,
      required: true,
      min: 0,
    },
    minimumThreshold: {
      type: Number,
      required: true,
      min: 0,
    },
    notes: {
      type: String,
      trim: true,
      maxlength: 500,
      default: "",
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

inventoryItemSchema.index({ name: 1, category: 1 });
inventoryItemSchema.index({ updatedAt: -1 });

export const InventoryItem = mongoose.model("InventoryItem", inventoryItemSchema);
