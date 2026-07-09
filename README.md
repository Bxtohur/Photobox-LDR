# 📸 Photobox - Virtual Photo Booth Web

Real-time collaborative photo booth web app dengan tema **neobrutalism** yang colorful dan vibrant. Dioptimalkan untuk hosting di **Vercel** (free tier).

## ✨ Features

- **🔐 Password Protected Dashboard** - Akses aman dengan password
- **🤝 Real-time Token Matching** - Pairing user dengan token untuk capture bareng
- **📷 3-Photo Capture** - Ambil 3 foto realtime dengan countdown
- **🎨 Neobrutalism Design** - UI yang bold, colorful, dan eye-catching
- **🖼️ Auto Photo Card Generation** - Frame otomatis dengan 4 style berbeda
- **💾 Download Feature** - Download photocard atau foto individual
- **⚡ Optimized for Vercel** - ~102KB First Load JS, production-ready
- **📱 Responsive Design** - Works on desktop, tablet, dan mobile

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm atau yarn

### Installation

```bash
cd /c/Development/9router/Photobox
npm install
```

### Development

```bash
npm run dev
```

Buka http://localhost:3000 di browser

**Default Password:** `photobox2024`

### Production Build

```bash
npm run build
npm start
```

## 🏗️ Project Structure

```
photobox/
├── app/
│   ├── api/                    # API Routes
│   │   ├── auth/login          # Password authentication
│   │   ├── token/match         # Token matching untuk pairing
│   │   └── health              # Health check
│   ├── booth/                  # Photo booth page
│   ├── dashboard/              # Token matching dashboard
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Login page
│   └── globals.css             # Global styles + neobrutalism
├── components/
│   ├── CameraCapture.tsx       # Camera capture logic
│   └── PhotoCardGenerator.tsx  # Card generation & download
├── lib/
│   ├── store.ts                # Zustand store (state management)
│   └── auth.ts                 # Auth utilities
├── public/                     # Static assets
└── package.json

```

## 🔄 User Flow

```
1. Login Page (/) 
   └─> Enter password → Creates session

2. Dashboard (/dashboard)
   └─> Generate token → Share with partner
   └─> Partner enters token → Token match
   └─> Both matched → Proceed to booth

3. Photo Booth (/booth)
   └─> Start capture → 3-3 second countdown
   └─> Each capture saved locally
   └─> After 3 photos → Review page

4. Photo Card Review
   └─> Select frame style
   └─> Download photocard (PNG)
   └─> Download individual photos
   └─> Retake atau back to dashboard
```

## 🎨 Neobrutalism Design System

### Colors (Tailwind Extended)
- **Neon Pink:** `#FF006E`
- **Neon Cyan:** `#00D9FF`
- **Neon Lime:** `#39FF14`
- **Neon Orange:** `#FF6B35`
- **Neon Purple:** `#B537F2`
- **Neon Yellow:** `#FFFD38`

### Components
- `.neo-box` - Base container dengan bold border & shadow
- `.neo-button` - CTA button dengan gradient & hover effect
- `.neo-input` - Input field dengan neon focus state
- `.gradient-text` - Multi-color gradient text
- `.glow-*` - Text shadow glow effects

## 🔐 Authentication

### Password Login
- Default: `photobox2024`
- Environment: `NEXT_PUBLIC_DEMO_PASSWORD`
- Session Duration: 30 menit
- Session IDs: Generated randomly

### Token Matching
- 6-character random token
- In-memory matching (server-side)
- Token expiry: 5 menit
- Requires both users untuk match

## 📷 Photo Capture

- **Camera Source:** `getUserMedia()` API
- **Resolution:** Up to 1280x720 (optimized)
- **Format:** JPEG (0.9 quality)
- **Storage:** Browser memory (client-side only)
- **Countdown:** 3 detik sebelum capture

## 🖼️ Photo Card Frames

4 preset frames dengan gradient colorful:
1. **Neon Pink** - Pink ke Orange gradient
2. **Cyber Cyan** - Cyan ke Lime gradient
3. **Purple Haze** - Purple ke Pink gradient
4. **Lime Rush** - Lime ke Cyan gradient

Download menggunakan `html2canvas` library untuk render-to-image.

## 📊 Performance Metrics

```
Build Output:
- Total First Load JS: 102 kB
- Route pages: 2.6-49.9 kB each
- API routes: 129 B each

Optimizations:
✓ Tailwind CSS purging
✓ Code splitting (html2canvas lazy load)
✓ Image optimization (WebP/AVIF)
✓ Zustand for minimal state overhead
✓ Server-side auth validation
```

## 🌐 Deployment ke Vercel

### Prerequisites
- GitHub repository
- Vercel account

### Deploy Steps

1. Push ke GitHub:
```bash
git init
git add .
git commit -m "Initial photobox"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/photobox.git
git push -u origin main
```

2. Deploy di Vercel:
   - Visit https://vercel.com/new
   - Import dari GitHub repository
   - Klik "Deploy"
   - Done! 🚀

### Environment Variables di Vercel

Tidak perlu set variabel khusus - app sudah configured untuk free tier Vercel.

**Optional:**
```
NEXT_PUBLIC_DEMO_PASSWORD=your_custom_password
```

## ⚙️ Configuration

### `.env.local` (Development)
```
NEXT_PUBLIC_DEMO_PASSWORD=photobox2024
NEXT_PUBLIC_API_URL=http://localhost:3000
```

### `next.config.js`
- `reactStrictMode: true` - Dev safety
- `compress: true` - Gzip compression
- `unoptimized: true` - Vercel-compatible images
- `optimizePackageImports` - Tree-shake zustand

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS 3 |
| State | Zustand |
| Download | html2canvas |
| API | Native Node fetch + Response API |

## 📝 Development Tips

### Adding New Features
1. Components di `/components`
2. API routes di `/app/api`
3. Utilities di `/lib`
4. Use `usePhotoStore` untuk state

### Testing Locally
```bash
# Terminal 1: Dev server
npm run dev

# Terminal 2: Test API
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"password":"photobox2024"}'
```

### Build & Deploy
```bash
npm run build   # Production build
npm start       # Start production server
```

## 🐛 Troubleshooting

### Camera Access Denied
- Check browser camera permissions
- Try different browser
- Clear site data dan refresh

### Token Not Matching
- Ensure both users entered token correctly
- Token case-insensitive (auto-uppercase)
- Token expires after 5 menit, generate baru

### Images Not Loading on Download
- Ensure browser CORS enabled
- Try different image format
- Check browser console untuk errors

### Build Errors on Vercel
- Vercel logs: Check deployment logs
- Clear `.next` cache locally: `rm -rf .next`
- Rebuild: `npm run build`

## 📄 License

MIT

---

**Made with ❤️ using Neobrutalism design principles**

Questions? Check the code comments atau buat issue di repo.
