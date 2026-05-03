# Vishakha Ahirwar — Portfolio

A dark, cyberpunk-inspired portfolio site for Vishakha Ahirwar — full-stack developer (MERN + Web3).

Built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, **Three.js (@react-three/fiber)**, and **Framer Motion**.

---

## 🚀 Quick Deploy (GitHub + Vercel)

### Step 1 — Upload to GitHub
1. Create a new GitHub repository (public or private).
2. Click **"Add file" → "Upload files"** in the GitHub web UI.
3. **IMPORTANT:** Drag-and-drop the *contents inside* this folder — NOT the folder itself.
   - You should be uploading `package.json`, `app/`, `components/`, `public/`, etc. directly to the repo root.
   - If `package.json` is in a subfolder of your repo, Vercel won't find it.
4. Commit the files.

### Step 2 — Deploy on Vercel
1. Go to [vercel.com](https://vercel.com) and sign in with GitHub.
2. Click **"Add New Project"** → import your repo.
3. Vercel auto-detects Next.js — no config needed.
4. Click **Deploy**. Build takes ~60 seconds.
5. Done. Live URL like `https://your-repo.vercel.app`.

---

## 🛠️ Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## 📄 Replacing the Resume

Replace `public/Vishakha-Ahirwar-Resume.pdf` (keep the filename). Commit & push — Vercel auto-redeploys.

---

## 🎨 Customization

### Theme colors — `app/globals.css`
```css
--neon-cyan: #00f0ff;
--neon-magenta: #ff2bd6;
--neon-lime: #c5ff4d;
--neon-amber: #ffb547;
```

### Content
All section content lives in the corresponding component file:
- `Hero.tsx` — name, intro, terminal text, marquee
- `About.tsx` — bio, ID card
- `Expertise.tsx` — 4 focus areas
- `Experience.tsx` — 4 internships (timeline)
- `Projects.tsx` — 3 projects + GitHub callout
- `Skills.tsx` — 4 skill groups + soft skills
- `Certs.tsx` — education + 4 certifications
- `Contact.tsx` — email, phone, GitHub, location, resume

---

## 📦 Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 14.2 (App Router) |
| Language | TypeScript |
| Styles | Tailwind CSS 3.4 |
| 3D | Three.js + @react-three/fiber |
| Animation | Framer Motion |
| Icons | Lucide |
| Hosting | Vercel (recommended) |

---

## ✨ Features

- 3D rotating tech stack cube (hover to spin faster)
- Animated tech marquee
- Interactive experience timeline (click to expand)
- Animated skill bars
- Mobile-responsive
- Resume PDF download from 3 spots
- Copy-to-clipboard for email & phone
- SEO metadata + OG tags

---

## 📬 Contact

- Email: kevishakha@gmail.com
- GitHub: [@Kevishakha](https://github.com/Kevishakha)
