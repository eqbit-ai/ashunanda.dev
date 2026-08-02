const THEMES = {
  orange: { a: '#3a1d06', b: '#c2620f', c: '#ffb35c', ui: '#ff8a1f' },
  violet: { a: '#1a0f36', b: '#5b2ec4', c: '#c4a6ff', ui: '#8b5cf6' },
  teal: { a: '#04231f', b: '#0d7d6c', c: '#7ff0d8', ui: '#14b8a6' },
  blue: { a: '#071a33', b: '#1657a8', c: '#8ec5ff', ui: '#3b82f6' },
  green: { a: '#0a2110', b: '#2b7a2f', c: '#a5e88b', ui: '#4ade80' },
  pink: { a: '#2c0a20', b: '#b02673', c: '#ffa8d6', ui: '#ec4899' },
  amber: { a: '#2b1c02', b: '#a97708', c: '#ffdf8a', ui: '#f59e0b' },
  slate: { a: '#101418', b: '#37424e', c: '#c3ced9', ui: '#94a3b8' },
}

/* Abstract UI rendered inside the device — a stand-in until a real
   screenshot is dropped into the project's `image` field. */
function MiniUI({ t, phone }) {
  return (
    <div className="h-full w-full bg-[#0b0d10] p-[7%]">
      <div className="flex items-center gap-[3%]">
        <span className="h-[3px] w-[3px] rounded-full bg-white/30" />
        <span className="h-[3px] w-[3px] rounded-full bg-white/30" />
        <span className="h-[3px] w-[3px] rounded-full bg-white/30" />
        <div className="ml-auto h-[5px] w-[22%] rounded-full" style={{ background: t.ui }} />
      </div>

      <div className="mt-[9%] space-y-[4%]">
        <div className="h-[7%] w-[62%] rounded-sm bg-white/85" style={{ minHeight: 9 }} />
        <div className="h-[7%] w-[44%] rounded-sm" style={{ background: t.c, minHeight: 9 }} />
      </div>

      <div className="mt-[7%] space-y-[3%]">
        <div className="h-[4px] w-[80%] rounded-full bg-white/22" />
        <div className="h-[4px] w-[68%] rounded-full bg-white/16" />
      </div>

      <div className={`mt-[9%] grid gap-[4%] ${phone ? 'grid-cols-2' : 'grid-cols-3'}`}>
        {Array.from({ length: phone ? 4 : 3 }).map((_, i) => (
          <div
            key={i}
            className="rounded-[4px] border border-white/10"
            style={{
              aspectRatio: phone ? '1/0.85' : '1/0.72',
              background: i === 0 ? `${t.ui}33` : 'rgba(255,255,255,0.05)',
            }}
          />
        ))}
      </div>

      <div className="mt-[8%] flex items-center gap-[4%]">
        <div
          className="h-[9px] w-[30%] rounded-full"
          style={{ background: t.ui }}
        />
        <div className="h-[9px] w-[20%] rounded-full bg-white/15" />
      </div>
    </div>
  )
}

function Laptop({ t, image }) {
  return (
    <div className="relative w-[86%] max-w-[27rem]">
      <div className="rounded-[14px] border border-white/25 bg-[#151a20] p-[6px] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)]">
        <div className="overflow-hidden rounded-[8px] bg-black" style={{ aspectRatio: '16/10' }}>
          {image ? (
            <img src={image} alt="" className="h-full w-full object-cover object-top" loading="lazy" />
          ) : (
            <MiniUI t={t} />
          )}
        </div>
      </div>
      <div className="mx-auto h-[7px] w-[112%] -translate-x-[5.3%] rounded-b-[10px] bg-gradient-to-b from-[#2a3038] to-[#11151a]" />
    </div>
  )
}

function Phone({ t, image }) {
  return (
    <div className="relative w-[42%] max-w-[13rem]">
      <div className="rounded-[26px] border border-white/25 bg-[#151a20] p-[5px] shadow-[0_40px_80px_-28px_rgba(0,0,0,0.9)]">
        <div
          className="relative overflow-hidden rounded-[22px] bg-black"
          style={{ aspectRatio: '9/18.5' }}
        >
          <span className="absolute left-1/2 top-[6px] z-10 h-[4px] w-[26%] -translate-x-1/2 rounded-full bg-white/25" />
          {image ? (
            <img src={image} alt="" className="h-full w-full object-cover object-top" loading="lazy" />
          ) : (
            <MiniUI t={t} phone />
          )}
        </div>
      </div>
    </div>
  )
}

export default function ProjectArt({ theme = 'slate', device = 'laptop', image = '' }) {
  const t = THEMES[theme] || THEMES.slate
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{ background: `linear-gradient(158deg, ${t.a} 0%, ${t.b} 62%, ${t.a} 100%)` }}
      />
      {/* light blooms */}
      <div
        className="absolute -left-[18%] top-[8%] h-[60%] w-[75%] rounded-full opacity-55"
        style={{ background: `radial-gradient(circle, ${t.c}66 0%, transparent 68%)`, filter: 'blur(28px)' }}
      />
      <div
        className="absolute -right-[22%] bottom-[6%] h-[55%] w-[70%] rounded-full opacity-45"
        style={{ background: `radial-gradient(circle, ${t.ui}77 0%, transparent 70%)`, filter: 'blur(34px)' }}
      />
      {/* faint grid */}
      <div
        className="absolute inset-0 opacity-[0.13]"
        style={{
          backgroundImage:
            'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
          backgroundSize: '46px 46px',
          maskImage: 'radial-gradient(70% 60% at 50% 40%, #000, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(70% 60% at 50% 40%, #000, transparent 75%)',
        }}
      />

      <div className="pj-device absolute inset-0 flex items-center justify-center pb-[26%] pt-[14%]">
        {device === 'phone' ? <Phone t={t} image={image} /> : <Laptop t={t} image={image} />}
      </div>

      {/* bottom scrim for text legibility */}
      <div className="absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-black/88 via-black/45 to-transparent" />
    </div>
  )
}
