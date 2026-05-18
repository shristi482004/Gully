import { useState } from "react";
import { useCommentary } from "../hooks/useCommentary";
import { LANGUAGES, LANGUAGE_LABELS } from "../lib/api";

export default function LanguageCard() {
  const { commentary, language, loading, fetchCommentary } = useCommentary();

  return (
    <div className="glass rounded-[32px] p-8">
      <p className="uppercase tracking-[0.22em] text-[#b8f2d0] text-xs mb-5">Live Commentary</p>

      {/* Language tabs */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {LANGUAGES.map(lang => (
          <button
            key={lang}
            onClick={() => fetchCommentary(lang)}
            className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide uppercase transition-all ${
              language === lang
                ? "bg-[#b8f2d0] text-black"
                : "glass text-white/60 hover:text-white"
            }`}
          >
            {LANGUAGE_LABELS[lang]}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="space-y-3">
          <div className="shimmer h-5 w-full" />
          <div className="shimmer h-5 w-4/5" />
          <div className="shimmer h-5 w-2/3" />
        </div>
      ) : commentary ? (
        <p className="text-white/90 text-xl leading-relaxed italic">{commentary}</p>
      ) : (
        <button
          onClick={() => fetchCommentary("english")}
          className="text-[#b8f2d0]/60 text-sm hover:text-[#b8f2d0] transition"
        >
          Tap a language to load commentary →
        </button>
      )}
    </div>
  );
}
