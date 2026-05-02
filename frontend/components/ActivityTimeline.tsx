export default function ActivityTimeline({ activities }: any) {
  return (
    <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
      <h2 className="mb-4 font-semibold">🕒 Activity</h2>

      <div className="space-y-4">
        {activities.map((a: any, i: number) => (
          <div key={i} className="flex gap-3 text-sm">
            <div className="w-2 h-2 bg-blue-400 rounded-full mt-2"></div>

            <div>
              <p>{a.text}</p>
              <span className="text-zinc-500 text-xs">{a.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}