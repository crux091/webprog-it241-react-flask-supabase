# Railway Deployment Guide - Backend

Deploy your NestJS backend to Railway in minutes!

## Prerequisites
- Railway account (sign up at https://railway.app)
- GitHub account
- Your code pushed to GitHub ✅

## Step-by-Step Deployment

### 1. Create Railway Account
1. Go to https://railway.app
2. Click **"Login"** → **"Login with GitHub"**
3. Authorize Railway to access your GitHub

### 2. Create New Project
1. Click **"New Project"**
2. Select **"Deploy from GitHub repo"**
3. Choose your **guestbook** repository
4. Railway will start analyzing your project

### 3. Configure Service
1. Railway will detect multiple folders - select **backend** as root directory
2. Or manually set:
   - **Root Directory**: `backend`
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm run start:prod`

### 4. Add Environment Variables
Click **"Variables"** and add these:

```env
SUPABASE_URL=https://ftolrironsobyxibypzc.supabase.co
SUPABASE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZ0b2xyaXJvbnNvYnl4aWJ5cHpjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njg4NTg4MDUsImV4cCI6MjA4NDQzNDgwNX0.isvx-oLRuqs_cGny52F9hK6SF9UZhqvsP76zxMCmWNo
PORT=3001
NODE_ENV=production
CLIENT_URL=https://webprog-it241-react-flask-supabase-virid.vercel.app
```

**Important**: Update `CLIENT_URL` with your actual Vercel URL!

### 5. Deploy
1. Click **"Deploy"**
2. Wait 2-3 minutes for build to complete
3. Check the **Deployments** tab for status

### 6. Get Your Backend URL
1. Go to **Settings** tab
2. Click **"Generate Domain"** under **"Networking"**
3. Copy your URL (e.g., `https://guestbook-production.up.railway.app`)

### 7. Update Vercel
Now go to your Vercel project and set:
```
NEXT_PUBLIC_API_URL=https://your-railway-url.railway.app
```

## Testing Your Deployment

Test your backend API:
```bash
curl https://your-railway-url.railway.app/comments
```

Should return an array of comments (or empty array).

## Auto-Deployment

Railway automatically redeploys when you push to GitHub! 🎉

Every `git push` to your main branch will trigger a new deployment.

## Troubleshooting

### Build fails?
- Check **Build Logs** in Railway dashboard
- Verify all environment variables are set
- Check that `backend/package.json` has all dependencies

### Can't connect?
- Verify the generated domain is accessible
- Check **Deploy Logs** for errors
- Ensure PORT is set to 3001

### CORS errors?
- Make sure `CLIENT_URL` in Railway matches your Vercel URL exactly
- No trailing slash in the URL

## Cost

Railway free tier includes:
- 500 hours/month (enough for one service 24/7)
- Perfect for development and small projects

---

**Next Step**: After Railway is deployed, update Vercel's `NEXT_PUBLIC_API_URL` environment variable!
