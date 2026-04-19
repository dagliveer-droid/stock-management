export const exportItemsToCsv = (items) => {
  if (!items.length) {
    return;
  }

  const headers = ["Name", "Category", "Quantity", "Minimum Threshold", "Notes", "Last Updated"];
  const rows = items.map((item) => [
    item.name,
    item.category,
    item.quantity,
    item.minimumThreshold,
    item.notes || "",
    item.updatedAt,
  ]);

  const csvContent = [headers, ...rows]
    .map((row) =>
      row
        .map((value) => `"${String(value).replaceAll('"', '""')}"`)
        .join(","),
    )
    .join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "stationery-inventory.csv";
  link.click();
  URL.revokeObjectURL(url);
};
