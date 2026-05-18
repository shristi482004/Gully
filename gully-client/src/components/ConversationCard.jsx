import { useState } from "react";
import { useShareable } from "../hooks/useShareable";
import { Copy, Check, Share2, Twitter, MessageCircle, Instagram } from "lucide-react";

export default function ConversationCard() {
  const { shareable, loading, fetchShareable, copied, copyToClipboard } = useShareable();
  const [open, setOpen] = useState(false);

  function toggle() {
    if (!open && !shareable) fetchShareable();
    setOpen(o => !o);
  }

  return (
    <div className="glass rounded-[32px] p-8">
      <div className="flex items-center justify-between mb-5">
        <p className="uppercase tracking-[0.22em] text-[#b8f2d0] text-xs">Share The Moment</p>
        <button
          onClick={toggle}
          className="flex items-center gap-2 bg-[#b8f2d0]/10 hover:bg-[#b8f2d0]/20 text-[#b8f2d0] px-4 py-2 rounded-full text-xs font-semibold transition"
        >
          <Share2 size={14} /> {open ? "Hide" : "Generate"}
        </button>
      </div>

      {!open && (
        <p className="text-white/40 text-sm leading-relaxed">
          Generate ready-to-share content for WhatsApp, Twitter & Instagram.
        </p>
      )}

      {open && loading && (
        <div className="space-y-3">
          <div className="shimmer h-16 w-full rounded-2xl" />
          <div className="shimmer h-16 w-full rounded-2xl" />
        </div>
      )}

      {open && shareable && (
        <div className="space-y-4">
          {[
            { key: "whatsapp", icon: <MessageCircle size={16} />, label: "WhatsApp", text: shareable.whatsapp },
            { key: "twitter", icon: <Twitter size={16} />, label: "Twitter/X", text: shareable.twitter },
            { key: "instagram", icon: <Instagram size={16} />, label: "Instagram", text: shareable.instagram },
          ].filter(s => s.text).map(s => (
            <div key={s.key} className="bg-white/4 rounded-2xl p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2 text-white/50 text-xs uppercase tracking-wide">
                  {s.icon} {s.label}
                </div>
                <button
                  onClick={() => copyToClipboard(s.text, s.key)}
                  className="text-[#b8f2d0]/60 hover:text-[#b8f2d0] transition"
                >
                  {copied === s.key ? <Check size={14} /> : <Copy size={14} />}
                </button>
              </div>
              <p className="text-white/80 text-sm leading-relaxed">{s.text}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
