export default function InsightCard({ title, content, icon, accent = false }) {
  return (
    <div className={`rounded-[32px] p-8 min-h-[220px] flex flex-col ${accent ? "glass-green" : "glass"}`}>
      <p className="uppercase tracking-[0.22em] text-[#b8f2d0] text-xs mb-4">{icon && <span className="mr-2">{icon}</span>}{title}</p>
      <p className="text-2xl md:text-3xl leading-snug font-semibold flex-1">{content || <span className="shimmer h-8 w-3/4 block" />}</p>
    </div>
  );
}
