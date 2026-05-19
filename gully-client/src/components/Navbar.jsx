import { Globe, Settings, UserCircle2 } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const NAV_ITEMS = [
  { label: "Live", path: "/live" },
  { label: "Share", path: "/live#share-section" },
  { label: "Ask Gully", path: "/live#ask-gully-section" },
];

export default function Navbar({ transparent = false }) {
  const location = useLocation();

  return (
    <nav className={`flex items-center justify-between px-8 py-6 max-w-7xl mx-auto w-full`}>
      <Link to="/" className="text-4xl font-extrabold tracking-tight text-[#b8f2d0]" style={{ fontFamily: 'var(--font-display)' }}>
        GULLY
      </Link>

      <div className="hidden md:flex items-center gap-10 text-sm tracking-[0.22em] uppercase">
        {NAV_ITEMS.map(item => (
          <a
            key={item.label}
            href={item.path}
            className={`pb-1 transition-all duration-200 ${
              location.pathname === item.path
                ? "text-[#b8f2d0] tab-active"
                : "text-white/45 hover:text-white"
            }`}
          >
            {item.label}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-5 text-[#b8f2d0]">
        <button className="hover:opacity-70 transition"><Globe size={22} /></button>
        <button className="hover:opacity-70 transition"><Settings size={22} /></button>
        <button className="hover:opacity-70 transition"><UserCircle2 size={24} /></button>
      </div>
    </nav>
  );
}
