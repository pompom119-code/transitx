const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_PUBLISHABLE_KEY =
  import.meta.env.VITE_SUPABASE_ANON_KEY || import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

function isSecretKey(key = "") {
  const normalized = key.toLowerCase();
  return normalized.startsWith("sb_secret") || normalized.includes("service_role");
}

export function hasSupabaseConfig() {
  return Boolean(SUPABASE_URL && SUPABASE_PUBLISHABLE_KEY);
}

export function createClient(url, publishableKey) {
  if (!url || !publishableKey) {
    throw new Error("請在 .env 設定 VITE_SUPABASE_URL 與 VITE_SUPABASE_ANON_KEY");
  }

  if (isSecretKey(publishableKey)) {
    throw new Error("前端禁止使用 Supabase secret key，請改用 Publishable / anon key");
  }

  return {
    publishableKey,
    url: url.replace(/\/$/, ""),
  };
}

export const supabase = hasSupabaseConfig() ? createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY) : null;

export function getSupabaseConfig() {
  if (!supabase) {
    throw new Error("請在 .env 設定 VITE_SUPABASE_URL 與 VITE_SUPABASE_ANON_KEY");
  }

  return supabase;
}

export async function supabaseAuthFetch(path, options = {}) {
  const { publishableKey, url } = getSupabaseConfig();
  const token = options.token;

  const response = await fetch(`${url}/auth/v1${path}`, {
    ...options,
    headers: {
      apikey: publishableKey,
      Authorization: token ? `Bearer ${token}` : `Bearer ${publishableKey}`,
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });

  const text = await response.text();
  const data = text ? JSON.parse(text) : null;

  if (!response.ok) {
    throw new Error(data?.msg || data?.message || data?.error_description || data?.error || "Supabase Auth request failed");
  }

  return data;
}
