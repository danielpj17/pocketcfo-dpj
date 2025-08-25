import StatementTable from "../components/StatementTable";
import ChartCard from "../components/ChartCard";
import { incomeStatement, balanceSheet, cashFlow, monthlySummary } from "../lib/demoData";

export default function FinancialStatementsPage() {
  const incomeChart = {
    labels: monthlySummary.map((m) => m.label),
    datasets: [
      { label: "Income", data: monthlySummary.map((m) => m.income), borderColor: "#10b981" },
      { label: "Expenses", data: monthlySummary.map((m) => m.expenses), borderColor: "#ef4444" },
    ],
  };

  return (
    <div className="grid gap-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="grid gap-6">
            <section className="grid gap-3">
              <h2 className="text-lg font-semibold">Income Statement</h2>
              <StatementTable title="Revenue" rows={incomeStatement.revenue} />
              <StatementTable title="Expenses" rows={incomeStatement.expenses} />
              <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-lg p-4">
                <div className="text-sm text-neutral-500">Net Income</div>
                <div className={`text-2xl font-semibold ${incomeStatement.netIncome < 0 ? 'text-red-600' : 'text-emerald-600'}`}>${incomeStatement.netIncome.toFixed(2)}</div>
              </div>
            </section>

            <section className="grid gap-3">
              <h2 className="text-lg font-semibold">Balance Sheet</h2>
              <StatementTable title={`Assets (${balanceSheet.date})`} rows={balanceSheet.assets} />
              <StatementTable title="Liabilities" rows={balanceSheet.liabilities} />
              <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-lg p-4">
                <div className="text-sm text-neutral-500">Equity</div>
                <div className="text-2xl font-semibold">${balanceSheet.equity.toFixed(2)}</div>
              </div>
            </section>

            <section className="grid gap-3">
              <h2 className="text-lg font-semibold">Cash Flow Statement</h2>
              <StatementTable title={`Cash Flows (${cashFlow.period})`} rows={[
                { account: 'Operating', amount: cashFlow.operating },
                { account: 'Investing', amount: cashFlow.investing },
                { account: 'Financing', amount: cashFlow.financing },
              ]} />
              <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-lg p-4">
                <div className="text-sm text-neutral-500">Net Change in Cash</div>
                <div className={`text-2xl font-semibold ${cashFlow.netChange < 0 ? 'text-red-600' : 'text-emerald-600'}`}>${cashFlow.netChange.toFixed(2)}</div>
              </div>
            </section>
          </div>
        </div>
        <div>
          <ChartCard title="Income vs Expenses" type="line" data={incomeChart} options={{ plugins: { legend: { position: 'bottom' } }, scales: { y: { beginAtZero: false } } }} />
        </div>
      </div>
    </div>
  );
}


