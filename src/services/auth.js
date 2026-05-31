import { getSupabaseConfig, supabaseAuthFetch } from "./supabase.js";

const SESSION_KEY = "transitx.supabase.session";
const USER_KEY = "transitx.supabase.user";

function normalizeUser(user) {
  if (!user) return null;
  return {
    id: user.id,
    email: user.email,
  };
}

function saveUser(user) {
  const nextUser = normalizeUser(user);
  if (nextUser) localStorage.setItem(USER_KEY, JSON.stringify(nextUser));
  return nextUser;
}

function saveSession(session) {
  if (!session?.access_token) return null;
  const expiresAt = session.expires_at || Math.floor(Date.now() / 1000) + Number(session.expires_in || 3600);
  const nextSession = { ...session, expires_at: expiresAt };
  localStorage.setItem(SESSION_KEY, JSON.stringify(nextSession));
  saveUser(nextSession.user);
  return nextSession;
}

function clearSession() {
  localStorage.removeItem(SESSION_KEY);
  localStorage.removeItem(USER_KEY);
}

function readSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    clearSession();
    return null;
  }
}

function shouldRefresh(session) {
  if (!session?.expires_at) return false;
  return session.expires_at - Math.floor(Date.now() / 1000) < 60;
}

async function attachUser(session) {
  if (!session?.access_token) return session;
  if (session.user?.id) return session;

  const user = await supabaseAuthFetch("/user", {
    method: "GET",
    token: session.access_token,
  });

  return saveSession({ ...session, user });
}

export async function getCurrentSession() {
  const session = readSession();
  if (!session) return null;
  if (shouldRefresh(session)) return refreshSession(session.refresh_token);
  return attachUser(session);
}

export async function refreshSession(refreshToken) {
  if (!refreshToken) {
    clearSession();
    return null;
  }

  try {
    const data = await supabaseAuthFetch("/token?grant_type=refresh_token", {
      method: "POST",
      body: JSON.stringify({ refresh_token: refreshToken }),
    });
    return saveSession(data);
  } catch {
    clearSession();
    return null;
  }
}

export async function signUpWithEmail({ name, email, password }) {
  const data = await supabaseAuthFetch("/signup", {
    method: "POST",
    body: JSON.stringify({
      email,
      password,
      data: { name },
    }),
  });

  if (data?.access_token) return saveSession(data);
  if (data?.user) saveUser(data.user);
  return data;
}

export async function signInWithEmail({ email, password }) {
  const data = await supabaseAuthFetch("/token?grant_type=password", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });

  return saveSession(data);
}

export async function sendPasswordResetEmail(email) {
  const redirectTo = `${window.location.origin}${window.location.pathname}`;
  return supabaseAuthFetch("/recover", {
    method: "POST",
    body: JSON.stringify({
      email,
      redirect_to: redirectTo,
    }),
  });
}

export async function signOut() {
  const session = readSession();
  try {
    if (session?.access_token) {
      await supabaseAuthFetch("/logout", {
        method: "POST",
        token: session.access_token,
        body: JSON.stringify({}),
      });
    }
  } finally {
    clearSession();
  }
}

export function signInWithGoogle() {
  const { publishableKey, url } = getSupabaseConfig();
  const redirectTo = `${window.location.origin}${window.location.pathname}`;
  const params = new URLSearchParams({
    provider: "google",
    redirect_to: redirectTo,
  });

  window.location.assign(`${url}/auth/v1/authorize?${params.toString()}&apikey=${encodeURIComponent(publishableKey)}`);
}

export async function consumeOAuthRedirect() {
  const hash = new URLSearchParams(window.location.hash.replace(/^#/, ""));
  const accessToken = hash.get("access_token");
  const refreshToken = hash.get("refresh_token");

  if (!accessToken) return null;

  const expiresIn = Number(hash.get("expires_in") || 3600);
  const session = saveSession({
    access_token: accessToken,
    refresh_token: refreshToken,
    expires_in: expiresIn,
    token_type: hash.get("token_type") || "bearer",
  });

  window.history.replaceState({}, document.title, `${window.location.pathname}${window.location.search}`);
  return attachUser(session);
}

export function getStoredUser() {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}
