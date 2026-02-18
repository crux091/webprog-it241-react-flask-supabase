# 🚀 Full Deployment Guide

Complete guide to deploy your Guestbook to production.

## Overview

- **Frontend** (Next.js) → **Vercel** ✅ Already deployed!
- **Backend** (NestJS) → **Railway** (deploy now)
- **Database** (PostgreSQL) → **Supabase** ✅ Already setup!

---

## 1️⃣ Deploy Backend to Railway

### Quick Steps:

1. **Go to Railway**
   - Visit https://railway.app
   - Login with GitHub

2. **Create New Project**
   - Click "New Project" → "Deploy from GitHub repo"
   - Select your guestbook repository

3. **Configure**
   - Set root directory: `backend`
   - Build command: `npm install && npm run build`
   - Start command: `npm run start:prod`

4. **Environment Variables**
   Add these in Railway dashboard:
   ```env
   SUPABASE_URL=https://ftolrironsobyxibypzc.supabase.co
   SUPABASE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZ0b2xyaXJvbnNvYnl4aWJ5cHpjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njg4NTg4MDUsImV4cCI6MjA4NDQzNDgwNX0.isvx-oLRuqs_cGny52F9hK6SF9UZhqvsP76zxMCmWNo
   PORT=3001
   NODE_ENV=production
   CLIENT_URL=https://webprog-it241-react-flask-supabase-virid.vercel.app
   ```

5. **Deploy & Get URL**
   - Click Deploy
   - Generate domain in Settings → Networking
   - Copy your Railway URL (e.g., `https://guestbook-production.up.railway.app`)

📖 **Detailed guide**: See [backend/RAILWAY.md](backend/RAILWAY.md)

---

## 2️⃣ Update Vercel Frontend

Now connect your frontend to the deployed backend:

1. **Go to Vercel Dashboard**
   - https://vercel.com/dashboard
   - Select your guestbook project

2. **Add Environment Variable**
   - Settings → Environment Variables
   - Add:
     ```
     Name: NEXT_PUBLIC_API_URL
     Value: https://your-railway-url.railway.app
     ```
   - Apply to: Production

3. **Redeploy**
   - Deployments tab → Click ⋯ on latest → Redeploy

📖 **Detailed guide**: See [frontend/VERCEL.md](frontend/VERCEL.md)

---

## 3️⃣ Test Your Live App

1. **Visit your Vercel URL**:
   https://webprog-it241-react-flask-supabase-virid.vercel.app

2. **Try adding a comment**:
   - Enter name and message
   - Click Submit
   - Should save to Supabase!

3. **Check backend directly**:
   ```bash
   curl https://your-railway-url.railway.app/comments
   ```

---

## ✅ Checklist

- [x] Supabase database setup
- [x] Frontend deployed to Vercel
- [ ] Backend deployed to Railway
- [ ] Environment variables configured in Railway
- [ ] Railway URL added to Vercel
- [ ] Vercel redeployed
- [ ] Live site tested

---

## URLs Summary

| Service | URL | Status |
|---------|-----|--------|
| Frontend | https://webprog-it241-react-flask-supabase-virid.vercel.app | ✅ Deployed |
| Backend | `https://your-railway-url.railway.app` | ⏳ Deploy now |
| Database | https://ftolrironsobyxibypzc.supabase.co | ✅ Active |

---

## Auto-Deployment

After setup, both platforms auto-deploy on `git push`:
- Push to GitHub → Railway redeploys backend
- Push to GitHub → Vercel redeploys frontend

---

## Troubleshooting

### Frontend can't connect to backend?
1. Check `NEXT_PUBLIC_API_URL` is set in Vercel
2. Verify Railway backend is running
3. Check Railway logs for errors

### CORS errors?
- Ensure `CLIENT_URL` in Railway matches your Vercel URL exactly
- No trailing slashes

### Database errors?
- Check Supabase is active
- Verify environment variables are correct
- Check RLS policies in Supabase

---

## Cost Breakdown

| Service | Plan | Cost |
|---------|------|------|
| Vercel | Hobby | Free |
| Railway | Free Tier | Free (500 hrs/month) |
| Supabase | Free Tier | Free |
| **Total** | | **$0/month** 🎉 |

---

**Need help?** Check individual deployment guides:
- [backend/RAILWAY.md](backend/RAILWAY.md)
- [frontend/VERCEL.md](frontend/VERCEL.md)
