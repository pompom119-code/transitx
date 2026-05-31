import { getSupabaseConfig } from "./supabase.js";

function requireAuth(session) {
  if (!session?.access_token || !session?.user?.id) {
    throw new Error("請先登入 TransitX");
  }
}

function encodeStoragePath(path) {
  return path.split("/").map(encodeURIComponent).join("/");
}

function readImage(file) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = URL.createObjectURL(file);
  });
}

function canvasToBlob(canvas) {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error("頭像壓縮失敗，請稍後再試"));
      },
      "image/webp",
      0.75,
    );
  });
}

async function compressAvatar(file) {
  const image = await readImage(file);
  const size = 300;
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  const sourceSize = Math.min(image.naturalWidth, image.naturalHeight);
  const sourceX = (image.naturalWidth - sourceSize) / 2;
  const sourceY = (image.naturalHeight - sourceSize) / 2;

  canvas.width = size;
  canvas.height = size;
  context.drawImage(image, sourceX, sourceY, sourceSize, sourceSize, 0, 0, size, size);
  URL.revokeObjectURL(image.src);
  return canvasToBlob(canvas);
}

async function supabaseDbFetch(path, { method = "GET", session, body, headers = {} } = {}) {
  requireAuth(session);
  const { publishableKey, url } = getSupabaseConfig();

  const response = await fetch(`${url}/rest/v1${path}`, {
    method,
    headers: {
      apikey: publishableKey,
      Authorization: `Bearer ${session.access_token}`,
      "Content-Type": "application/json",
      ...(method !== "GET" ? { Prefer: "return=representation" } : {}),
      ...headers,
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  const text = await response.text();
  const data = text ? JSON.parse(text) : null;

  if (!response.ok) {
    throw new Error(data?.message || data?.hint || "Supabase database request failed");
  }

  return data;
}

function toRouteTitle(summary) {
  return summary?.title || "TransitX AI 行程";
}

function toRouteTasks(routeId, summary) {
  return (summary?.items || []).map((item, index) => ({
    route_id: routeId,
    title: item.place || item.title || `第 ${index + 1} 站`,
    completed: Boolean(item.completed),
  }));
}

export async function fetchProfile(session) {
  const query = new URLSearchParams({
    id: `eq.${session.user.id}`,
    select: "*",
    limit: "1",
  });
  const [profile] = await supabaseDbFetch(`/profiles?${query.toString()}`, { session });
  return profile || null;
}

export async function ensureProfile(session) {
  const existing = await fetchProfile(session);
  if (existing) return existing;

  const [profile] = await supabaseDbFetch("/profiles", {
    method: "POST",
    session,
    body: {
      id: session.user.id,
      username: session.user.email?.split("@")[0] || "TransitX 使用者",
      avatar_url: "",
    },
  });
  return profile;
}

export async function updateProfile(session, updates) {
  const query = new URLSearchParams({ id: `eq.${session.user.id}` });
  const body = {};
  if (updates.username !== undefined) body.username = updates.username;
  if (updates.avatar_url !== undefined) body.avatar_url = updates.avatar_url;

  const [profile] = await supabaseDbFetch(`/profiles?${query.toString()}`, {
    method: "PATCH",
    session,
    body,
  });
  return profile;
}

export async function uploadAvatarImage(session, file) {
  requireAuth(session);
  if (!file) throw new Error("請先選擇圖片");
  if (!file.type?.startsWith("image/")) throw new Error("請選擇圖片檔案");

  const { publishableKey, url } = getSupabaseConfig();
  const compressedFile = await compressAvatar(file);
  const version = Date.now();
  const filePath = `${session.user.id}/avatar.webp`;
  const uploadUrl = `${url}/storage/v1/object/avatars/${encodeStoragePath(filePath)}`;

  const response = await fetch(uploadUrl, {
    method: "POST",
    headers: {
      apikey: publishableKey,
      Authorization: `Bearer ${session.access_token}`,
      "cache-control": "3600",
      "Content-Type": "image/webp",
      "x-upsert": "true",
    },
    body: compressedFile,
  });

  if (!response.ok) {
    let data = null;
    try {
      data = await response.json();
    } catch {
      data = null;
    }
    console.log("Supabase avatar upload error", data || response.statusText);

    const message = `${data?.message || data?.error || ""}`.toLowerCase();
    if (response.status === 404 || message.includes("bucket") || message.includes("not found")) {
      throw new Error("請先到 Supabase Storage 建立 avatars bucket");
    }

    throw new Error(data?.message || data?.error || "頭像上傳失敗，請稍後再試");
  }

  const publicUrl = `${url}/storage/v1/object/public/avatars/${encodeStoragePath(filePath)}?v=${version}`;
  const profile = await updateProfile(session, { avatar_url: publicUrl });

  return { filePath, publicUrl, profile };
}

export async function fetchProfileStats(session) {
  const [routes, draws, favorites, completedTasks] = await Promise.all([
    supabaseDbFetch("/saved_routes?select=id", { session }),
    supabaseDbFetch("/draw_history?select=id", { session }),
    supabaseDbFetch("/favorite_places?select=id", { session }),
    supabaseDbFetch("/route_tasks?select=id&completed=eq.true", { session }),
  ]);

  return {
    routes: routes.length,
    draws: draws.length,
    completedTasks: completedTasks.length,
    favorites: favorites.length,
  };
}

export async function createSavedRoute(session, summary) {
  const [route] = await supabaseDbFetch("/saved_routes", {
    method: "POST",
    session,
    body: {
      user_id: session.user.id,
      title: toRouteTitle(summary),
      city: summary?.city || summary?.location || "",
      vibe: summary?.vibe || summary?.subtitle || "",
      route_data: summary || {},
      is_completed: false,
    },
  });

  const tasks = toRouteTasks(route.id, summary);
  if (tasks.length) {
    await supabaseDbFetch("/route_tasks", {
      method: "POST",
      session,
      body: tasks,
    });
  }

  return route;
}

export async function fetchSavedRoutes(session) {
  const query = new URLSearchParams({
    select: "*,route_tasks(*)",
    order: "created_at.desc",
  });
  const routes = await supabaseDbFetch(`/saved_routes?${query.toString()}`, { session });
  return routes.filter((route) => route.route_data?.kind !== "draw_history");
}

export async function updateRouteTask(session, taskId, completed) {
  const query = new URLSearchParams({ id: `eq.${taskId}` });
  const data = await supabaseDbFetch(`/route_tasks?${query.toString()}`, {
    method: "PATCH",
    session,
    body: { completed },
  });
  return Array.isArray(data) ? data[0] : data;
}

export async function deleteRouteTask(session, taskId) {
  const query = new URLSearchParams({ id: `eq.${taskId}` });
  await supabaseDbFetch(`/route_tasks?${query.toString()}`, {
    method: "DELETE",
    session,
  });
}

export async function deleteSavedRoute(session, routeId) {
  const query = new URLSearchParams({ id: `eq.${routeId}` });
  await supabaseDbFetch(`/saved_routes?${query.toString()}`, {
    method: "DELETE",
    session,
  });
}

export async function createDrawHistory(session, card) {
  const [record] = await supabaseDbFetch("/draw_history", {
    method: "POST",
    session,
    body: {
      user_id: session.user.id,
      category: card.category,
      card_id: card.id,
      result: card.result,
      completed: false,
    },
  });
  return record;
}

export async function fetchDrawHistory(session) {
  const query = new URLSearchParams({
    select: "*",
    order: "created_at.desc",
  });
  return supabaseDbFetch(`/draw_history?${query.toString()}`, { session });
}

export async function updateDrawHistoryCompleted(session, recordId, completed) {
  const query = new URLSearchParams({
    id: `eq.${recordId}`,
    user_id: `eq.${session.user.id}`,
  });
  const data = await supabaseDbFetch(`/draw_history?${query.toString()}`, {
    method: "PATCH",
    session,
    body: { completed },
  });
  return Array.isArray(data) ? data[0] : data;
}

export async function deleteDrawHistoryRecord(session, recordId) {
  const query = new URLSearchParams({ id: `eq.${recordId}` });
  await supabaseDbFetch(`/draw_history?${query.toString()}`, {
    method: "DELETE",
    session,
  });
}

export async function deleteAllDrawHistory(session) {
  const query = new URLSearchParams({ user_id: `eq.${session.user.id}` });
  await supabaseDbFetch(`/draw_history?${query.toString()}`, {
    method: "DELETE",
    session,
  });
}

export async function createFavoritePlace(session, place) {
  const [favorite] = await supabaseDbFetch("/favorite_places", {
    method: "POST",
    session,
    body: {
      user_id: session.user.id,
      place_name: place.place_name || place.name,
      place_type: place.place_type || place.type || "",
    },
  });
  return favorite;
}

export async function fetchFavoritePlaces(session) {
  const query = new URLSearchParams({
    select: "*",
    order: "created_at.desc",
  });
  return supabaseDbFetch(`/favorite_places?${query.toString()}`, { session });
}
