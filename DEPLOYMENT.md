# TransitX Deployment

## Build

```bash
npm install
npm run build
```

## Required Vercel Environment Variables

```bash
VITE_SUPABASE_URL=https://mrlzhdsefcbpdgmraevk.supabase.co
VITE_SUPABASE_ANON_KEY=
VITE_GEMINI_API_KEY=
```

`VITE_GEMINI_API_KEY` is required for the AI planner. Supabase Auth, route saving, draw history, and avatar upload require the two Supabase variables.

## Vercel Settings

- Framework Preset: Vite
- Build Command: `npm run build`
- Output Directory: `dist`
- SPA rewrite is configured in `vercel.json`.

## Supabase Production Checklist

After Vercel creates the production URL, add it in Supabase:

- Authentication → URL Configuration → Site URL
- Authentication → URL Configuration → Redirect URLs
- Storage → avatars bucket must be public or have a policy that allows public reads
- RLS policies must allow authenticated users to manage their own rows

## GitHub

Do not commit `.env`. Use `.env.example` as the public template.
