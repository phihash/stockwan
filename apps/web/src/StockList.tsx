const samples = [
  { name: 'ティッシュ', category: '日用品', count: 3, unit: '箱', color: 'bg-sky-50 text-sky-700',
    icon: 'M2 10h20v10H2z M7 13h10 M9 10 7 4q3 2 5 0t5 0l-2 6' },
  { name: '化粧水', category: 'スキンケア', count: 1, unit: '本', color: 'bg-rose-50 text-rose-700',
    icon: 'M9 7V2h6v5 M9 7h6q2 0 2 2v11q0 2-2 2H9q-2 0-2-2V9q0-2 2-2Z M10 12h4 M11 15h2' },
  { name: '洗濯洗剤', category: '洗濯', count: 2, unit: '袋', color: 'bg-indigo-50 text-indigo-700',
    icon: 'M4 8 9 3l3 2h8l-1 5 1 11H4l1-11Z M5 7 3 5l4-4 2 2 M12 10q-6 7 0 8 6-1 0-8Z' },
  { name: 'シャンプー', category: 'バス用品', count: 2, unit: '本', color: 'bg-teal-50 text-teal-700',
    icon: 'M8 2h8l3 2 M12 2v4 M9 9V6h6v3 M9 9h6a3 3 0 0 1 3 3v10H6V12a3 3 0 0 1 3-3Z M10 15h4' },
  { name: 'トイレットペーパー', category: '日用品', count: 6, unit: 'ロール', color: 'bg-sky-50 text-sky-700',
    icon: 'M3 7a8 4 0 1 0 16 0 8 4 0 1 0-16 0 M9 7h4 M3 7v10q0 4 8 4h3V11 M19 7v6q0 4 3 6h-8' },
  { name: '食器用スポンジ', category: 'キッチン', count: 4, unit: '個', color: 'bg-amber-50 text-amber-700',
    icon: 'M2 9a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2Z M2 15h20 M6 10h.5 M11 12h.5 M16 9h.5' },
]

export default function StockList() {
  return (
    <>
      <div className="mb-4 flex items-baseline justify-between">
        <h2 className="font-round text-xl font-black">ストックリスト</h2>
        <span className="text-sm text-slate-600">{samples.length}品目</span>
      </div>
      <ul className="divide-y divide-slate-100 rounded-2xl bg-white px-3 shadow-sm min-[360px]:px-4">
        {samples.map(item => (
          <li key={item.name} className="flex items-center gap-2 py-4 min-[360px]:gap-3">
            <div className={`grid size-11 shrink-0 place-items-center rounded-xl ${item.color}`}>
              <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d={item.icon} />
              </svg>
            </div>
            <div>
              <p className="font-semibold">{item.name}</p>
              <p className="mt-0.5 text-xs text-slate-500">{item.category}</p>
            </div>
            <p className="ml-auto shrink-0 text-right">
              <span className="text-xl font-bold tabular-nums">{item.count}</span>
              <span className="ml-1 text-xs text-slate-600">{item.unit}</span>
            </p>
          </li>
        ))}
      </ul>
    </>
  )
}
