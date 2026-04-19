import { InventoryItem } from "../models/inventory-item.js";

const defaultInventory = [
  {
    name: "A4 Copy Paper Ream",
    category: "Paper",
    quantity: 42,
    minimumThreshold: 15,
    notes: "Primary paper stock for office printers.",
  },
  {
    name: "Blue Gel Pens",
    category: "Writing",
    quantity: 9,
    minimumThreshold: 12,
    notes: "Keep near front desk and sales desks.",
  },
  {
    name: "Sticky Notes 3x3",
    category: "Organization",
    quantity: 27,
    minimumThreshold: 10,
    notes: "Mixed pastel colors.",
  },
  {
    name: "Stapler Pins",
    category: "Desk Essentials",
    quantity: 6,
    minimumThreshold: 8,
    notes: "Compatible with heavy-duty stapler.",
  },
  {
    name: "Whiteboard Markers Set",
    category: "Writing",
    quantity: 18,
    minimumThreshold: 6,
    notes: "Conference room restock item.",
  },
  {
    name: "Printer Ink Cartridge",
    category: "Printing",
    quantity: 5,
    minimumThreshold: 4,
    notes: "Model 802XL compatible.",
  },
];

export const seedInventory = async () => {
  const itemCount = await InventoryItem.countDocuments();

  if (itemCount > 0) {
    return;
  }

  // Seed starter data only for the very first run to keep local setup friction low.
  await InventoryItem.insertMany(defaultInventory);
};
