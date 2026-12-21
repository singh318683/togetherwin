# TogetherWin

**Small daily health wins, together.**  
**छोटी रोज़ की सेहत वाली जीत, साथ मिलकर।**

TogetherWin is a warm, mobile-first web app for families and friends. Each group shares one honor-system healthy challenge per day. There is no calorie diary, photo proof, or food logging — just a shared goal and a single honest tap.

Each group defaults to a **9:00 AM IST** (`Asia/Kolkata`) reset, and can choose another hour and time zone in Group Settings. Whoever opens the app first after the drop can lock the day’s challenge for the whole group.

The app is available in **English** and **हिंदी**.

## What you can do

- See a live countdown to the group’s next daily drop
- Claim **You’re First Today!** / **आज आप सबसे पहले हैं!** and set the challenge with Auto Pick or Manual / custom entry
- Preview an Auto Pick, then lock it in or use one re-roll
- Browse the curated **100-Challenge Explorer** by pillar, effort, and keyword in English or Hindi
- Tap **I Did It!** / **मैंने कर दिखाया!** for points, streaks, badges, and history
- Share today’s challenge or your win on WhatsApp
- Start a new group with a 6-character invite code, join as a new member, or reconnect as someone already in the group
- React with emoji cheers, see a weekly family summary, and keep a 1-day weekly streak grace pass
- Rename a group, remove a duplicate member, leave a group, or switch between saved groups
- Install TogetherWin as a home-screen app

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Deploy on Vercel

This app is ready for zero-config Vercel deployment from GitHub.

1. Import `singh318683/togetherwin` into Vercel
2. Keep the default Next.js build settings
3. Deploy

No environment variables are required. The app stores group state in the browser and syncs through Next.js API routes.

### Optional shared persistence

For multi-device sync and a stronger atomic first-claim lock, add Upstash Redis (or Vercel KV-compatible REST credentials):

```bash
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
```

`KV_REST_API_URL` and `KV_REST_API_TOKEN` are also accepted. If those variables are missing, TogetherWin falls back to in-memory server state plus client `localStorage`.

## Product notes

- Challenge days follow each group’s reset hour and time zone, defaulting to 9:00 AM IST
- Auto Pick avoids recent group repeats and allows one re-roll before lock-in
- The first successful claim wins; later claims cannot overwrite today’s challenge
- Points scale as Easy 20–30, Medium 35–45, and Stretch 50–60
- Invite links use `/?join=CODE`
- Existing Blob groups without the new fields keep working with safe defaults
