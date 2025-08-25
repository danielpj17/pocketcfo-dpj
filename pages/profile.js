import Image from "next/image";
import { user, notifications } from "../lib/demoData";
import NotificationCard from "../components/NotificationCard";

export default function ProfilePage() {
  return (
    <div className="grid gap-6">
      <section className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-lg p-6 flex items-center gap-6">
        <Image src={user.avatar} alt={user.name} width={96} height={96} className="rounded-full" />
        <div>
          <h1 className="text-xl font-semibold">{user.name}</h1>
          <p className="text-neutral-600 dark:text-neutral-300">{user.email}</p>
          <p className="mt-2 text-neutral-700 dark:text-neutral-200">{user.tagline}</p>
        </div>
      </section>

      <section className="grid gap-3">
        <h2 className="text-lg font-semibold">Notifications</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {notifications.map((n) => (
            <NotificationCard key={n.id} notification={n} />
          ))}
        </div>
      </section>
    </div>
  );
}


