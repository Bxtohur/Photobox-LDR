# 🚀 Photobox - Deployment Guide

## Pre-Deployment Checklist

- [ ] `npm run build` successful (no errors)
- [ ] `npm start` works locally
- [ ] All pages accessible (/, /dashboard, /booth)
- [ ] Camera capture works
- [ ] Download functionality works
- [ ] No console errors

## Step-by-Step Deployment to Vercel

### 1. Create GitHub Repository

```bash
cd /c/Development/9router/Photobox

# Initialize git
git init
git add .
git commit -m "Initial Photobox commit"

# Create repo on GitHub.com, then:
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/photobox.git
git push -u origin main
```

### 2. Deploy on Vercel

Option A: CLI (Recommended)
```bash
npm i -g vercel
vercel
# Follow prompts, select your GitHub repo
```

Option B: Web Dashboard
1. Visit https://vercel.com/new
2. Import GitHub repository
3. Click "Deploy"
4. Wait 1-2 minutes for build

### 3. Configure Environment Variables (Optional)

In Vercel Dashboard → Settings → Environment Variables:

```
NEXT_PUBLIC_DEMO_PASSWORD = your_secure_password
```

Leave blank to use default: `photobox2024`

### 4. Custom Domain (Optional)

1. Vercel Dashboard → Domains
2. Add your domain
3. Follow DNS setup instructions

## Deployment Monitoring

### Build Logs
- Visit Vercel Dashboard → Deployments
- Click latest deployment
- View logs for errors

### Performance
- Vercel Analytics dashboard
- Check First Load JS (~102 KB)
- Monitor API response times

### Errors
- Check browser console (F12)
- Check Vercel function logs
- Review deployment logs

## Post-Deployment

### Test
1. Visit your Vercel URL
2. Login with password
3. Test full flow: dashboard → token → capture → download

### Share
- Share URL with friends
- Test on mobile devices
- Share photocard downloads

### Monitor
- Check daily for errors
- Monitor Vercel analytics
- Update if issues found

## Rollback (If Needed)

Vercel Dashboard → Deployments → Click previous deployment → "Rollback"

## Common Deployment Issues

### Build Fails
```
Solution: Check Vercel logs, ensure all files present
```

### Camera Not Working
```
Solution: Production must use HTTPS (Vercel default)
```

### Download Fails
```
Solution: Check CORS settings, try different browser
```

### Slow Performance
```
Solution: Check Vercel Analytics, optimize images if added
```

## Environment Setup

### Development
```
NEXT_PUBLIC_DEMO_PASSWORD=photobox2024
NEXT_PUBLIC_API_URL=http://localhost:3000
```

### Production (Vercel)
```
NEXT_PUBLIC_DEMO_PASSWORD=your_password
NEXT_PUBLIC_API_URL=https://your-app.vercel.app
```

## Maintenance

### Update Dependencies
```bash
npm update
npm run build
git push
```

### Add Features
- Edit in /app, /components, /lib
- Test locally: `npm run dev`
- Commit and push
- Vercel auto-deploys

### Monitor Usage
- Vercel Dashboard: Bandwidth, Function invocations
- Free tier limits: Check monthly
- Upgrade if needed (pay-as-you-go)

## Performance Tips

✓ Photos stored client-side (no server storage)
✓ No database queries (in-memory auth)
✓ Minimal JavaScript (~102 KB)
✓ CSS purged by Tailwind
✓ Images optimized by Vercel

## Security Notes

- Password sent via HTTPS (Vercel default)
- Sessions expire after 30 min
- No sensitive data in localStorage
- Camera access requires user permission

---

**Ready to deploy? Let's go! 🚀**
