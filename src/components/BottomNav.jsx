import { motion } from "framer-motion";
import BrandWave from "./BrandWave.jsx";

const navItems = [
  {
    id: "explore",
    label: "探索",
    path: "M4 11.5 12 5l8 6.5V21a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1v-9.5Z",
  },
  {
    id: "random",
    label: "亂晃",
    path: "M12 3.2c3.2 0 5.8 2.6 5.8 5.8 0 4.6-5.8 10.6-5.8 10.6S6.2 13.6 6.2 9c0-3.2 2.6-5.8 5.8-5.8Zm0 3.4a2.4 2.4 0 1 0 0 4.8 2.4 2.4 0 0 0 0-4.8Z",
  },
  {
    id: "trips",
    label: "行程總覽",
    path: "M5 4h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Zm3 4h8M8 12h8M8 16h5",
  },
  {
    id: "mine",
    label: "我的",
    path: "M12 12a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9Zm-8 9c.8-4.2 4-6.5 8-6.5s7.2 2.3 8 6.5H4Z",
  },
];

const spring = {
  type: "spring",
  stiffness: 280,
  damping: 30,
  mass: 0.75,
};

export default function BottomNav({ page, setPage, openQuick, weather, profile }) {
  const weatherText = weather ? `${weather.temperature}° ${weather.condition} · ${weather.suitableText}` : "天氣讀取中";

  return (
    <nav className="nav-float c-navbar" aria-label="主要導航">
      <button className="c-brand" onClick={openQuick} aria-label="開啟 AI 快速探索">
        <span className="c-brand-mark">
          <BrandWave className="h-8 w-16" />
        </span>
        <span className="c-brand-copy">
          <span className="c-brand-title">TransitX</span>
          <span className="c-brand-subtitle">城市節奏</span>
        </span>
      </button>

      <div className="c-nav-segments">
        {navItems.map((item) => (
          <NavButton item={item} active={page === item.id} key={item.id} onClick={() => setPage(item.id)} />
        ))}
      </div>

      <div className="c-nav-status" aria-hidden="true">
        <span>{weatherText}</span>
        <span className="c-avatar">
          {profile?.avatar_url && <img src={profile.avatar_url} alt="" loading="lazy" decoding="async" />}
        </span>
      </div>
    </nav>
  );
}

function NavButton({ item, active, onClick }) {
  return (
    <motion.button
      className="c-nav-item"
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.97 }}
      transition={spring}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
    >
      {active && <motion.span className="c-active-pill" layoutId="c-active-pill" transition={spring} />}
      <svg className="relative h-[17px] w-[17px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d={item.path} />
      </svg>
      <span className="relative">{item.label}</span>
    </motion.button>
  );
}
