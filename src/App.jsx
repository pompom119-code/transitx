import { useEffect, useMemo, useState } from "react";
import AIPlannerModal from "./components/planner/AIPlannerModal.jsx";
import BottomNav from "./components/BottomNav.jsx";
import Illustration from "./components/Illustration.jsx";
import Modal from "./components/Modal.jsx";
import QuickExplorePanel from "./components/QuickExplorePanel.jsx";
import Toast from "./components/Toast.jsx";
import { drawCards } from "./data/transitData.js";
import ExplorePage from "./pages/ExplorePage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import MinePage from "./pages/MinePage.jsx";
import RandomPage from "./pages/RandomPage.jsx";
import TripOverviewPage from "./pages/TripOverviewPage.jsx";
import { consumeOAuthRedirect, getCurrentSession } from "./services/auth.js";
import {
  createDrawHistory,
  createFavoritePlace,
  createSavedRoute,
  deleteAllDrawHistory,
  deleteDrawHistoryRecord,
  deleteRouteTask,
  deleteSavedRoute,
  fetchDrawHistory,
  fetchFavoritePlaces,
  ensureProfile,
  fetchSavedRoutes,
  updateDrawHistoryCompleted,
  updateRouteTask,
} from "./services/database.js";
import { fallbackWeather, fetchCurrentWeather } from "./services/weather.js";

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 11) return "早安";
  if (hour < 18) return "午安";
  return "晚安";
}

function pick(items) {
  return items[Math.floor(Math.random() * items.length)];
}

export default function App() {
  const [page, setPage] = useState("explore");
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedSearch, setSelectedSearch] = useState("");
  const [aiOpen, setAiOpen] = useState(false);
  const [placeModal, setPlaceModal] = useState(null);
  const [weatherOpen, setWeatherOpen] = useState(false);
  const [openRecent, setOpenRecent] = useState("");
  const [category, setCategory] = useState("全部");
  const [drawModal, setDrawModal] = useState(null);
  const [plans, setPlans] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [dark, setDark] = useState(true);
  const [motion, setMotion] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [toast, setToast] = useState("");
  const [quickOpen, setQuickOpen] = useState(false);
  const [highlightPlaces, setHighlightPlaces] = useState(false);
  const [weather, setWeather] = useState(fallbackWeather);
  const [savedRoutes, setSavedRoutes] = useState([]);
  const [drawHistory, setDrawHistory] = useState([]);
  const [profile, setProfile] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [session, setSession] = useState(null);

  const filteredCards = useMemo(
    () => (category === "全部" ? drawCards : drawCards.filter((card) => card.category === category)),
    [category],
  );

  useEffect(() => {
    let mounted = true;

    async function loadUserData(currentSession) {
      if (!currentSession?.access_token) return;
      try {
        const [routes, draws, places, nextProfile] = await Promise.all([
          fetchSavedRoutes(currentSession),
          fetchDrawHistory(currentSession),
          fetchFavoritePlaces(currentSession),
          ensureProfile(currentSession),
        ]);
        if (!mounted) return;
        setSavedRoutes(routes || []);
        setDrawHistory(draws || []);
        setFavorites(places || []);
        setProfile(nextProfile || null);
      } catch (error) {
        if (mounted) notify(error.message);
      }
    }

    async function checkAuthSession() {
      try {
        const oauthSession = await consumeOAuthRedirect();
        const currentSession = oauthSession || (await getCurrentSession());
        if (!mounted) return;
        setSession(currentSession);
        await loadUserData(currentSession);
        if (oauthSession) notify("已登入 TransitX");
      } catch (error) {
        if (mounted) notify(error.message);
      } finally {
        if (mounted) setAuthLoading(false);
      }
    }

    checkAuthSession();

    fetchCurrentWeather().then((nextWeather) => {
      if (mounted) setWeather(nextWeather);
    });

    return () => {
      mounted = false;
    };
  }, []);

  function notify(message) {
    setToast(message);
    window.clearTimeout(window.transitToastTimer);
    window.transitToastTimer = window.setTimeout(() => setToast(""), 2000);
  }

  if (authLoading) {
    return (
      <div className="night">
        <main className="auth-app-shell">
          <div className="auth-loading-card">正在確認登入狀態...</div>
          <Toast message={toast} />
        </main>
      </div>
    );
  }

  if (!session?.access_token) {
    return (
      <LoginPage
        notify={notify}
        onAuth={async (nextSession) => {
          setSession(nextSession);
          await loadSupabaseData(nextSession);
        }}
        toast={toast}
      />
    );
  }

  function openDraw(card) {
    setDrawModal({ card, result: pick(card.results), reveal: false });
    window.setTimeout(() => {
      setDrawModal((current) => (current ? { ...current, reveal: true } : current));
    }, 520);
  }

  function reroll() {
    if (!drawModal) return;
    setDrawModal({ ...drawModal, result: pick(drawModal.card.results), reveal: false });
    window.setTimeout(() => {
      setDrawModal((current) => (current ? { ...current, reveal: true } : current));
    }, 520);
  }

  function addPlan() {
    if (!drawModal) return;
    setDrawModal(null);
    notify("已改由 Supabase 儲存紀錄");
  }

  function addPlanItem(item) {
    notify("已改由 Supabase 儲存紀錄");
  }

  async function loadSupabaseData(currentSession = session) {
    if (!currentSession?.access_token) return;
    const [routes, draws, places, nextProfile] = await Promise.all([
      fetchSavedRoutes(currentSession),
      fetchDrawHistory(currentSession),
      fetchFavoritePlaces(currentSession),
      ensureProfile(currentSession),
    ]);
    setSavedRoutes(routes || []);
    setDrawHistory(draws || []);
    setFavorites(places || []);
    setProfile(nextProfile || null);
  }

  async function addAiTrip(summary) {
    await createSavedRoute(session, summary);
    await loadSupabaseData();
  }

  async function addRandomRecord(card) {
    await createDrawHistory(session, card);
    await loadSupabaseData();
  }

  async function toggleRouteTask(taskId, completed) {
    await updateRouteTask(session, taskId, completed);
    setSavedRoutes((routes) =>
      routes.map((route) => ({
        ...route,
        route_tasks: (route.route_tasks || []).map((task) =>
          task.id === taskId ? { ...task, completed } : task,
        ),
      })),
    );
  }

  async function toggleDrawHistory(recordId, completed) {
    await updateDrawHistoryCompleted(session, recordId, completed);
    setDrawHistory((records) =>
      records.map((record) => (record.id === recordId ? { ...record, completed } : record)),
    );
  }

  async function deleteTripItem(item) {
    if (!window.confirm("確定要刪除這個行程項目嗎？")) return;

    if (item.kind === "draw") {
      await deleteDrawHistoryRecord(session, item.id);
    } else {
      await deleteRouteTask(session, item.id);
    }

    await loadSupabaseData();
    notify("已刪除");
  }

  async function deleteTrip(trip) {
    if (!window.confirm("確定要刪除這整個行程嗎？此操作無法復原。")) return;

    if (trip.kind === "draw-history") {
      await deleteAllDrawHistory(session);
    } else {
      await deleteSavedRoute(session, trip.id);
    }

    await loadSupabaseData();
    notify("已刪除");
  }

  async function saveFavoritePlace(place) {
    await createFavoritePlace(session, {
      name: place.name,
      type: place.type || place.mood || "景點",
    });
    await loadSupabaseData();
    notify("已加入收藏景點");
  }

  function clearPlans() {
    if (!window.confirm("確定要清除今日計畫嗎？")) return;
    setPlans([]);
    notify("今日計畫已清除。");
  }

  function quickAction(action) {
    setQuickOpen(false);
    if (action === "plan") {
      setPage("explore");
      setAiOpen(true);
      return;
    }
    if (action === "nearby") {
      setPage("explore");
      setHighlightPlaces(true);
      window.setTimeout(() => setHighlightPlaces(false), 1400);
      return;
    }
    const map = { food: "food", outside: "outside", challenge: "challenge" };
    const card = drawCards.find((item) => item.id === map[action]);
    if (card) {
      setPage("random");
      openDraw(card);
    }
  }

  return (
    <div className={dark ? "night" : ""}>
      <main className={`app-shell ${motion ? "" : "reduced-motion"}`}>
        <div className="absolute left-7 right-7 top-5 z-40 flex items-center justify-between text-[14px] font-semibold text-white">
          <span>9:41</span>
          <span className="tracking-[.18em]">▮▮▮ ))) ▰</span>
        </div>

        {page === "explore" && (
          <ExplorePage
            greeting={getGreeting()}
            search={search}
            setSearch={setSearch}
            searchOpen={searchOpen}
            setSearchOpen={setSearchOpen}
            selectedSearch={selectedSearch}
            setSelectedSearch={setSelectedSearch}
            openAi={() => setAiOpen(true)}
            openRandom={() => setPage("random")}
            openPlace={setPlaceModal}
            weatherOpen={weatherOpen}
            setWeatherOpen={setWeatherOpen}
            weather={weather}
            openRecent={openRecent}
            setOpenRecent={setOpenRecent}
            highlightPlaces={highlightPlaces}
          />
        )}

        {page === "random" && (
          <RandomPage
            category={category}
            setCategory={setCategory}
            cards={filteredCards}
            addPlanItem={addPlanItem}
            onRandomDraw={addRandomRecord}
            notify={notify}
          />
        )}

        {page === "trips" && (
          <TripOverviewPage
            savedRoutes={savedRoutes}
            drawHistory={drawHistory}
            notify={notify}
            onNavigate={setPage}
            onToggleTask={toggleRouteTask}
            onToggleDraw={toggleDrawHistory}
            onDeleteItem={deleteTripItem}
            onDeleteTrip={deleteTrip}
          />
        )}

        {page === "mine" && (
          <MinePage
            plans={plans}
            setPlans={setPlans}
            notify={notify}
            session={session}
            onSignOut={() => {
              setSession(null);
              setSavedRoutes([]);
              setDrawHistory([]);
              setFavorites([]);
              setProfile(null);
            }}
            profile={profile}
            onProfileUpdate={setProfile}
            dark={dark}
            setDark={setDark}
            motion={motion}
            setMotion={setMotion}
            notifications={notifications}
            setNotifications={setNotifications}
            favorites={favorites}
            setFavorites={setFavorites}
            clearPlans={clearPlans}
          />
        )}

        <BottomNav page={page} setPage={setPage} openQuick={() => setQuickOpen(true)} weather={weather} profile={profile} />

        {aiOpen && (
          <AIPlannerModal
            onClose={() => setAiOpen(false)}
            onAddPlan={async (item) => {
              try {
                if (item && typeof item === "object") {
                  await addAiTrip(item);
                  notify("已存入行程總覽");
                }
              } catch (error) {
                notify(error.message);
              }
            }}
          />
        )}
        {placeModal && <PlaceModal place={placeModal} onClose={() => setPlaceModal(null)} onFavorite={saveFavoritePlace} />}
        {drawModal && <DrawModal draw={drawModal} reroll={reroll} addPlan={addPlan} onClose={() => setDrawModal(null)} />}
        {quickOpen && <QuickExplorePanel onClose={() => setQuickOpen(false)} quickAction={quickAction} />}
        <Toast message={toast} />
      </main>
    </div>
  );
}

function PlaceModal({ place, onClose, onFavorite }) {
  return (
    <Modal onClose={onClose}>
      <div className={`h-44 rounded-[28px] bg-gradient-to-br ${place.tone}`} />
      <h2 className="mt-5 text-[28px] font-semibold tracking-[-.02em]">{place.name}</h2>
      <p className="mt-2 text-[15px] font-medium text-blue-300">{place.mood} · {place.distance}</p>
      <p className="mt-4 text-[15px] leading-7 text-slate-300">{place.reason}</p>
      <button className="primary-pill mt-6 w-full" onClick={() => onFavorite?.(place)}>收藏景點</button>
      <button className="mt-3 h-12 w-full rounded-full bg-white/10 text-[15px] font-medium text-slate-300" onClick={onClose}>關閉</button>
    </Modal>
  );
}

function DrawModal({ draw, reroll, addPlan, onClose }) {
  return (
    <Modal onClose={onClose}>
      <div className="grid min-h-[250px] place-items-center text-center">
        <div className={`relative h-48 w-48 rounded-[42px] bg-gradient-to-br ${draw.card.palette} shadow-glow transition-all duration-700 ease-apple ${draw.reveal ? "scale-100 blur-0" : "scale-90 blur-sm"}`}>
          <Illustration type={draw.card.icon} className="h-full w-full p-5" />
        </div>
        <div className={`transition-all duration-700 ease-apple ${draw.reveal ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}>
          <p className="mt-6 text-[14px] font-medium text-slate-300">你抽到</p>
          <h2 className="mt-2 text-[30px] font-semibold tracking-[-.03em]">{draw.result}</h2>
        </div>
      </div>
      <div className="grid gap-3">
        <button className="primary-pill w-full" onClick={reroll}>再抽一次</button>
        <button className="h-12 rounded-full bg-blue-500/10 text-[15px] font-medium text-blue-300" onClick={addPlan}>加入今日計畫</button>
        <button className="h-12 rounded-full bg-white/10 text-[15px] font-medium text-slate-300" onClick={onClose}>關閉</button>
      </div>
    </Modal>
  );
}

function QuickPanel({ onClose, quickAction }) {
  const actions = [
    ["plan", "幫我規劃行程"],
    ["food", "幫我決定吃什麼"],
    ["outside", "幫我決定要不要出門"],
    ["nearby", "推薦附近景點"],
    ["challenge", "隨機給我一個任務"],
  ];
  return (
    <Modal onClose={onClose}>
      <p className="text-[14px] font-medium text-blue-300">Quick Explore</p>
      <h2 className="mt-2 text-[27px] font-semibold tracking-[-.02em]">你現在想做什麼？</h2>
      <div className="mt-6 grid gap-3">
        {actions.map(([id, label]) => (
          <button
            className="h-14 rounded-3xl bg-white/10 px-5 text-left text-[16px] font-medium text-slate-200 shadow-sm backdrop-blur-xl transition hover:-translate-y-0.5 hover:bg-white/15"
            key={id}
            onClick={() => quickAction(id)}
          >
            {label}
          </button>
        ))}
      </div>
    </Modal>
  );
}
