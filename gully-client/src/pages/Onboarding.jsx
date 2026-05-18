import { motion } from "framer-motion";
import { Check, ChevronRight, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const styles = [
  { title: "New to cricket", desc: "I want to learn the basics and enjoy the vibe." },
  { title: "Casual viewer", desc: "I watch big matches and follow highlights." },
  { title: "Regular fan", desc: "I know the stats, strategy, and momentum." },
];

// IPL teams with emoji colors instead of image imports (avoids asset dependency)
const teams = [
  { name: "Mumbai", short: "MI", color: "#1B4FA8", accent: "#D4AF37" },
  { name: "Bangalore", short: "RCB", color: "#CC0000", accent: "#D4AF37" },
  { name: "Chennai", short: "CSK", color: "#F9CD05", accent: "#0044AA" },
  { name: "Delhi", short: "DC", color: "#282968", accent: "#EF1C25" },
  { name: "Kolkata", short: "KKR", color: "#3A225D", accent: "#F5A623" },
  { name: "Rajasthan", short: "RR", color: "#EA1A85", accent: "#254AA5" },
  { name: "Hyderabad", short: "SRH", color: "#FF6B00", accent: "#000000" },
  { name: "Punjab", short: "PBKS", color: "#DCDDDF", accent: "#ED1B24" },
  { name: "Gujarat", short: "GT", color: "#1C1C1C", accent: "#1DA0E0" },
  { name: "Lucknow", short: "LSG", color: "#A0C1D1", accent: "#FFCC00" },
];

const languages = [
  { name: "Hindi", short: "अ", desc: "हिंदी में" },
  { name: "English", short: "A", desc: "In English" },
  { name: "Tamil", short: "அ", desc: "தமிழில்" },
  { name: "Telugu", short: "అ", desc: "తెలుగులో" },
];

const STEP_COUNT = 3;

export default function Onboarding() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0); // 0: language, 1: style, 2: team
  const [selectedLanguage, setSelectedLanguage] = useState("English");
  const [selectedStyle, setSelectedStyle] = useState("Regular fan");
  const [selectedTeam, setSelectedTeam] = useState("Bangalore");

  function next() {
    if (step < STEP_COUNT - 1) setStep(s => s + 1);
    else navigate("/live");
  }

  return (
    <div className="min-h-screen bg-[#020816] overflow-hidden relative">
      {/* BACKGROUND */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full blur-[140px]"
          style={{ background: "radial-gradient(circle, rgba(184,242,208,0.1) 0%, transparent 70%)" }} />
      </div>

      <div className="relative z-20 max-w-4xl mx-auto px-8 pt-10 pb-20">
        {/* LOGO + PROGRESS */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold tracking-tight text-[#b8f2d0]">GULLY</h1>
          <div className="flex justify-center gap-3 mt-6">
            {Array.from({ length: STEP_COUNT }).map((_, i) => (
              <div key={i} className={`h-[3px] rounded-full transition-all duration-500 ${
                i <= step ? "w-16 bg-[#b8f2d0]" : "w-14 bg-white/10"
              }`} />
            ))}
          </div>
        </div>

        {/* STEP 0: LANGUAGE */}
        {step === 0 && (
          <motion.section initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} className="text-center">
            <h2 className="text-5xl font-bold tracking-[-0.04em]">Choose your language</h2>
            <p className="text-white/50 text-lg mt-4">Experience the game in the dialect that feels like home.</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-12 max-w-3xl mx-auto">
              {languages.map(lang => (
                <button key={lang.name} onClick={() => setSelectedLanguage(lang.name)}
                  className={`h-[140px] rounded-[28px] border backdrop-blur-xl flex flex-col items-center justify-center transition-all duration-300 hover:scale-[1.02] cursor-pointer ${
                    selectedLanguage === lang.name
                      ? "border-[#b8f2d0] bg-[#b8f2d0]/10 scale-[1.03]"
                      : "border-white/10 bg-white/[0.03]"
                  }`}>
                  <span className="text-5xl font-bold">{lang.short}</span>
                  <span className="mt-3 text-xs uppercase tracking-[0.2em] text-white/60">{lang.name}</span>
                  <span className="mt-1 text-[10px] text-white/30">{lang.desc}</span>
                </button>
              ))}
            </div>
          </motion.section>
        )}

        {/* STEP 1: STYLE */}
        {step === 1 && (
          <motion.section initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} className="text-center">
            <h2 className="text-5xl font-bold tracking-[-0.04em]">What's your cricket style?</h2>
            <p className="text-white/50 text-lg mt-4">We'll tailor the analysis to your expertise.</p>
            <div className="mt-10 space-y-4 max-w-2xl mx-auto">
              {styles.map(style => (
                <button key={style.title} onClick={() => setSelectedStyle(style.title)}
                  className={`w-full rounded-[24px] border backdrop-blur-xl px-8 py-6 text-left transition-all duration-300 hover:-translate-y-1 cursor-pointer ${
                    selectedStyle === style.title
                      ? "border-[#b8f2d0] bg-[#b8f2d0]/10"
                      : "border-white/10 bg-white/[0.03]"
                  }`}>
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="text-2xl font-semibold">{style.title}</h3>
                      <p className="text-white/40 mt-1 text-sm">{style.desc}</p>
                    </div>
                    {selectedStyle === style.title
                      ? <div className="w-9 h-9 rounded-full bg-[#b8f2d0] flex items-center justify-center"><Check size={16} className="text-black" /></div>
                      : <ChevronRight size={24} className="text-white/30" />}
                  </div>
                </button>
              ))}
            </div>
          </motion.section>
        )}

        {/* STEP 2: TEAMS */}
        {step === 2 && (
          <motion.section initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} className="text-center">
            <h2 className="text-5xl font-bold tracking-[-0.04em]">Who are you rooting for?</h2>
            <p className="text-white/50 text-lg mt-4">Select your franchise for personalized insights.</p>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-5 mt-12 max-w-3xl mx-auto">
              {teams.map(team => (
                <button key={team.name} onClick={() => setSelectedTeam(team.name)}
                  className={`relative h-[120px] rounded-[24px] border backdrop-blur-xl flex flex-col items-center justify-center transition-all duration-300 hover:scale-[1.03] cursor-pointer ${
                    selectedTeam === team.name
                      ? "border-[#b8f2d0] bg-[#b8f2d0]/10 scale-[1.04]"
                      : "border-white/10 bg-white/[0.03]"
                  }`}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-xs"
                    style={{ background: team.color }}>
                    {team.short}
                  </div>
                  <p className="mt-3 text-[10px] uppercase tracking-[0.2em] text-white/60">{team.name}</p>
                  {selectedTeam === team.name && (
                    <div className="absolute top-3 right-3 w-5 h-5 rounded-full bg-[#ffc83d] flex items-center justify-center">
                      <Check size={12} className="text-black" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </motion.section>
        )}

        {/* FOOTER NAV */}
        <div className="mt-16 flex justify-between items-center border-t border-white/8 pt-8">
          <button onClick={() => navigate("/live")} className="uppercase tracking-[0.2em] text-xs text-white/35 hover:text-white/60 transition">
            Skip for now
          </button>
          <div className="flex items-center gap-4">
            {step > 0 && (
              <button onClick={() => setStep(s => s - 1)} className="text-white/40 hover:text-white transition text-sm">← Back</button>
            )}
            <button onClick={next}
              className="px-10 py-4 rounded-full bg-[#ffc83d] text-black font-bold text-base hover:scale-[1.03] active:scale-[0.98] transition shadow-[0_0_30px_rgba(255,200,61,0.25)] flex items-center gap-2">
              {step === STEP_COUNT - 1 ? "Let's Go" : "Continue"} <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
