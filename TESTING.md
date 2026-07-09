# Photobox - Quick Start Guide

## 🎯 Testing Locally

### Step 1: Start Dev Server
```bash
npm run dev
```
Wait for "Ready in X seconds" message

### Step 2: Open in Browser
- Visit http://localhost:3000
- See login page dengan "PHOTOBOX" header

### Step 3: Login
- Password: `photobox2024`
- Click "ENTER BOOTH"
- Should redirect to /dashboard

### Step 4: Test Token Matching (Simulated)

**User 1:**
- Click "GENERATE PAIRING TOKEN"
- Get token like "A3F9X2"
- Note it down

**User 2 (Different Browser/Tab):**
- Login dengan password yang sama
- Click "GENERATE PAIRING TOKEN"
- Get different token
- Change input field ke User 1's token
- Click "MATCH TOKENS"
- Should show "MATCHED!"

### Step 5: Photo Booth
- Click "START PHOTO BOOTH"
- Allow camera access
- Click "CAPTURE" 3 times
- After each capture, countdown 3-2-1-0
- After 3 photos → Review page

### Step 6: Photo Card & Download
- See preview dengan 3 photos
- Try different frames (ganti dropdown)
- Click "⬇️ DOWNLOAD CARD" → PNG file downloaded
- Click individual photo buttons → Download JPEGs

### Step 7: Retake
- Click "🔄 RETAKE"
- Loop kembali ke photo capture

## 🚀 Production Build Test

```bash
npm run build
npm start
```
- Build artifacts di `.next/`
- Server start di http://localhost:3000
- Test sama seperti dev

## 📱 Browser Compatibility

Tested:
- ✅ Chrome/Chromium (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🎨 Customization

### Change Password
Edit `.env.local`:
```
NEXT_PUBLIC_DEMO_PASSWORD=your_password_here
```

### Change Colors
Edit `tailwind.config.js` di theme.colors.neon section

### Add More Frames
Edit `components/PhotoCardGenerator.tsx` - add to FRAMES array

### Change Countdown
Edit `components/CameraCapture.tsx` - change `setCountdown(3)` to desired seconds

## 🔍 Debugging

### Check Console
- Open DevTools (F12)
- Console tab untuk error messages
- Network tab untuk API calls

### API Testing
```bash
# Test login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"password":"photobox2024"}'

# Health check
curl http://localhost:3000/api/health
```

## 📦 What's Included

✅ Authentication system
✅ Real-time token matching
✅ Camera capture dengan countdown
✅ Photo card generation
✅ Download functionality
✅ Responsive UI
✅ Neobrutalism design
✅ Performance optimized

## ⚠️ Known Limitations

- Sessions: In-memory only (resets on server restart)
- Photos: Stored in browser memory (lost on refresh)
- Token matching: Same server instance only
- Camera: Requires HTTPS on production (except localhost)

## 🌐 Deployment Checklist

- [ ] Repository created
- [ ] .env.local configured
- [ ] `npm run build` successful
- [ ] `npm start` tested locally
- [ ] Pushed to GitHub
- [ ] Connected to Vercel
- [ ] Environment variables set (if custom password)
- [ ] Visit deployed URL
- [ ] Test login → dashboard → capture → download

## 🆘 Common Issues

### "Camera access denied"
→ Check browser permissions, try incognito mode

### "Token not matching"
→ Ensure both users entered correct token, refresh page

### "Download failed"
→ Check browser console, try different browser

### "Build fails on Vercel"
→ Check Vercel logs, ensure node_modules correct

## 💡 Tips & Tricks

- Share dashboard token via QR code generator
- Use different frame styles untuk variety
- Download photocard + share di social media
- Test pada different devices untuk mobile experience

---

**Enjoy your Virtual Photobox! 🎭📸**
