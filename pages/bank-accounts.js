import { accounts, transactions } from "../lib/demoData";
import AccountCard from "../components/AccountCard";
import TransactionTable from "../components/TransactionTable";
import { useMemo, useState } from "react";

export default function BankAccountsPage() {
  const [filter, setFilter] = useState("all");
  const [type, setType] = useState("all");

  const filteredTx = useMemo(() => {
    return transactions.filter((t) => (filter === "all" ? true : t.date.startsWith(filter)) && (type === 'all' ? true : accounts.find(a => a.id === t.accountId)?.type === type));
  }, [filter, type]);

  const months = ["2024-12","2024-11","2024-10","2024-09","2024-08","2024-07","2024-06"];
  const uniqueTypes = Array.from(new Set(accounts.map(a => a.type)));

  return (
    <div className="grid gap-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {accounts.map((a) => (
          <AccountCard key={a.id} account={a} />
        ))}
      </div>

      <div className="flex items-center gap-3">
        <select value={filter} onChange={(e) => setFilter(e.target.value)} className="px-3 py-2 rounded-md border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900">
          <option value="all">All months</option>
          {months.map((m) => (
            <option key={m} value={m}>{m}</option>
          ))}
        </select>
        <select value={type} onChange={(e) => setType(e.target.value)} className="px-3 py-2 rounded-md border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900">
          <option value="all">All account types</option>
          {uniqueTypes.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>

      <TransactionTable transactions={filteredTx} />
    </div>
  );
}


