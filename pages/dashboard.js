import ChartCard from "../components/ChartCard";
import { accounts, monthlySummary, netWorthSeries, transactions } from "../lib/demoData";

export default function DashboardPage() {
  const totalAssets = accounts.filter(a => a.balance > 0).reduce((s, a) => s + a.balance, 0);
  const totalLiabilities = accounts.filter(a => a.balance < 0).reduce((s, a) => s + Math.abs(a.balance), 0);
  const netWorth = totalAssets - totalLiabilities;
  const avgIncome = monthlySummary.reduce((s, m) => s + m.income, 0) / monthlySummary.length;
  const avgExpenses = monthlySummary.reduce((s, m) => s + m.expenses, 0) / monthlySummary.length;

  const netWorthChart = {
    labels: netWorthSeries.labels,
    datasets: [{
      label: "Net Worth",
      data: netWorthSeries.values,
      borderColor: "#059669",
      backgroundColor: "rgba(5,150,105,0.15)",
      tension: 0.35,
      fill: true,
    }]
  };

  const expenseBreak = monthlySummary[monthlySummary.length - 1].expenseBreakdown;
  const expenseChart = {
    labels: Object.keys(expenseBreak),
    datasets: [{
      data: Object.values(expenseBreak),
      backgroundColor: ["#ef4444","#f59e0b","#10b981","#3b82f6","#8b5cf6","#06b6d4","#f97316","#84cc16","#64748b"],
    }]
  };

  return (
    <div className="grid gap-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <SummaryCard title="Assets" value={`$${totalAssets.toLocaleString(undefined,{maximumFractionDigits:2})}`} />
        <SummaryCard title="Liabilities" value={`$${totalLiabilities.toLocaleString(undefined,{maximumFractionDigits:2})}`} negative />
        <SummaryCard title="Net Worth" value={`$${netWorth.toLocaleString(undefined,{maximumFractionDigits:2})}`} highlight />
        <SummaryCard title="Avg Income" value={`$${avgIncome.toFixed(0)}`} />
        <SummaryCard title="Avg Expenses" value={`$${avgExpenses.toFixed(0)}`} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ChartCard title="Net Worth Over Time" type="line" data={netWorthChart} options={{ plugins: { legend: { display: false } }, scales: { y: { beginAtZero: false } } }} />
        </div>
        <div>
          <ChartCard title="Expenses by Category (Latest Month)" type="pie" data={expenseChart} options={{ plugins: { legend: { position: 'bottom' } } }} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {accounts.map((a) => (
          <div key={a.id} className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-lg p-4">
            <div className="text-sm text-neutral-500">{a.institution}</div>
            <div className="font-semibold">{a.name}</div>
            <div className="text-xs text-neutral-500">{a.type}</div>
            <div className={`mt-2 font-semibold ${a.balance < 0 ? 'text-red-600' : 'text-emerald-600'}`}>{a.balance < 0 ? '-' : ''}${Math.abs(a.balance).toFixed(2)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SummaryCard({ title, value, negative, highlight }) {
  return (
    <div className={`rounded-lg p-4 border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 ${highlight ? 'ring-1 ring-emerald-600' : ''}`}>
      <div className="text-sm text-neutral-500">{title}</div>
      <div className={`text-2xl font-semibold ${negative ? 'text-red-600' : ''}`}>{value}</div>
    </div>
  );
}


