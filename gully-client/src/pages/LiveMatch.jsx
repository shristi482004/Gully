import { useState } from "react";
import { Globe, Settings, UserCircle2, Sparkles, RefreshCw, TrendingUp, Mic2, Share2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useMatch } from "../hooks/useMatch";
import { useAsk } from "../hooks/useAsk";
import AskFreely from "../components/AskFreely";
import LanguageCard from "../components/LanguageCard";
import ConversationCard from "../components/ConversationCard";



const LiveMatch = () => {
  const { match, insights, momentum, loading, error, usingMockData, refetch } = useMatch();
  

  // ── Loading ──
  if (loading) {
    return (
      <div className="min-h-screen bg-[#030712] flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-[#b8f2d0]/10 flex items-center justify-center mx-auto">
            <div className="live-dot" />
          </div>
          <p className="text-[#b8f2d0] uppercase tracking-[0.3em] text-sm mono animate-pulse">Loading match…</p>
        </div>
      </div>
    );
  }

  // ── Error ──
  if (error || !match) {
    return (
      <div className="min-h-screen bg-[#030712] flex items-center justify-center">
        <div className="text-center max-w-md glass rounded-[32px] p-10">
          <p className="text-4xl mb-4">🏏</p>
          <p className="text-red-400 text-lg font-semibold">{error || "No match data available."}</p>
          <p className="text-white/40 mt-2 text-sm">Make sure the Gully server is running on port 8000.</p>
          <button onClick={refetch}
            className="mt-6 bg-[#b8f2d0] text-black px-6 py-3 rounded-full font-semibold text-sm hover:scale-105 transition">
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#030712] text-white overflow-hidden relative">
      {/* BACKGROUND */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full blur-[140px]"
          style={{ background: "radial-gradient(circle, rgba(184,242,208,0.1) 0%, transparent 70%)" }} />
        <div className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.5) 1px,transparent 1px)", backgroundSize: "120px 120px" }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-6">

        {/* NAVBAR */}
        {/* NAVBAR */}
<div className="flex items-center justify-between mb-10">
  <Link to="/" className="text-4xl font-extrabold tracking-tight text-[#b8f2d0]">
    GULLY
  </Link>

 <div className="hidden md:flex items-center gap-8 text-sm tracking-[0.2em] uppercase">

  <button
    onClick={() =>
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      })
    }
    className="pb-1 text-white/40 hover:text-white transition"
  >
    Live
  </button>

  <button
    onClick={() =>
      document
        .getElementById("share-section")
        ?.scrollIntoView({ behavior: "smooth" })
    }
    className="pb-1 text-white/40 hover:text-white transition"
  >
    Share
  </button>

  <button
    onClick={() =>
      document
        .getElementById("ask-gully-section")
        ?.scrollIntoView({ behavior: "smooth" })
    }
    className="pb-1 text-white/40 hover:text-white transition"
  >
    Ask Gully
  </button>

</div>

  <div className="flex items-center gap-4 text-[#b8f2d0]">
    <button
      onClick={refetch}
      className="hover:rotate-180 transition-transform duration-500"
    >
      <RefreshCw size={18} />
    </button>

    <Globe size={20} className="hover:opacity-70 transition" />
    <Settings size={20} className="hover:opacity-70 transition" />
    <UserCircle2 size={22} className="hover:opacity-70 transition" />
  </div>
</div>

        {/* MOCK DATA BANNER */}
        {usingMockData && (
          <div className="mb-6 rounded-2xl border border-yellow-500/25 bg-yellow-500/8 px-6 py-3 text-center text-yellow-300 text-xs tracking-wide mono fade-up">
            ⚡ Using demo match data — live API quota resets next month
          </div>
        )}

        {/* SCORE CARD */}
        <div className="glass rounded-[34px] p-8 md:p-10 fade-up-1">
          <div className="grid grid-cols-3 items-center gap-4">
            <div>
              <p className="uppercase tracking-[0.28em] text-xs text-white/30 mb-3">{match.team1}</p>
              <h1 className="text-5xl md:text-6xl font-extrabold leading-none text-[#b8f2d0]">{match.score}</h1>
              <p className="text-lg mt-2 text-white/60">{match.overs} Overs</p>
              {match.runRate > 0 && (
                <div className="flex items-center gap-4 mt-3 text-xs mono text-white/40 uppercase tracking-wide">
                  <span>CRR {match.runRate}</span>
                  {match.requiredRunRate > 0 && <><span>·</span><span>RRR {match.requiredRunRate}</span></>}
                </div>
              )}
            </div>

            <div className="flex flex-col items-center">
              <div className="flex -space-x-3 mb-3">
                <img src="https://vannewsagency.com/newsimage/vannewskohli231007114202685448.jpg" className="w-14 h-14 rounded-full border-2 border-[#0b1220]" alt="" />
                {match.partnerName && <img src="https://media.crictracker.com/media/attachments/1766829315301_Virat-Kohli.jpeg" className="w-14 h-14 rounded-full border-2 border-[#0b1220]" alt="" />}
              </div>
              <p className="text-[#b8f2d0] font-semibold text-lg text-center">
                {match.batsman} {match.batsmanRuns}* ({match.batsmanBalls})
              </p>
              {match.partnerName && (
                <p className="text-white/40 text-sm mt-1 text-center">{match.partnerName} {match.partnerRuns} ({match.partnerBalls})</p>
              )}
            </div>

            <div className="text-right">
              <div className="flex items-center justify-end gap-2 mb-4">
                <div className="live-dot" />
                <p className="uppercase tracking-[0.2em] text-xs text-[#b8f2d0] mono">{match.status}</p>
              </div>
              <p className="uppercase tracking-[0.2em] text-xs text-white/30">{match.team2}</p>
              <h3 className="text-2xl mt-2 font-semibold">{match.bowler}</h3>
              <p className="text-[#b8f2d0] text-3xl font-bold mt-2 mono">{match.bowlerFigures}</p>
            </div>
          </div>

          {/* MOMENTUM BARS */}
          {momentum && (
            <div className="mt-8 pt-6 border-t border-white/6 grid grid-cols-4 gap-6">
              <div>
                <p className="text-white/35 text-[10px] uppercase tracking-widest mb-2 mono">Excitement</p>
                <div className="h-1 rounded-full bg-white/10 overflow-hidden mb-1">
                  <div className="h-full bg-[#b8f2d0] rounded-full" style={{ width: `${momentum.excitementScore}%` }} />
                </div>
                <p className="text-[#b8f2d0] text-xs mono">{momentum.excitementScore}/100</p>
              </div>
              <div>
                <p className="text-white/35 text-[10px] uppercase tracking-widest mb-2 mono">Pressure</p>
                <div className="h-1 rounded-full bg-white/10 overflow-hidden mb-1">
                  <div className="h-full bg-[#ffc83d] rounded-full" style={{ width: `${momentum.pressureLevel}%` }} />
                </div>
                <p className="text-[#ffc83d] text-xs mono">{momentum.pressureLevel}/100</p>
              </div>
              <div>
                <p className="text-white/35 text-[10px] uppercase tracking-widest mb-2 mono">Dominating</p>
                <p className="text-white text-xs font-medium capitalize">{momentum.dominanceShift}</p>
              </div>
              <div>
                <p className="text-white/35 text-[10px] uppercase tracking-widest mb-2 mono">Mood</p>
                <p className="text-white text-xs font-medium">{momentum.moodLabel}</p>
              </div>
            </div>
          )}
        </div>

        {/* INSIGHT CARDS */}
        <div className="grid md:grid-cols-2 gap-6 mt-6 fade-up-2">
          <div className="glass rounded-[32px] p-8 min-h-[240px] flex flex-col">
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp size={14} className="text-[#b8f2d0]" />
              <p className="text-[#b8f2d0] uppercase tracking-[0.22em] text-xs">What Happened</p>
            </div>
            <h2 className="text-3xl md:text-4xl leading-tight font-bold flex-1">
              {insights?.whatHappened || <span className="text-white/30">Fetching insight…</span>}
            </h2>
          </div>

          <div className="glass rounded-[32px] p-8 min-h-[240px] flex flex-col">
            <div className="flex items-center gap-2 mb-6">
              <Sparkles size={14} className="text-[#b8f2d0]" />
              <p className="text-[#b8f2d0] uppercase tracking-[0.22em] text-xs">Why This Matters</p>
            </div>
            <div className="border-l-2 border-[#b8f2d0] pl-5 flex-1">
              <p className="text-xl md:text-2xl leading-relaxed italic text-white/85">
                {insights?.whyItMatters || "AI analysis loading…"}
              </p>
            </div>
            {insights?.beginnerTip && (
              <div className="mt-6 border-t border-white/8 pt-5">
                <p className="text-white/50 text-base leading-relaxed">💡 {insights.beginnerTip}</p>
              </div>
            )}
          </div>
        </div>

        {/* HERO MOMENT + CROWD MOOD */}
        {insights && (
          <div className="grid md:grid-cols-2 gap-5 mt-5 fade-up-3">
            <div className="glass rounded-[28px] p-6 flex gap-4">
              <div className="w-12 h-12 rounded-full bg-[#b8f2d0]/12 flex items-center justify-center flex-shrink-0 text-[#b8f2d0] text-lg font-bold">★</div>
              <div>
                <p className="text-[#b8f2d0] uppercase tracking-[0.18em] text-[10px] mb-2 mono">Hero Moment</p>
                <p className="text-base leading-relaxed text-white/90">{insights.heroMoment}</p>
              </div>
            </div>
            <div className="glass rounded-[28px] p-6 flex gap-4">
              <div className="w-12 h-12 rounded-full bg-[#b8f2d0]/12 flex items-center justify-center flex-shrink-0 text-[#b8f2d0] text-lg font-bold">@</div>
              <div>
                <p className="text-[#b8f2d0] uppercase tracking-[0.18em] text-[10px] mb-2 mono">Crowd Mood</p>
                <p className="text-base leading-relaxed text-white/90">{insights.crowdMood}</p>
              </div>
            </div>
          </div>
        )}

        {/* BOTTOM ROW: Commentary + Share */}
        <div className="grid md:grid-cols-2 gap-5 mt-5 fade-up-4">
          <LanguageCard />
         <section id="share-section">
    <ConversationCard />
  </section>
        </div>

        {/* ASK GULLY */}
        <section id="ask-gully-section">
        <div className="mt-6 fade-up-4">
          <div className="flex items-center gap-2 mb-4">
            <Mic2 size={14} className="text-[#b8f2d0]" />
            <p className="text-[#b8f2d0] uppercase tracking-[0.22em] text-xs">Ask Gully</p>
          </div>
          <AskFreely />
        </div>
</section>
      </div>
    </div>
  );
};

export default LiveMatch;
