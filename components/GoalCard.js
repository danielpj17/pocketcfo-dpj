export default function GoalCard({ goal }) {
  const progress = Math.min(100, Math.round((goal.currentAmount / goal.targetAmount) * 100));
  return (
    <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-lg p-4">
      <div className="flex items-center justify-between">
        <h4 className="font-medium">{goal.title}</h4>
        <span className="text-xs text-neutral-500">Due {goal.deadline}</span>
      </div>
      <div className="mt-3">
        <div className="h-2 bg-neutral-200 dark:bg-neutral-800 rounded-full overflow-hidden">
          <div className="h-full bg-emerald-600" style={{ width: `${progress}%` }} />
        </div>
        <div className="mt-2 text-sm flex justify-between text-neutral-600 dark:text-neutral-300">
          <span>${goal.currentAmount.toFixed(2)} of ${goal.targetAmount.toFixed(2)}</span>
          <span>{progress}%</span>
        </div>
      </div>
    </div>
  );
}


