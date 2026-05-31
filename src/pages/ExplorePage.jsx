import { motion } from "framer-motion";

const plannerPoints = ["根據目前位置", "考慮時間與天氣", "避開太遠路線", "依照你的心情安排"];

export default function ExplorePage({ openAi, weather }) {
  const weatherText = weather
    ? `${weather.temperature}° ${weather.condition} · 濕度 ${weather.humidity}% · ${weather.suitableText}`
    : "天氣讀取中";

  return (
    <section className="page cinema-explore">
      <motion.div
        className="explore-hero"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <aside className="hero-ai-panel ai-hero-card">
          <p className="cinema-kicker">TRANSITX AI</p>
          <h1>今天想怎麼度過？</h1>
          <p className="cinema-note">
            選一種感覺，TransitX 會替你安排一條剛剛好的城市路線。
          </p>
          <p className="explore-weather-status">{weatherText}</p>

          <div className="hero-card-divider" />

          <ul className="hero-info-list">
            {plannerPoints.map((point) => (
              <li key={point}>
                <span>✓</span>
                {point}
              </li>
            ))}
          </ul>

          <div className="hero-card-divider" />

          <div className="cinema-actions">
            <motion.button className="cinema-primary" onClick={openAi} whileHover={{ y: -3 }} whileTap={{ scale: 0.98 }}>
              交給 TransitX
            </motion.button>
          </div>
        </aside>
      </motion.div>
    </section>
  );
}
