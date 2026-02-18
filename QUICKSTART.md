# 🚀 QUICK START GUIDE

Get the Guest Book System running in 5 minutes!

## Prerequisites Checklist

- [ ] Node.js 18+ installed (`node --version`)
- [ ] npm installed (`npm --version`)
- [ ] Supabase account created (https://supabase.com)

## Step-by-Step Setup

### 1️⃣ Database Setup (2 minutes)

1. Go to https://app.supabase.com/ and sign in
2. Click **"New Project"**
3. Fill in details:
   - Name: `guestbook`
   - Password: [choose a strong one]
   - Region: [closest to you]
4. Wait for project to be created
5. Click **"SQL Editor"** → **"New Query"**
6. Copy contents of `database-setup.sql` and paste
7. Click **"Run"**
8. Click **"Settings"** → **"API"** and copy:
   - Project URL
   - anon public key
   - service_role key

### 2️⃣ Environment Configuration (1 minute)

1. Open `.env` file in root folder
2. Replace placeholder values:

```env
SUPABASE_URL=https://xxxxx.supabase.co           # ← Your Project URL
SUPABASE_ANON_KEY=ey...                          # ← Your anon key
SUPABASE_SERVICE_KEY=ey...                       # ← Your service_role key

PORT=4000
NODE_ENV=development
CLIENT_URL=http://localhost:3000
VITE_API_URL=http://localhost:4000
```

3. Save the file

### 3️⃣ Install Dependencies (1 minute)

```bash
npm install
```

This installs everything for root, client, and server.

### 4️⃣ Run the Application (1 minute)

```bash
npm run dev
```

**That's it!** 🎉

Your browser should automatically open to `http://localhost:3000`

You'll see:
- ✅ Server running on port 4000 (backend)
- ✅ Client running on port 3000 (frontend)
- ✅ A beautiful blue and black guest book interface

## Test It Out

1. **Type your name** (e.g., "Alice")
2. **Write a message** (e.g., "Hello, world!")
3. **Click "Submit Message"**
4. **Watch it appear** instantly at the top of the list!

## Troubleshooting

### ❌ Port already in use?

**Windows:**
```bash
netstat -ano | findstr :3000
taskkill /PID [PID] /F
```

**macOS/Linux:**
```bash
lsof -ti:3000 | xargs kill -9
```

### ❌ Cannot connect to database?

- Double-check `.env` values
- Make sure Supabase project is active
- Verify you ran the database setup SQL

### ❌ npm install fails?

```bash
npm cache clean --force
npm install
```

### ❌ Still not working?

1. Check the terminal for error messages
2. Open browser DevTools (F12) and check Console
3. See detailed troubleshooting in README.md

## What's Next?

Now that it's running:

- ✏️ **Customize colors** - Edit `client/tailwind.config.js`
- 📝 **Modify validation** - Edit `server/src/comments/dto/create-comment.dto.ts`
- 🎨 **Change styling** - Edit component CSS files
- 🚀 **Deploy it** - See README.md deployment section

## Folder Structure at a Glance

```
guestbook-system/
├── client/          ← Frontend (React + Vite)
├── server/          ← Backend (NestJS)
├── .env             ← Your configuration (UPDATE THIS!)
├── package.json     ← Root scripts
└── README.md        ← Full documentation
```

## Key Commands

| Command | What It Does |
|---------|-------------|
| `npm run dev` | Run both client and server |
| `npm run build` | Build for production |
| `npm run clean` | Clean all node_modules |

## Important Files

- **`.env`** - Configure your Supabase credentials HERE
- **`database-setup.sql`** - Run this in Supabase SQL Editor
- **`README.md`** - Complete documentation (read this!)

## Need Help?

1. **Read the full README.md** - It has detailed explanations
2. **Check DATABASE.md** - Database-specific help
3. **See DOCUMENTATION.md** - Technical details
4. **Check CHANGELOG.md** - What's new

## Success Checklist

After following this guide, you should have:

- [x] Supabase project created
- [x] Database table created with sample data
- [x] `.env` file configured with your credentials
- [x] All dependencies installed
- [x] Both servers running
- [x] Application accessible in browser
- [x] Able to create and view comments

**Congratulations!** You're now running a full-stack application! 🎊

---

**Time to complete:** ~5 minutes  
**Difficulty:** Beginner-friendly  
**Support:** See README.md for detailed help
