# 🎭 Photobox - Architecture & Design Document

## System Overview

```
┌─────────────────┐
│   Login Page    │ ← Password Authentication
│  (Neobrutalism) │
└────────┬────────┘
         │
         ↓
┌─────────────────┐
│   Dashboard     │ ← Token Generation & Matching
│ (Token System)  │
└────────┬────────┘
         │
         ↓
┌─────────────────┐
│   Photo Booth   │ ← Camera Capture (3 photos)
│  (Real-time)    │
└────────┬────────┘
         │
         ↓
┌─────────────────┐
│  Photo Review   │ ← Frame Selection & Download
│  (Generator)    │
└─────────────────┘
```

## Authentication Flow

### Session Management
```
Password Input
    ↓
POST /api/auth/login
    ↓
Validate Password
    ↓
Generate Session ID
    ↓
Store in Memory (30 min TTL)
    ↓
Return sessionId to Client
    ↓
Store in Zustand (Client State)
    ↓
Redirect to /dashboard
```

### Token Matching
```
User A: Generate Token "A3F9X2"
    ↓
storeToken(sessionId_A, "A3F9X2")
    ↓
User B: Enter "A3F9X2"
    ↓
storeToken(sessionId_B, "A3F9X2")
    ↓
getMatchedUsers("A3F9X2") → [sessionId_A, sessionId_B]
    ↓
Both users get matched = true
    ↓
Proceed to /booth
```

## State Management (Zustand)

```typescript
PhotoStore {
  // Auth
  sessionId: string | null
  isAuthenticated: boolean
  setSessionId()
  clearAuth()
  
  // Capture
  photos: string[] (base64 JPEG)
  isCapturing: boolean
  captureCount: number
  addPhoto()
  setIsCapturing()
  resetCapture()
  
  // Settings
  sessionPassword: string
  setSessionPassword()
}
```

All state persisted in browser memory (client-only).

## API Routes

### POST /api/auth/login
```
Request:  { password: string }
Response: { sessionId: string, success: boolean }
Error:    { error: string } (401 if wrong password)
```

### POST /api/token/match
```
Request:  { sessionId: string, token: string }
Response: { success: true, matched: boolean, matchedWith?: string }
Error:    { success: false, error: string }
```

### GET /api/health
```
Response: { status: "ok", timestamp: ISO8601 }
```

## Component Architecture

### Page: app/page.tsx (Login)
- Form-based password entry
- Neobrutalism styled container
- POST to /api/auth/login
- Redirect to /dashboard on success

### Page: app/dashboard/page.tsx (Token Matching)
- Token generation (6-char random)
- Token display in large readable format
- Manual token input
- Poll /api/token/match
- Show matched status
- Start button to /booth

### Page: app/booth/page.tsx (Photo Booth)
- Three phases: standby → capturing → review
- Delegate capture to CameraCapture component
- Delegate review to PhotoCardGenerator component

### Component: CameraCapture.tsx
```
1. Initialize camera via getUserMedia()
2. Display video stream in canvas
3. 3-second countdown on capture button
4. drawImage() video → canvas
5. Convert to base64 JPEG
6. Store in Zustand (photos array)
7. After 3 photos → onComplete()
```

### Component: PhotoCardGenerator.tsx
```
1. Display 3 captured photos in grid
2. Frame selection (4 presets)
3. html2canvas(cardRef) for download
4. Individual photo download links
5. Retake button → reset state
```

## Styling System

### Global Styles (globals.css)
- Neobrutalism base: bold borders, shadows, gradients
- Animation: pulse-glow, slide-in
- Scrollbar: custom colorful

### Tailwind Extensions (tailwind.config.js)
- Colors: neon-pink, cyan, lime, orange, purple, yellow
- Dark theme: bg (#0A0E27), surface (#1a1f3a), border (#2d2d44)
- Shadows: neo (4px), neo-lg (8px)
- Font sizing: display, heading

### Components Classes
- `.neo-box` - Container: border 3px + shadow
- `.neo-button` - CTA: gradient bg + border + shadow + hover
- `.neo-input` - Form: dark bg + focus glow
- `.gradient-text` - Text: multi-color gradient
- `.glow-*` - Text shadow effects

## Performance Optimizations

### Build Output
- Tailwind CSS purging → unused CSS removed
- Code splitting → html2canvas loaded only on /booth
- Zustand → minimal overhead (no Redux)
- next/image → unoptimized (Vercel compatible)

### Runtime
- Client-side state only (no database)
- In-memory sessions (fast lookup)
- Base64 JPEG (efficient encoding)
- html2canvas renders canvas to blob

### Bundle Size
- Total: ~102 KB First Load JS
- Next.js: ~54 KB
- React: ~46 KB
- Other: ~2 KB (zustand, html2canvas lazy)

## Security Considerations

### ⚠️ Demo Mode
- Hardcoded password (environment variable)
- In-memory sessions (no persistence)
- No HTTPS enforcement locally
- For production: implement real auth

### ✅ Current Safeguards
- Password validation before session creation
- Session expiry (30 min)
- Token expiry (5 min)
- Camera access requires user permission
- CORS not exposed to external APIs

## File Size Analysis

```
Total Installation: ~300 MB (node_modules)
Build Output: ~4 MB (.next)
Source Code: ~50 KB (app, components, lib)
Public Assets: 0 (no images bundled)

Optimized for Vercel Free Tier:
✓ Under 12 concurrent serverless functions
✓ Under 1 GB bandwidth per day (typical)
✓ Build time: <2 minutes
```

## Environment Variables

### Development (.env.local)
```
NEXT_PUBLIC_DEMO_PASSWORD=photobox2024
NEXT_PUBLIC_API_URL=http://localhost:3000
```

### Production (Vercel)
```
NEXT_PUBLIC_DEMO_PASSWORD=your_secure_password
NEXT_PUBLIC_API_URL=https://your-app.vercel.app
```

## Deployment Strategy

### GitHub
```bash
git init
git add .
git commit -m "Initial"
git push origin main
```

### Vercel
1. Import repository
2. Set environment variables
3. Deploy
4. Custom domain (optional)

---

**Architecture designed for simplicity, performance, and Vercel free tier compatibility.**
