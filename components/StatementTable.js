export default function StatementTable({ title, rows, totalLabel = "Total", valueKey = "amount" }) {
  const total = rows.reduce((s, r) => s + (r[valueKey] || 0), 0);
  return (
    <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-lg overflow-hidden">
      <div className="px-4 py-3 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
        <h3 className="font-semibold text-sm">{title}</h3>
      </div>
      <table className="min-w-full text-sm">
        <thead className="bg-neutral-50 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300">
          <tr>
            <th className="text-left px-4 py-2">Account</th>
            <th className="text-right px-4 py-2">Amount</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, idx) => (
            <tr key={idx} className="border-t border-neutral-200 dark:border-neutral-800">
              <td className="px-4 py-2">{r.account}</td>
              <td className="px-4 py-2 text-right">${(r[valueKey] || 0).toFixed(2)}</td>
            </tr>
          ))}
          <tr className="border-t border-neutral-200 dark:border-neutral-800 font-semibold">
            <td className="px-4 py-2">{totalLabel}</td>
            <td className="px-4 py-2 text-right">${total.toFixed(2)}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}


