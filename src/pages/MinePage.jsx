import { useEffect, useState } from "react";
import { signOut } from "../services/auth.js";
import { ensureProfile, fetchProfileStats, updateProfile, uploadAvatarImage } from "../services/database.js";

const emptyStats = {
  routes: 0,
  draws: 0,
  completedTasks: 0,
  favorites: 0,
};

export default function MinePage({ notify, session, onSignOut, profile: globalProfile, onProfileUpdate }) {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [avatarUploading, setAvatarUploading] = useState(false);
  const [profile, setProfile] = useState(null);
  const [username, setUsername] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [stats, setStats] = useState(emptyStats);

  const email = session?.user?.email || "TransitX 使用者";
  const userId = session?.user?.id || "";

  useEffect(() => {
    let mounted = true;

    async function loadProfile() {
      if (!session?.access_token) return;
      setLoading(true);
      try {
        const [nextProfile, nextStats] = await Promise.all([
          globalProfile || ensureProfile(session),
          fetchProfileStats(session),
        ]);
        if (!mounted) return;
        setProfile(nextProfile);
        onProfileUpdate?.(nextProfile);
        setUsername(nextProfile?.username || "");
        setAvatarUrl(nextProfile?.avatar_url || "");
        setStats(nextStats || emptyStats);
      } catch (error) {
        notify?.(error.message);
      } finally {
        if (mounted) setLoading(false);
      }
    }

    loadProfile();

    return () => {
      mounted = false;
    };
  }, [session, notify, globalProfile, onProfileUpdate]);

  async function handleAvatarFile(event) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    if (!session?.access_token) {
      notify?.("請先登入 TransitX");
      return;
    }

    setAvatarUploading(true);

    try {
      const { publicUrl, profile: updatedProfile } = await uploadAvatarImage(session, file);
      const nextProfile = updatedProfile || { ...profile, avatar_url: publicUrl };
      setProfile(nextProfile);
      setAvatarUrl(publicUrl);
      onProfileUpdate?.(nextProfile);
      notify?.("頭像已更新");
    } catch (error) {
      notify?.(error.message || "頭像上傳失敗，請稍後再試");
    } finally {
      setAvatarUploading(false);
    }
  }

  async function handleSaveProfile(event) {
    event.preventDefault();
    setSaving(true);

    try {
      const nextProfile = await updateProfile(session, {
        username,
        avatar_url: avatarUrl,
      });
      setProfile(nextProfile);
      onProfileUpdate?.(nextProfile);
      notify?.("個人資料已儲存");
    } catch (error) {
      notify?.(error.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleSignOut() {
    setSaving(true);
    try {
      await signOut();
      notify?.("已登出");
      onSignOut?.();
    } catch (error) {
      notify?.(error.message);
    } finally {
      setSaving(false);
    }
  }

  const statItems = [
    ["已儲存行程", stats.routes],
    ["抽卡紀錄", stats.draws],
    ["已完成任務", stats.completedTasks],
    ["收藏景點", stats.favorites],
  ];

  return (
    <section className="page c-mine-page profile-page-v2">
      <div className="profile-dashboard">
        <form className="profile-panel profile-main-card" onSubmit={handleSaveProfile}>
          <p className="c-kicker">TRANSITX PROFILE</p>
          <h1>我的城市身份</h1>

          <div className="profile-avatar-row">
            <div className="profile-avatar">
              {avatarUrl ? <img src={avatarUrl} alt="使用者頭像" loading="lazy" decoding="async" /> : <span>{(username || email).slice(0, 1).toUpperCase()}</span>}
            </div>
            <label className="avatar-upload">
              {avatarUploading ? "上傳中..." : "更換頭像"}
              <input accept="image/*" disabled={avatarUploading} type="file" onChange={handleAvatarFile} />
            </label>
          </div>

          <label className="profile-field">
            <span>使用者名稱</span>
            <input value={username} onChange={(event) => setUsername(event.target.value)} placeholder="輸入你的名字" />
          </label>

          <label className="profile-field">
            <span>Email</span>
            <input value={email} readOnly />
          </label>

          {userId && <p className="profile-user-id">User ID：{userId}</p>}

          <button className="c-primary profile-save-btn" type="submit" disabled={saving || loading || avatarUploading}>
            {saving ? "儲存中..." : "儲存個人資料"}
          </button>
        </form>

        <aside className="profile-panel profile-side-card">
          <p className="c-kicker">CITY RECORD</p>
          <h2>探索統計</h2>

          <div className="profile-stat-grid">
            {statItems.map(([label, value]) => (
              <div className="profile-stat-card" key={label}>
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>

          <div className="profile-account-actions">
            <p>{profile?.created_at ? `加入時間：${new Date(profile.created_at).toLocaleDateString("zh-TW")}` : "正在同步帳號資料"}</p>
            <button className="c-secondary" type="button" onClick={handleSignOut} disabled={saving || avatarUploading}>
              {saving ? "處理中..." : "登出"}
            </button>
          </div>
        </aside>
      </div>
    </section>
  );
}
