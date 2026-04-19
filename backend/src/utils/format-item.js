export const formatInventoryItem = (itemDocument) => {
  const item = itemDocument.toObject ? itemDocument.toObject() : itemDocument;
  const isLowStock = item.quantity < item.minimumThreshold;

  return {
    id: item._id?.toString?.() || item.id,
    name: item.name,
    category: item.category,
    quantity: item.quantity,
    minimumThreshold: item.minimumThreshold,
    notes: item.notes || "",
    updatedAt: item.updatedAt,
    createdAt: item.createdAt,
    isLowStock,
    stockStatus: isLowStock ? "low" : "healthy",
  };
};
