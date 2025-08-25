export default function TransactionTable({ transactions }) {
  return (
    <div className="overflow-x-auto bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-lg">
      <table className="min-w-full text-sm">
        <thead className="bg-neutral-50 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300">
          <tr>
            <th className="text-left px-4 py-2">Date</th>
            <th className="text-left px-4 py-2">Description</th>
            <th className="text-left px-4 py-2">Category</th>
            <th className="text-right px-4 py-2">Amount</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((t) => (
            <tr key={t.id} className="border-t border-neutral-200 dark:border-neutral-800">
              <td className="px-4 py-2">{t.date}</td>
              <td className="px-4 py-2">{t.description}</td>
              <td className="px-4 py-2">{t.category}</td>
              <td className={`px-4 py-2 text-right ${t.amount < 0 ? 'text-red-600' : 'text-emerald-600'}`}>
                {t.amount < 0 ? '-' : '+'}${Math.abs(t.amount).toFixed(2)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}


