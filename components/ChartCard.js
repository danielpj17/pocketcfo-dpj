import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, ArcElement, BarElement, Tooltip, Legend } from "chart.js";
import { Line, Pie, Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, ArcElement, BarElement, Tooltip, Legend);

export default function ChartCard({ title, type = "line", data, options }) {
  const ChartComp = type === "pie" ? Pie : type === "bar" ? Bar : Line;
  return (
    <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-lg p-4 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-sm">{title}</h3>
      </div>
      <div className="h-64">
        <ChartComp data={data} options={options} />
      </div>
    </div>
  );
}


