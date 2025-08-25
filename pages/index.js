import Link from "next/link";
import Image from "next/image";
import { user, netWorthSeries } from "../lib/demoData";

export default function HomePage() {
  return (
    <div className="grid gap-8">
      <section className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-lg p-8 card-hover">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <Image src={user.avatar} alt={user.name} width={96} height={96} className="rounded-full" />
          <div className="flex-1">
            <h1 className="text-3xl font-bold tracking-tight">PocketCFO</h1>
            <p className="mt-2 text-neutral-600 dark:text-neutral-300">Treat your personal finances like a business.</p>
            <p className="mt-4 text-neutral-700 dark:text-neutral-200">
              See your assets, liabilities, income, and expenses in one place. Understand your net worth and make smarter decisions.
            </p>
            <div className="mt-6 flex gap-3">
              <Link href="/dashboard" className="px-5 py-2 rounded-md bg-emerald-600 text-white hover:bg-emerald-700">Explore Demo</Link>
              <Link href="/ai-assistant" className="px-5 py-2 rounded-md border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-50 dark:hover:bg-neutral-800">Ask the AI</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="grid md:grid-cols-3 gap-6">
        {netWorthSeries.values.slice(-3).map((v, i) => (
          <div key={i} className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-lg p-4">
            <div className="text-sm text-neutral-500">Net Worth Preview</div>
            <div className="text-2xl font-semibold mt-1">${v.toLocaleString()}</div>
            <div className="text-xs text-neutral-500">{netWorthSeries.labels[netWorthSeries.labels.length - 3 + i]}</div>
          </div>
        ))}
      </section>
    </div>
  );
}


