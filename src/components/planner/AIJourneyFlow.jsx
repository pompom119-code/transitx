import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState } from "react";
import { generateTravelPlan } from "../../services/gemini.js";
import JourneySummary from "./JourneySummary.jsx";
import LocationCard from "./LocationCard.jsx";
import MoodSelector from "./MoodSelector.jsx";

const needOptions = ["美食", "拍照", "夜景", "放鬆", "咖啡廳", "不想走太多", "捷運方便", "隨機"];
const hourOptions = ["2 小時", "3 小時", "4 小時", "半天"];
const peopleOptions = ["1 人", "2 人", "3-4 人", "一群朋友"];
const startOptions = ["現在", "18:00", "19:00", "20:00"];
const REQUEST_DEBOUNCE_MS = 1200;

function getBrowserPosition() {
  if (!navigator.geolocation) {
    return Promise.reject(new Error("瀏覽器不支援定位"));
  }

  return new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      },
      reject,
      {
        enableHighAccuracy: true,
        maximumAge: 1000 * 60 * 5,
        timeout: 10000,
      },
    );
  });
}

async function reverseGeocode({ lat, lng }) {
  const url = new URL("https://nominatim.openstreetmap.org/reverse");
  url.searchParams.set("format", "jsonv2");
  url.searchParams.set("lat", lat);
  url.searchParams.set("lon", lng);
  url.searchParams.set("accept-language", "zh-TW");

  const response = await fetch(url.toString());
  if (!response.ok) throw new Error("Reverse geocoding failed");

  const data = await response.json();
  const address = data.address || {};
  const city = address.city || address.county || address.state || "";
  const district = address.suburb || address.city_district || address.town || address.village || "";
  const placeName = data.name || data.display_name?.split(",")[0] || "";
  return [city, district].filter(Boolean).join("") || placeName || "";
}

export default function AIJourneyFlow({ onAddPlan }) {
  const [stage, setStage] = useState("setup");
  const [location, setLocation] = useState("尚未定位");
  const [userLocation, setUserLocation] = useState(null);
  const [locationError, setLocationError] = useState("");
  const [locating, setLocating] = useState(false);
  const [manualOpen, setManualOpen] = useState(false);
  const [needs, setNeeds] = useState(["美食", "拍照", "捷運方便"]);
  const [hours, setHours] = useState("3 小時");
  const [people, setPeople] = useState("2 人");
  const [startTime, setStartTime] = useState("18:00");
  const [summary, setSummary] = useState(null);
  const [error, setError] = useState("");
  const lastSubmitAt = useRef(0);

  async function locateMe() {
    setLocating(true);
    setLocationError("");

    try {
      const coords = await getBrowserPosition();
      setUserLocation(coords);

      try {
        const readableLocation = await reverseGeocode(coords);
        setLocation(readableLocation || `已定位：緯度 ${coords.lat.toFixed(4)}，經度 ${coords.lng.toFixed(4)}`);
      } catch {
        setLocation(`已定位：緯度 ${coords.lat.toFixed(4)}，經度 ${coords.lng.toFixed(4)}`);
      }
    } catch {
      setUserLocation(null);
      setLocation("");
      setLocationError("無法取得定位，請允許瀏覽器位置權限，或改用手動輸入。");
    } finally {
      setLocating(false);
    }
  }

  function toggleNeed(need) {
    setNeeds((items) => (items.includes(need) ? items.filter((item) => item !== need) : [...items, need]));
  }

  async function createPlan() {
    const now = Date.now();
    if (stage === "loading" || now - lastSubmitAt.current < REQUEST_DEBOUNCE_MS) return;
    lastSubmitAt.current = now;

    setError("");
    setSummary(null);
    setStage("loading");

    try {
      const plan = await generateTravelPlan({ location, userLocation, startTime, hours, people, needs });
      setSummary(plan);
      setStage(plan.items?.length ? "summary" : "empty");
    } catch (geminiError) {
      setError(geminiError.message || "Gemini 暫時無法生成行程。");
      setStage("error");
    }
  }

  function resetFlow() {
    setStage("setup");
    setSummary(null);
    setError("");
  }

  return (
    <AnimatePresence mode="wait">
      {stage === "setup" && (
        <motion.div
          className="grid gap-7"
          key="setup"
          initial={{ opacity: 0, y: 14, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -10, filter: "blur(8px)" }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <LocationCard
            location={location}
            locationError={locationError}
            setLocation={setLocation}
            locating={locating}
            locateMe={locateMe}
            manualOpen={manualOpen}
            setManualOpen={setManualOpen}
          />
          <MoodSelector options={needOptions} selected={needs} setSelected={setNeeds} onToggle={toggleNeed} />

          <section className="rounded-[30px] border border-white/10 bg-white/8 p-5 backdrop-blur-3xl">
            <p className="text-[13px] tracking-[.2em] text-blue-200/60">TIME & PEOPLE</p>
            <h3 className="mt-2 text-[23px] font-semibold tracking-[-.03em] text-white">今天可以玩多久？</h3>
            <Segment title="想玩幾小時" value={hours} options={hourOptions} onChange={setHours} />
            <Segment title="幾個人" value={people} options={peopleOptions} onChange={setPeople} />
            <Segment title="出發時間" value={startTime} options={startOptions} onChange={setStartTime} />
          </section>

          <motion.button className="primary-pill relative h-14 w-full overflow-hidden text-[17px]" whileTap={{ scale: 0.97 }} whileHover={{ y: -2 }} onClick={createPlan}>
            <span className="relative">交給 TransitX</span>
          </motion.button>
        </motion.div>
      )}

      {stage === "loading" && <AIThinking key="loading" />}

      {stage === "error" && (
        <StateCard key="error" title="Gemini 暫時無法生成" text={error} primaryLabel="再試一次" secondaryLabel="修改條件" onPrimary={createPlan} onSecondary={resetFlow} />
      )}

      {stage === "empty" && (
        <StateCard key="empty" title="沒有找到可用行程" text="可以換一個時間、地點或心情，再讓 TransitX 試一次。" primaryLabel="再生成一次" secondaryLabel="修改條件" onPrimary={createPlan} onSecondary={resetFlow} />
      )}

      {stage === "summary" && summary && <JourneySummary key="summary" summary={summary} onAddPlan={onAddPlan} onRestart={resetFlow} />}
    </AnimatePresence>
  );
}

function Segment({ title, value, options, onChange }) {
  return (
    <div className="mt-5">
      <p className="mb-3 text-[13px] font-medium text-blue-100/68">{title}</p>
      <div className="grid grid-cols-2 gap-2">
        {options.map((option) => (
          <button
            className={`min-h-11 rounded-full px-3 text-[13px] font-medium transition active:scale-95 ${value === option ? "bg-white/18 text-white shadow-[inset_0_1px_0_rgba(255,255,255,.2)]" : "bg-slate-950/24 text-slate-300 hover:bg-white/10"}`}
            key={option}
            onClick={() => onChange(option)}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}

function AIThinking() {
  const lines = ["正在理解目前位置", "正在避開太遠路線", "正在整理今晚適合的地方", "正在生成城市路線"];

  return (
    <motion.section className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/8 p-6 backdrop-blur-3xl" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_16%,rgba(156,203,255,.14),transparent_32%)]" />
      <div className="relative">
        <p className="c-kicker">GEMINI THINKING</p>
        <h3 className="mt-3 text-[28px] font-bold tracking-[-.04em] text-[#f4f0e8]">正在理解你的城市節奏</h3>
        <div className="mt-6 h-16 overflow-hidden rounded-2xl border border-white/10 bg-slate-950/30">
          <motion.span className="block h-full w-1/2 bg-gradient-to-r from-transparent via-[#9ccbff]/35 to-transparent" animate={{ x: ["-100%", "220%"] }} transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }} />
        </div>
        <div className="mt-6 grid gap-3">
          {lines.map((line, index) => (
            <motion.p className="text-[14px] text-slate-300" key={line} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.18, duration: 0.35 }}>
              {line}
            </motion.p>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

function StateCard({ title, text, primaryLabel, secondaryLabel, onPrimary, onSecondary }) {
  return (
    <motion.section className="rounded-[32px] border border-white/10 bg-white/8 p-6 backdrop-blur-3xl" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
      <p className="c-kicker">AI STATE</p>
      <h3 className="mt-3 text-[26px] font-bold tracking-[-.04em] text-[#f4f0e8]">{title}</h3>
      <p className="mt-3 text-[15px] leading-7 text-slate-300">{text}</p>
      <div className="mt-6 grid gap-3">
        <button className="c-primary h-12" onClick={onPrimary}>{primaryLabel}</button>
        <button className="c-secondary h-12" onClick={onSecondary}>{secondaryLabel}</button>
      </div>
    </motion.section>
  );
}
