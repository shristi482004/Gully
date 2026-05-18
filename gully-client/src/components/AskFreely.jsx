import { Sparkles, Send } from "lucide-react";
import { useAsk } from "../hooks/useAsk";

export default function AskFreely() {
  const { question, setQuestion, answer, asking, ask } = useAsk();

  return (
    <div className="space-y-4">
      {answer && (
        <div className="glass-green rounded-[24px] p-6 fade-up">
          <p className="text-[#b8f2d0] uppercase tracking-[0.18em] text-xs mb-3 mono">Gully says</p>
          <p className="text-white/90 text-lg leading-relaxed">{answer}</p>
        </div>
      )}
      <div className="glass rounded-full flex items-center px-3 py-3 gap-3">
        <div className="w-12 h-12 rounded-full bg-[#b8f2d0] flex items-center justify-center text-black flex-shrink-0">
          <Sparkles size={20} />
        </div>
        <input
          type="text"
          value={question}
          onChange={e => setQuestion(e.target.value)}
          onKeyDown={e => e.key === "Enter" && ask()}
          placeholder="Ask GULLY about the match tactics..."
          className="flex-1 bg-transparent text-base outline-none text-white placeholder:text-white/30"
        />
        <button
          onClick={ask}
          disabled={asking || !question.trim()}
          className="bg-[#b8f2d0] hover:bg-[#a3e9c0] disabled:opacity-40 transition text-black px-6 py-3 rounded-full font-semibold tracking-[0.15em] uppercase text-xs flex items-center gap-2"
        >
          {asking ? <span className="animate-pulse">···</span> : <><Send size={14} /> Send</>}
        </button>
      </div>
    </div>
  );
}
