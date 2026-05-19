import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Zap, Globe, MessageSquare } from "lucide-react";

const features = [
  {
    icon: <Zap size={20} />,
    title: "Feel every pressure shift",
    desc: "Know why the room went silent after that wicket. Momentum, tension, and turning points — explained ball by ball.",
  },
  {
    icon: <Globe size={20} />,
    title: "In the language of your heart",
    desc: "Understand every cheer, every collapse, and every turning point in English, Hindi, Hinglish, or Gen-Z — whatever feels like home.",
  },
  {
    icon: <MessageSquare size={20} />,
    title: "No question is a stupid question",
    desc: "\"What's a maiden over?\" \"Why is everyone nervous?\" Ask freely. Gully never judges.",
  },
];

const moments = [
  {
    q: "Why is everyone suddenly quiet?",
    a: "Bumrah just bowled a dot ball in a death over. RCB need 14 off 6 — every ball now feels like the match.",
  },
  {
    q: "What does strike rate even mean?",
    a: "It tells you how fast a batter is scoring. Kohli's 161 means he's scoring 1.6 runs per ball — that's aggressive.",
  },
  {
    q: "Why did they review that decision?",
    a: "The batter thought the ball hit his bat before the pad. If he's right, it's not out. One review left — big risk, big moment.",
  },
];

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <div className="relative overflow-hidden min-h-screen flex flex-col">

      {/* BG GLOWS */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] rounded-full blur-[160px]"
          style={{
            background:
              "radial-gradient(circle, rgba(184,242,208,0.12) 0%, transparent 70%)",
          }}
        />

        <div
          className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full blur-[120px]"
          style={{
            background:
              "radial-gradient(circle, rgba(255,200,61,0.06) 0%, transparent 70%)",
          }}
        />

        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.5) 1px,transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
      </div>

      {/* NAVBAR */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-7 max-w-6xl mx-auto w-full">
        <h1 className="text-4xl font-extrabold tracking-tight text-[#b8f2d0]">
          GULLY
        </h1>

        <div className="hidden md:flex gap-10 text-white/50 text-sm">

          <button
            onClick={() =>
              document
                .getElementById("purpose-section")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="hover:text-white transition"
          >
            Purpose
          </button>

          <button
            onClick={() =>
              document
                .getElementById("qna-section")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="hover:text-white transition"
          >
            QnA
          </button>

          <button
            onClick={() =>
              document
                .getElementById("community-section")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="hover:text-white transition"
          >
            Community
          </button>

        </div>

        <button
          onClick={() => navigate("/onboarding")}
          className="bg-[#b8f2d0] text-black px-6 py-3 rounded-full font-semibold text-sm hover:scale-105 transition"
        >
          Open App
        </button>
      </nav>

      {/* HERO */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-6 pb-16 pt-8">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.9,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="max-w-5xl text-center"
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="uppercase tracking-[0.5em] text-[#b8f2d0] text-xs mb-8 mono"
          >
            Your AI companion for IPL
          </motion.p>

          <h1 className="text-6xl md:text-[6rem] leading-[0.93] font-extrabold tracking-[-0.04em]">
            No one should sit
            <br />
            through a match
            <br />
            <span className="text-[#b8f2d0]">
              pretending to get it.
            </span>
          </h1>

          <p className="mt-8 max-w-2xl mx-auto text-white/50 text-lg leading-relaxed">
            Millions of people watch IPL in silence — nodding along,
            afraid to ask what just happened. Gully is the friend who
            explains it all, in plain language, in real time,
            without making you feel behind.
          </p>

          <div className="flex gap-4 justify-center mt-10 flex-wrap">

            <button
              onClick={() => navigate("/onboarding")}
              className="bg-[#b8f2d0] text-black px-10 py-4 rounded-full text-base font-bold hover:scale-105 active:scale-98 transition flex items-center gap-2"
            >
              Start watching smarter
              <ArrowRight size={18} />
            </button>

            <button
              onClick={() =>
                window.open(
                  "https://www.hotstar.com/in/home",
                  "_blank"
                )
              }
              className="glass px-10 py-4 rounded-full text-base text-white hover:border-white/20 transition"
            >
              See it live
            </button>

          </div>
        </motion.div>
      </div>

      {/* PURPOSE SECTION */}
      <section
        id="purpose-section"
        className="relative z-10 max-w-6xl mx-auto px-6 pb-20 w-full"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.5,
            duration: 0.7,
          }}
          className="glass rounded-[40px] p-8 md:p-12"
        >
          <p className="uppercase tracking-[0.4em] text-[#b8f2d0] text-xs mb-8 mono">
            Gully is for you if…
          </p>

          <div className="grid md:grid-cols-2 gap-x-16 gap-y-5">

            {[
              "You smile and nod during cricket conversations you don't fully understand.",
              "You've Googled \"what is LBW\" during a live match.",
              "You want to enjoy IPL nights with family but feel one step behind.",
              "You're tired of asking questions and getting laughed at.",
              "You understand the vibe but not always the rules.",
              "You want to finally join the conversation, not just watch it.",
            ].map((line, i) => (
              <div
                key={i}
                className="flex items-start gap-4"
              >
                <span className="text-[#b8f2d0] mt-1 flex-shrink-0">
                  →
                </span>

                <p className="text-white/70 text-lg leading-snug">
                  {line}
                </p>
              </div>
            ))}

          </div>
        </motion.div>
      </section>

      {/* FEATURES */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pb-20 w-full">

        <div className="text-center mb-12">
          <p className="uppercase tracking-[0.4em] text-white/30 text-xs mono mb-4">
            What Gully does
          </p>

          <h2 className="text-4xl md:text-5xl font-extrabold tracking-[-0.03em]">
            Your smart friend
            <br />
            in the stands.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-5">

          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.4 + i * 0.1,
                duration: 0.6,
              }}
              className="glass rounded-[28px] p-7"
            >
              <div className="w-10 h-10 rounded-2xl bg-[#b8f2d0]/10 flex items-center justify-center text-[#b8f2d0] mb-5">
                {f.icon}
              </div>

              <h3 className="text-xl font-bold mb-3">
                {f.title}
              </h3>

              <p className="text-white/50 text-sm leading-relaxed">
                {f.desc}
              </p>
            </motion.div>
          ))}

        </div>
      </section>

      {/* LIVE PREVIEW */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pb-20 w-full">

        <div className="text-center mb-10">
          <p className="uppercase tracking-[0.4em] text-white/30 text-xs mono mb-4">
            Live right now
          </p>

          <h2 className="text-4xl md:text-5xl font-extrabold tracking-[-0.03em]">
            The match, finally
            <br />
            making sense.
          </h2>
        </div>

        <div className="glass rounded-[40px] p-8 md:p-10">

          <div className="flex justify-between items-center mb-8">

            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="live-dot" />

                <p className="uppercase tracking-[0.3em] text-white/40 text-xs mono">
                  Live · IPL 2025
                </p>
              </div>

              <h2 className="text-6xl font-extrabold text-[#b8f2d0]">
                174/4
              </h2>

              <p className="text-white/50 mt-2">
                RCB vs Mumbai Indians · 18.2 Overs
              </p>
            </div>

            <div className="text-right">
              <p className="text-white/40 text-xs uppercase tracking-widest mb-3">
                On strike
              </p>

              <h3 className="text-4xl font-bold">
                Kohli 84*
              </h3>

              <p className="text-white/40 text-sm mt-1">
                52 balls · SR 161.5
              </p>
            </div>

          </div>

          <div className="grid md:grid-cols-2 gap-5">

            <div className="glass rounded-[28px] p-6">
              <p className="uppercase tracking-[0.3em] text-[#b8f2d0] text-xs mb-4">
                What just happened
              </p>

              <p className="text-2xl font-bold leading-tight">
                Kohli hit a boundary through extra cover. The whole stadium stood up.
              </p>
            </div>

            <div className="glass rounded-[28px] p-6">
              <p className="uppercase tracking-[0.3em] text-[#b8f2d0] text-xs mb-4">
                Why the room went loud
              </p>

              <p className="text-lg text-white/70 leading-relaxed">
                RCB needed 14 off 10. That shot just changed everything.
                Bumrah is under pressure now — and the crowd can feel it.
              </p>
            </div>

          </div>

          <div className="mt-6 flex justify-center">
            <button
              onClick={() => navigate("/live")}
              className="bg-[#ffc83d] text-black px-8 py-3 rounded-full font-bold text-sm hover:scale-105 transition flex items-center gap-2"
            >
              Open live match
              <ArrowRight size={16} />
            </button>
          </div>

        </div>
      </section>

      {/* QNA SECTION */}
      <section
        id="qna-section"
        className="relative z-10 max-w-6xl mx-auto px-6 pb-20 w-full"
      >

        <div className="text-center mb-10">

          <p className="uppercase tracking-[0.4em] text-white/30 text-xs mono mb-4">
            Ask Gully anything
          </p>

          <h2 className="text-4xl md:text-5xl font-extrabold tracking-[-0.03em]">
            The questions you were
            <br />
            afraid to ask out loud.
          </h2>

          <p className="text-white/40 mt-4 text-lg max-w-xl mx-auto">
            Every cricket fan had a first match.
            Gully remembers that.
          </p>

        </div>

        <div className="space-y-4">

          {moments.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                delay: 0.3 + i * 0.1,
                duration: 0.6,
              }}
              className="glass rounded-[28px] p-7 grid md:grid-cols-2 gap-6 items-center"
            >

              <div>
                <p className="text-white/30 text-xs uppercase tracking-widest mb-3 mono">
                  You asked
                </p>

                <p className="text-2xl font-bold text-white leading-snug">
                  "{m.q}"
                </p>
              </div>

              <div className="border-l border-white/10 pl-6">
                <p className="text-[#b8f2d0] text-xs uppercase tracking-widest mb-3 mono">
                  Gully says
                </p>

                <p className="text-lg text-white/75 leading-relaxed">
                  {m.a}
                </p>
              </div>

            </motion.div>
          ))}

        </div>
      </section>

      {/* COMMUNITY SECTION */}
      <section
        id="community-section"
        className="relative z-10 max-w-6xl mx-auto px-6 pb-20 w-full"
      >

        <div className="text-center mb-12">

          <p className="uppercase tracking-[0.4em] text-white/30 text-xs mono mb-4">
            Community
          </p>

          <h2 className="text-4xl md:text-5xl font-extrabold tracking-[-0.03em]">
            You were never the only one confused.
          </h2>

          <p className="text-white/45 mt-5 max-w-2xl mx-auto text-lg leading-relaxed">
            Thousands of new fans, casual viewers, and curious friends are
            learning cricket together through Gully — without judgment,
            pressure, or gatekeeping.
          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-5">

          <div className="glass rounded-[28px] p-7">
            <p className="text-[#b8f2d0] text-sm uppercase tracking-widest mb-4 mono">
              Match Nights
            </p>

            <h3 className="text-2xl font-bold mb-4">
              Never feel lost during IPL again.
            </h3>

            <p className="text-white/55 leading-relaxed">
              Follow live momentum, crowd pressure, turning points,
              and emotional context in real time.
            </p>
          </div>

          <div className="glass rounded-[28px] p-7">
            <p className="text-[#b8f2d0] text-sm uppercase tracking-widest mb-4 mono">
              Safe Questions
            </p>

            <h3 className="text-2xl font-bold mb-4">
              Ask anything freely.
            </h3>

            <p className="text-white/55 leading-relaxed">
              No toxic fan culture. No “you should know this already.”
              Just clear explanations that make cricket enjoyable.
            </p>
          </div>

          <div className="glass rounded-[28px] p-7">
            <p className="text-[#b8f2d0] text-sm uppercase tracking-widest mb-4 mono">
              Shared Energy
            </p>

            <h3 className="text-2xl font-bold mb-4">
              Feel the atmosphere.
            </h3>

            <p className="text-white/55 leading-relaxed">
              Understand why the stadium exploded, why everyone went silent,
              and why one ball can change everything.
            </p>
          </div>

        </div>
      </section>

      {/* BELONGING */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pb-20 w-full">

        <div className="glass-green rounded-[40px] p-10 md:p-14 text-center">

          <p className="text-5xl md:text-6xl font-extrabold tracking-[-0.04em] leading-tight max-w-3xl mx-auto">
            Cricket was never meant to be watched alone in confusion.
          </p>

          <p className="text-white/50 text-xl mt-8 max-w-2xl mx-auto leading-relaxed">
            You deserve to feel every moment of a match night —
            the tension, the cheers, the silence, the comeback.
            Gully is here so you never miss what's really happening.
          </p>

          <button
            onClick={() => navigate("/onboarding")}
            className="mt-10 bg-[#b8f2d0] text-black px-12 py-5 rounded-full font-bold text-lg hover:scale-105 transition flex items-center gap-3 mx-auto"
          >
            Join Gully
            <ArrowRight size={20} />
          </button>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-white/5">

        <div className="max-w-6xl mx-auto px-6 py-10 flex justify-between items-center">

          <div>
            <h2 className="text-2xl font-bold text-[#b8f2d0]">
              GULLY
            </h2>

            <p className="text-white/30 text-xs mt-1">
              Cricket for everyone. Starting with you.
            </p>
          </div>

          <div className="flex gap-8 text-white/35 text-sm">

            {["Privacy", "Terms", "Accessibility"].map((l) => (
              <button
                key={l}
                className="hover:text-white transition"
              >
                {l}
              </button>
            ))}

          </div>

        </div>
      </footer>

    </div>
  );
};

export default HeroSection;