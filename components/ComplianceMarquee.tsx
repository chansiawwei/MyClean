// Items are static compliance labels — no translation needed
const ITEMS = [
  'DBKL Compliance',
  'MBPJ Standards',
  'KKM Food Safety Act',
  'HACCP-Aligned Protocol',
  'ISO 22000 Principles',
  'MOH-Approved Chemicals',
]

const repeated = [...ITEMS, ...ITEMS]

export default function ComplianceMarquee() {
  return (
    <div
      className="border-y border-white/[0.06] bg-midnight-800/60 py-4 overflow-hidden"
      aria-label="Regulatory bodies we help you comply with"
    >
      <div className="marquee-track">
        {repeated.map((item, i) => (
          <span key={i} className="flex items-center gap-4">
            <span className="mx-8 text-slate-500 text-sm font-medium whitespace-nowrap">{item}</span>
            <span className="text-white/20" aria-hidden="true">·</span>
          </span>
        ))}
      </div>
    </div>
  )
}
