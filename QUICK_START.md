# 🚀 Photobox - Quick Reference

## Start Here

```bash
# 1. Navigate to project
cd /c/Development/9router/Photobox

# 2. Install dependencies
npm install

# 3. Start development
npm run dev

# 4. Open browser
http://localhost:3000

# 5. Login
Password: photobox2024
```

## Directory Structure at a Glance

```
photobox/
├── app/              # Next.js App Router
│   ├── api/          # API endpoints
│   ├── booth/        # Photo booth page
│   ├── dashboard/    # Token matching
│   ├── page.tsx      # Login page
│   └── layout.tsx    # Root wrapper
├── components/       # React components
│   ├── CameraCapture.tsx
│   └── PhotoCardGenerator.tsx
├── lib/              # Utilities
│   ├── store.ts      # State management
│   └── auth.ts       # Auth logic
└── [config files]    # next.config.js, tailwind.config.js, etc.
```

## NPM Commands

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start dev server (localhost:3000) |
| `npm run build` | Production build |
| `npm start` | Run production server |
| `npm run lint` | Check code quality |

## Page Flows

**Login** → Password authentication
↓
**Dashboard** → Token generation & pairing
↓
**Photo Booth** → Camera capture (3 photos)
↓
**Review** → Frame selection & download

## API Endpoints

```
POST /api/auth/login
  {"password": "photobox2024"}
  ← {"sessionId": "abc123", "success": true}

POST /api/token/match
  {"sessionId": "abc123", "token": "A3F9X2"}
  ← {"success": true, "matched": true, "matchedWith": "xyz789"}

GET /api/health
  ← {"status": "ok", "timestamp": "2026-07-09T..."}
```

## Key Files

| File | Purpose |
|------|---------|
| `app/page.tsx` | Login page |
| `app/dashboard/page.tsx` | Token matching |
| `app/booth/page.tsx` | Photo booth |
| `components/CameraCapture.tsx` | Camera logic |
| `components/PhotoCardGenerator.tsx` | Card generation |
| `lib/store.ts` | Zustand state |
| `lib/auth.ts` | Auth utilities |

## Customization

### Change Password
Edit `.env.local`:
```
NEXT_PUBLIC_DEMO_PASSWORD=your_password
```

### Change Colors
Edit `tailwind.config.js` → colors.neon

### Change Frame Styles
Edit `components/PhotoCardGenerator.tsx` → FRAMES array

## Deployment

```bash
# 1. Push to GitHub
git init && git add . && git commit -m "Initial"
git push origin main

# 2. Deploy to Vercel
vercel
# OR visit vercel.com/new

# 3. Done! 🎉
```

## Troubleshooting

**Camera not working?**
- Check browser permissions
- Try incognito mode
- Production needs HTTPS

**Token not matching?**
- Ensure both users entered correct token
- Refresh page and try again

**Download fails?**
- Try different browser
- Check console for errors

**Build error?**
- Delete `.next` folder
- Run `npm run build` again

## Documentation

- `README.md` - Full documentation
- `TESTING.md` - Testing guide
- `ARCHITECTURE.md` - Technical details
- `DEPLOYMENT.md` - Vercel deployment
- `PROJECT_SUMMARY.md` - Complete overview

## Links

- **Dev:** http://localhost:3000
- **GitHub:** Push your repo
- **Vercel:** https://vercel.com/new

---

**Questions? Check the docs or the code comments!**
