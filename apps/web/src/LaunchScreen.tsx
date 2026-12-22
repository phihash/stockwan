export default function LaunchScreen() {
  return (
    <main role="status" className="grid min-h-dvh place-content-center justify-items-center bg-[#f5faf5] text-emerald-900">
      <svg aria-hidden="true" width="144" height="128" viewBox="0 0 144 128">
        <ellipse cx="72" cy="116" rx="46" ry="5" fill="#dbeee3" />
        <path fill="#f8bb54" d="M17 38q1 9 8 10-7 1-8 10-1-9-8-10 7-1 8-10M123 14q1 12 10 13-9 1-10 13-1-12-10-13 9-1 10-13" />
        <g stroke="#45372c" strokeWidth="3.5" strokeLinejoin="round">
          <path fill="#fff8e9" d="M34 63C30 4 114 4 110 63Q109 88 72 88T34 63Z" />
          <path fill="#c5814b" d="M53 24C44 15 31 23 26 45S44 64 47 48ZM91 24C100 15 113 23 118 45S100 64 97 48Z" />
          <path strokeLinecap="round" fill="none" d="M72 58v4m-8 0q4 6 8 0 4 6 8 0" />
          <rect x="30" y="76" width="84" height="39" rx="7" fill="#55c798" />
          <rect x="25" y="72" width="94" height="14" rx="4" fill="#88dfb5" />
          <g fill="#fff8e9">
            <rect x="40" y="66" width="19" height="15" rx="7" />
            <rect x="85" y="66" width="19" height="15" rx="7" />
          </g>
        </g>
        <g fill="#392f29">
          <circle cx="56" cy="48" r="3.6" /><circle cx="88" cy="48" r="3.6" />
          <ellipse cx="72" cy="55" rx="5" ry="3.8" />
        </g>
        <ellipse cx="51" cy="57" rx="6" ry="3.5" fill="#ffb499" />
        <ellipse cx="93" cy="57" rx="6" ry="3.5" fill="#ffb499" />
        <path d="M72 108q-14-10-8-14 4-3 8 2 4-5 8-2 6 4-8 14" fill="#fff8e9" />
      </svg>
      <h1 className="font-round mt-2 text-3xl font-black tracking-wide">ストックワン</h1>
      <p className="font-round mt-5 flex items-center gap-1 font-black tracking-widest text-emerald-700">
        起動中
        {[0, 1, 2].map(i => (
          <span key={i} className="size-1.5 rounded-full bg-emerald-500 motion-safe:animate-bounce" style={{ animationDelay: `${i * 140}ms` }} />
        ))}
      </p>
    </main>
  )
}
