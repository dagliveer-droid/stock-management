import {
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const chartColors = ["#4ade80", "#38bdf8", "#f59e0b", "#f472b6", "#22d3ee", "#a3e635"];

export function DashboardCharts({ dashboard, isDarkMode, surfaceTone, subtleTone }) {
  const stockByCategory = dashboard?.stockByCategory || [];
  const chartAxisColor = isDarkMode ? "#94a3b8" : "#64748b";
  const tooltipStyle = {
    backgroundColor: isDarkMode ? "#0f172a" : "#ffffff",
    border: "1px solid rgba(148, 163, 184, 0.2)",
    borderRadius: "16px",
  };

  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <div className={`rounded-[28px] border p-5 shadow-soft ${surfaceTone}`}>
        <div className="mb-5">
          <h2 className="text-xl font-bold">Stock by category</h2>
          <p className={`mt-1 text-sm ${subtleTone}`}>Bar chart overview of available stock units.</p>
        </div>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={stockByCategory}>
              <XAxis dataKey="category" stroke={chartAxisColor} tickLine={false} axisLine={false} />
              <YAxis stroke={chartAxisColor} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "rgba(148, 163, 184, 0.08)" }} />
              <Bar dataKey="quantity" radius={[12, 12, 0, 0]}>
                {stockByCategory.map((entry, index) => (
                  <Cell key={entry.category} fill={chartColors[index % chartColors.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className={`rounded-[28px] border p-5 shadow-soft ${surfaceTone}`}>
        <div className="mb-5">
          <h2 className="text-xl font-bold">Distribution mix</h2>
          <p className={`mt-1 text-sm ${subtleTone}`}>Pie chart showing how stock is distributed.</p>
        </div>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={stockByCategory}
                dataKey="quantity"
                nameKey="category"
                innerRadius={70}
                outerRadius={110}
                paddingAngle={3}
              >
                {stockByCategory.map((entry, index) => (
                  <Cell key={entry.category} fill={chartColors[index % chartColors.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
