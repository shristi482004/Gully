import { useMatch } from "../hooks/useMatch";

export default function MatchHeader() {
  const { match, momentum, usingMockData } = useMatch();

  if (!match) return null;

  return (
    <div className="glass rounded-[36px] p-10">
      {usingMockData && (
        <div className="mb-6 -mt-4 rounded-xl border border-yellow-500/20 bg-yellow-500/8 px-4 py-2 text-center text-yellow-300 text-xs tracking-wide mono">
          ⚡ Demo data — live API coming soon
        </div>
      )}
      <div className="grid grid-cols-3 items-center gap-6">
        <div>
          <p className="uppercase tracking-[0.28em] text-xs text-white/35 mb-3">{match.team1}</p>
          <h1 className="text-5xl md:text-6xl font-extrabold leading-none text-[#b8f2d0]">{match.score}</h1>
          <p className="text-xl mt-2 text-white/60">{match.overs} overs</p>
        </div>
        <div className="flex flex-col items-center">
          <div className="flex -space-x-3 mb-3">
            <img src="https://i.pravatar.cc/100?img=12" className="w-14 h-14 rounded-full border-2 border-[#0b1220]" alt="" />
            {match.partnerName && <img src="https://i.pravatar.cc/100?img=18" className="w-14 h-14 rounded-full border-2 border-[#0b1220]" alt="" />}
          </div>
          <p className="text-[#b8f2d0] font-semibold text-lg">{match.batsman} {match.batsmanRuns}* ({match.batsmanBalls})</p>
          {match.partnerName && <p className="text-white/40 text-sm mt-1">{match.partnerName} {match.partnerRuns} ({match.partnerBalls})</p>}
        </div>
        <div className="text-right">
          <div className="flex items-center justify-end gap-2 mb-4">
            <div className="live-dot" />
            <p className="uppercase tracking-[0.25em] text-xs text-[#b8f2d0]">{match.status}</p>
          </div>
          <p className="uppercase tracking-[0.2em] text-xs text-white/35">{match.team2}</p>
          <h3 className="text-2xl mt-2 font-semibold">{match.bowler}</h3>
          <p className="text-[#b8f2d0] text-3xl font-bold mt-2 mono">{match.bowlerFigures}</p>
        </div>
      </div>
      {momentum && (
        <div className="mt-8 pt-6 border-t border-white/6 grid grid-cols-3 gap-4">
          <div>
            <p className="text-white/35 text-xs uppercase tracking-widest mb-2">Excitement</p>
            <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
              <div className="h-full bg-[#b8f2d0] rounded-full bar-fill" style={{ "--target-width": `${momentum.excitementScore}%`, width: `${momentum.excitementScore}%` }} />
            </div>
            <p className="text-[#b8f2d0] text-sm mono mt-1">{momentum.excitementScore}/100</p>
          </div>
          <div>
            <p className="text-white/35 text-xs uppercase tracking-widest mb-2">Pressure</p>
            <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
              <div className="h-full bg-[#ffc83d] rounded-full" style={{ width: `${momentum.pressureLevel}%` }} />
            </div>
            <p className="text-[#ffc83d] text-sm mono mt-1">{momentum.pressureLevel}/100</p>
          </div>
          <div className="text-right">
            <p className="text-white/35 text-xs uppercase tracking-widest mb-2">Mood</p>
            <p className="text-white text-sm font-medium">{momentum.moodLabel}</p>
            <p className="text-white/40 text-xs mt-1">{momentum.dominanceShift === "batting" ? "Batters dominating" : "Bowlers in control"}</p>
          </div>
        </div>
      )}
    </div>
  );
}
