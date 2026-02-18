# Vercel Deployment Guide

## Quick Deploy to Vercel

### Prerequisites
- Vercel account (sign up at https://vercel.com)
- GitHub repository pushed (✅ you've done this)
- Backend API deployed (deploy backend first)

### Deployment Steps

1. **Go to Vercel Dashboard**
   - Visit https://vercel.com/new
   - Sign in with GitHub

2. **Import Your Repository**
   - Select your guestbook repository
   - Click "Import"

3. **Configure Project**
   - Framework Preset: **Next.js** (auto-detected)
   - Root Directory: **frontend**
   - Build Command: `npm run build`
   - Output Directory: `.next`
   - Install Command: `npm install`

4. **Add Environment Variable**
   - Click "Environment Variables"
   - Add:
     ```
     Name: NEXT_PUBLIC_API_URL
     Value: https://your-backend-url.com
     ```
   - Replace with your actual deployed backend URL

5. **Deploy**
   - Click "Deploy"
   - Wait 2-3 minutes
   - Get your live URL: `https://your-app.vercel.app`

## Environment Variables

For production, you need:

- `NEXT_PUBLIC_API_URL` - Your deployed backend API URL

## After Deployment

1. Test your live site
2. Update backend CORS to allow your Vercel URL
3. Share your guestbook with the world!

## Redeploy

Vercel auto-deploys on every `git push` to main branch.

## Troubleshooting

**Build fails?**
- Check that `NEXT_PUBLIC_API_URL` is set in Vercel dashboard
- Verify the backend URL is accessible

**API calls fail?**
- Ensure backend CORS allows your Vercel domain
- Check environment variables in Vercel dashboard
