export default function NotificationCard({ notification }) {
  const color = notification.type === 'bill' ? 'bg-amber-100 text-amber-800' : notification.type === 'income' ? 'bg-emerald-100 text-emerald-800' : 'bg-blue-100 text-blue-800';
  return (
    <div className={`rounded-md px-3 py-2 text-sm ${color}`}>
      <div className="font-medium">{notification.title}</div>
      <div className="text-xs opacity-80">{notification.date}</div>
    </div>
  );
}


