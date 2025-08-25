export default function AccountCard({ account }) {
  const isNegative = account.balance < 0;
  const formatted = `${isNegative ? '-' : ''}$${Math.abs(account.balance).toFixed(2)}`;
  return (
    <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-lg p-4">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-neutral-500">{account.institution}</div>
          <div className="font-semibold">{account.name}</div>
          <div className="text-xs text-neutral-500">•••• {account.last4} · {account.type}</div>
        </div>
        <div className={`text-right font-semibold ${isNegative ? 'text-red-600' : 'text-emerald-600'}`}>{formatted}</div>
      </div>
      {account.limit && (
        <div className="mt-2 text-xs text-neutral-500">Limit: ${account.limit.toFixed(2)}</div>
      )}
    </div>
  );
}


