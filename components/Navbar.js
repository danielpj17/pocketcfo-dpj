import Link from "next/link";
import { useRouter } from "next/router";
import { Wallet, LayoutDashboard, Banknote, FileText, Bot, Target, User2, Home } from "lucide-react";
import clsx from "classnames";

const links = [
  { href: "/", label: "Home", icon: Home },
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/financial-statements", label: "Statements", icon: FileText },
  { href: "/bank-accounts", label: "Accounts", icon: Banknote },
  { href: "/ai-assistant", label: "AI Assistant", icon: Bot },
  { href: "/goals", label: "Goals", icon: Target },
  { href: "/profile", label: "Profile", icon: User2 },
];

export default function Navbar() {
  const { pathname } = useRouter();
  return (
    <nav className="w-full bg-white/70 dark:bg-neutral-900/70 backdrop-blur border-b border-neutral-200 dark:border-neutral-800 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <Wallet className="h-6 w-6 text-emerald-600" />
          <span>PocketCFO</span>
        </Link>
        <div className="flex items-center gap-1 overflow-x-auto">
          {links.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={clsx(
                "flex items-center gap-2 px-3 py-2 rounded-md text-sm transition-colors",
                pathname === href
                  ? "bg-emerald-600 text-white"
                  : "text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800"
              )}
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}


