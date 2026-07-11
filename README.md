# Youssef Chagdal — Portfolio

## 1. Before you deploy — fill in your real info
Open `src/App.jsx` and search for:
- `your.email@example.com` / `votre.email@example.com`
- `+212 6 00 00 00 00`

Replace with your real email and phone.

## 2. Run it locally (to check it works)
```bash
npm install
npm run dev
```
Open the local link it prints (usually http://localhost:5173).

## 3. Put it on GitHub (needed for free hosting)
```bash
git init
git add .
git commit -m "Portfolio site"
```
Create a new empty repository on github.com (no README, no .gitignore — you already have files), then:
```bash
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git branch -M main
git push -u origin main
```

## 4. Deploy for free — Vercel (recommended, easiest)
1. Go to https://vercel.com and sign up with your GitHub account (free).
2. Click "Add New Project", select your `portfolio` repo.
3. Vercel auto-detects Vite — leave settings as default, click "Deploy".
4. In ~1 minute you get a free live URL like `youssef-portfolio.vercel.app`.
5. Every time you `git push` to `main`, it redeploys automatically.
6. You can later attach a real domain name (e.g. youssefchagdal.com) for free in the Vercel dashboard if you ever buy one.

## Alternative — Netlify (just as easy)
1. https://netlify.com → sign up with GitHub.
2. "Add new site" → "Import an existing project" → pick your repo.
3. Build command: `npm run build`, publish directory: `dist`. Deploy.

## Alternative — GitHub Pages (if you want to stay 100% inside GitHub)
1. Install the gh-pages helper: `npm install -D gh-pages`
2. In `vite.config.js`, add a `base` matching your repo name:
   ```js
   export default defineConfig({
     plugins: [react()],
     base: "/portfolio/",
   });
   ```
3. In `package.json`, add:
   ```json
   "scripts": {
     "deploy": "vite build && gh-pages -d dist"
   }
   ```
4. Run `npm run deploy`. Your site appears at
   `https://YOUR_USERNAME.github.io/portfolio/` in a couple of minutes.
   (Enable Pages in repo Settings → Pages if it doesn't show automatically.)

## Notes
- No backend, no paid services required for any of the above — all three options have generous free tiers that are more than enough for a personal portfolio.
- The "Online now / Away" indicator in the nav is time-based (see `ONLINE_HOUR_START` / `ONLINE_HOUR_END` near the top of `App.jsx`) — edit those two numbers to match your real hours.
