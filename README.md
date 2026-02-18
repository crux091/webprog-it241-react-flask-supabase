# 📖 Guest Book System

A beautiful, minimalist guest book application where visitors can leave messages. Built with modern web technologies for a seamless experience.

![Version](https://img.shields.io/badge/version-2.0.0-blue.svg)
![React](https://img.shields.io/badge/React-18.2-61dafb.svg)
![Vite](https://img.shields.io/badge/Vite-5.1-646cff.svg)
![NestJS](https://img.shields.io/badge/NestJS-10.3-e0234e.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

---

## 🌟 What Is This?

Think of this as a **digital guest book** - just like the physical guest books you see at weddings or hotels, but on the web! 

**What it does:**
- ✍️ Visitors can write their name and leave a message
- 👀 Everyone can see all the messages that have been left
- 🕐 Messages are sorted with the newest ones appearing first
- 📱 Works beautifully on both phones and computers

---

## 🎯 How Does It Work? (Simple Overview)

Imagine three friends working together to run a restaurant:

1. **The Frontend (Client)** - This is like the **dining area** where customers interact
   - Built with React (a tool for making websites interactive)
   - Has a form to write messages and displays all existing messages
   - Lives in the `client/` folder

2. **The Backend (Server)** - This is like the **kitchen** where the work happens
   - Built with NestJS (a tool for building powerful servers)
   - Receives new messages and stores them
   - Fetches all messages when requested
   - Lives in the `server/` folder

3. **The Database (Supabase)** - This is like the **storage room** where everything is kept
   - Stores all the messages permanently
   - Hosted in the cloud (on the internet) by Supabase

**The Flow:**
```
You write a message → Frontend sends it to Backend → Backend saves it to Database
You view messages → Frontend asks Backend → Backend gets them from Database → Shows on screen
```

---

## 🚀 Quick Start (Step-by-Step for Beginners)

### Prerequisites (Things You Need First)

Before starting, make sure you have these installed on your computer:

1. **Node.js** (version 18 or higher)
   - Download from: https://nodejs.org/
   - This lets you run JavaScript on your computer
   - Check if installed: Open terminal and type `node --version`

2. **npm** (comes with Node.js)
   - This helps you install other tools
   - Check if installed: `npm --version`

3. **A Supabase Account** (Free!)
   - Sign up at: https://supabase.com/
   - This is where your messages will be stored

---

### Step 1: Get the Code

**Option A - Clone from Git:**
```bash
git clone https://github.com/yourusername/guestbook-system.git
cd guestbook-system
```

**Option B - If you already have the folder:**
Just navigate to it:
```bash
cd path/to/guestbook-system
```

---

### Step 2: Set Up Supabase (Your Database)

1. **Create a New Project**
   - Go to https://app.supabase.com/
   - Click "New Project"
   - Give it a name (e.g., "my-guestbook")
   - Choose a strong password
   - Select a region close to you
   - Wait for it to set up (takes ~2 minutes)

2. **Create the Database Table**
   - In your Supabase project, click on "SQL Editor" (left sidebar)
   - Click "New Query"
   - Copy the ENTIRE contents of the `database-setup.sql` file
   - Paste it into the editor
   - Click "Run" (or press Ctrl+Enter)
   - You should see "Success" and some sample messages

3. **Get Your API Keys**
   - Click on "Settings" (gear icon) → "API"
   - You'll see three important things:
     - **Project URL** (looks like `https://xxxxx.supabase.co`)
     - **anon public** key (long string of characters)
     - **service_role** key (another long string - keep this secret!)

---

### Step 3: Configure Environment Variables

1. **Find the `.env` file** in the root folder (same level as `package.json`)

2. **Open it and replace** the placeholder values with your Supabase values:

```env
# Replace these with YOUR actual values from Supabase
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_KEY=your-service-role-key-here

# These can stay as they are
PORT=4000
NODE_ENV=development
CLIENT_URL=http://localhost:3000
VITE_API_URL=http://localhost:4000
```

3. **Save the file**

⚠️ **Important:** Never share your `.env` file or commit it to Git! It contains secret keys.

---

### Step 4: Install Everything

Open your terminal in the project root and run:

```bash
npm install
```

**What this does:**
- Installs all the tools needed for the root project
- Then automatically installs tools for both client and server
- This might take 2-3 minutes

You'll see lots of text scrolling - that's normal!

---

### Step 5: Run the Application 🎉

This is the magic part - **one command runs everything:**

```bash
npm run dev
```

**What happens:**
- ✅ The server (backend) starts on `http://localhost:4000`
- ✅ The client (frontend) starts on `http://localhost:3000`
- ✅ Your browser automatically opens the app
- ✅ Both run simultaneously - no need for separate terminals!

**You should see:**
```
[server] Guest Book Server is running!
[server] Port: 4000
[client] Local: http://localhost:3000
```

**Open your browser to:** `http://localhost:3000`

---

## 🎨 Design Philosophy

This application follows a **minimalist design** with:

- **Color Scheme:**
  - Primary: Blue (#2563EB) - Professional and clean
  - Background: Dark Navy (#0B0F19) - Easy on the eyes
  - Text: White/Gray - High contrast for readability

- **Layout Principles:**
  - Lots of white space (breathing room)
  - Flat cards with subtle borders
  - Minimal shadows
  - Smooth hover effects
  - Mobile-first responsive design

---

## 📁 Folder Structure Explained

```
guestbook-system/
│
├── client/                    🎨 Frontend (What users see)
│   ├── src/
│   │   ├── components/       # Reusable UI pieces
│   │   │   ├── CommentCard.tsx      # Individual message display
│   │   │   ├── CommentForm.tsx      # Form to write messages
│   │   │   └── CommentList.tsx      # Shows all messages
│   │   ├── services/         # Talks to the backend
│   │   │   └── api.service.ts       # API communication
│   │   ├── types/            # TypeScript definitions
│   │   │   └── comment.ts           # What a comment looks like
│   │   ├── App.tsx           # Main application component
│   │   └── main.tsx          # Entry point
│   ├── index.html            # The HTML page
│   ├── package.json          # Client dependencies
│   └── vite.config.ts        # Vite configuration
│
├── server/                    ⚙️ Backend (The engine)
│   ├── src/
│   │   ├── comments/         # Everything about comments
│   │   │   ├── dto/                 # Data validation rules
│   │   │   ├── entities/            # Database models
│   │   │   ├── supabase/            # Database connection
│   │   │   ├── comments.controller.ts   # Handles requests
│   │   │   ├── comments.service.ts      # Business logic
│   │   │   └── comments.module.ts       # Module definition
│   │   ├── config/           # Configuration management
│   │   ├── app.module.ts     # Root module
│   │   └── main.ts           # Server entry point
│   ├── package.json          # Server dependencies
│   └── tsconfig.json         # TypeScript configuration
│
├── .env                       🔐 Environment variables (secrets)
├── .env.example               📄 Template for .env
├── database-setup.sql         🗄️ Database creation script
├── package.json               📦 Root configuration & scripts
└── README.md                  📖 This file!
```

---

## 🔄 Data Flow (How Information Moves)

Let's trace what happens when you submit a message:

### Creating a Message:

1. **User types** name and message in the form
2. **CommentForm** validates the input (checks if fields are filled)
3. **API Service** sends data to server via HTTP POST
4. **Server Controller** receives the request
5. **Service Layer** validates data again (double-check!)
6. **Supabase Service** saves to database
7. **Database** stores the message and returns it with ID & timestamp
8. **Response flows back** through the same path
9. **Frontend** displays the new message immediately

### Viewing Messages:

1. **Page loads** → Frontend makes HTTP GET request
2. **Server** fetches all messages from database
3. **Database** returns messages sorted by newest first
4. **Frontend** renders each message as a CommentCard
5. **You see** all the messages!

---

## 🛠️ Available Commands

### Root Level (Run from main folder):

| Command | What It Does |
|---------|-------------|
| `npm run dev` | **Run everything** - Starts both client and server together |
| `npm run build` | Build both client and server for production |
| `npm run install:all` | Install all dependencies everywhere |
| `npm run clean` | Delete all node_modules and build folders |

### Client Only (cd into `client/` first):

| Command | What It Does |
|---------|-------------|
| `npm run dev` | Run just the frontend on port 3000 |
| `npm run build` | Create production-ready frontend |
| `npm run preview` | Preview the production build |

### Server Only (cd into `server/` first):

| Command | What It Does |
|---------|-------------|
| `npm run start:dev` | Run just the backend on port 4000 |
| `npm run build` | Compile TypeScript to JavaScript |
| `npm run start:prod` | Run production server |

---

## 🔧 Configuration Options

### Changing the Ports:

Edit the `.env` file:

```env
PORT=5000                    # Server will run on 5000 instead of 4000
VITE_API_URL=http://localhost:5000  # Update client to match
```

### Changing the Theme:

Edit `client/tailwind.config.js`:

```javascript
colors: {
  primary: {
    blue: '#2563EB',  // Change this to any color
    dark: '#0B0F19',  // Change background color
  },
}
```

---

## 🐛 Troubleshooting (Common Issues)

### Problem: "Port 3000 is already in use"

**Solution:**
- Close other applications using port 3000
- Or change the port in `client/vite.config.ts`

### Problem: "Cannot connect to database"

**Solution:**
- Check your `.env` file has correct Supabase credentials
- Make sure you ran the `database-setup.sql` script
- Verify your Supabase project is active

### Problem: "Module not found" errors

**Solution:**
```bash
# Delete all node_modules and reinstall
npm run clean
npm run install:all
```

### Problem: Server won't start

**Solution:**
```bash
# Check if something is using port 4000
# On Windows:
netstat -ano | findstr :4000

# Kill the process or change PORT in .env
```

### Problem: Build errors

**Solution:**
- Make sure you're using Node.js version 18 or higher
- Run `node --version` to check
- Update if needed: https://nodejs.org/

---

## 📚 Technologies Used (What Powers This)

### Frontend (Client):
- **React** - Makes the website interactive
- **Vite** - Fast build tool (faster than webpack)
- **TypeScript** - JavaScript with type checking (catches errors early)
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - Makes HTTP requests to the server

### Backend (Server):
- **NestJS** - Professional Node.js framework
- **TypeScript** - Type-safe JavaScript
- **class-validator** - Validates incoming data
- **Supabase Client** - Connects to database

### Database:
- **Supabase** - PostgreSQL database in the cloud
- **PostgreSQL** - Robust SQL database

### Development Tools:
- **ESLint** - Finds code problems
- **Prettier** - Makes code look consistent
- **Concurrently** - Runs multiple commands at once

---

## 🚀 Deployment (Putting It Online)

### Deploying the Client (Frontend):

**Recommended: Vercel (Free & Easy)**

1. Push your code to GitHub
2. Go to https://vercel.com/
3. Click "New Project"
4. Import your repository
5. Set root directory to `client`
6. Add environment variable: `VITE_API_URL` (your deployed server URL)
7. Deploy!

**Or use Netlify:**
1. Similar to Vercel
2. Build command: `npm run build`
3. Publish directory: `client/dist`

### Deploying the Server (Backend):

**Recommended: Railway.app or Render.com (Free tier available)**

1. Push code to GitHub
2. Create new project on Railway/Render
3. Set root directory to `server`
4. Add all environment variables from `.env`
5. Set build command: `npm run build`
6. Set start command: `npm run start:prod`
7. Deploy!

---

## 🔒 Security Best Practices

1. **Never commit `.env` file** to Git (it's in .gitignore)
2. **Use Row Level Security** in Supabase (already set up in SQL script)
3. **Validate all inputs** (already implemented with class-validator)
4. **Rate limiting** - Consider adding in production
5. **HTTPS only** in production (handled by deployment platforms)

---

## ✨ Future Enhancements (Ideas to Expand)

Want to make this better? Here are some ideas:

### Easy Additions:
- [ ] Add a character counter that changes color as you approach the limit
- [ ] Add emoji picker for messages
- [ ] Add a "like" button for messages
- [ ] Show total number of visitors

### Intermediate:
- [ ] Pagination (show 10 messages at a time)
- [ ] Search/filter messages
- [ ] Dark/Light theme toggle
- [ ] Email notifications for new messages
- [ ] User avatars (upload images)

### Advanced:
- [ ] User authentication (login system)
- [ ] Admin panel to moderate messages
- [ ] Real-time updates (WebSocket)
- [ ] Message reactions (👍 ❤️ 😂)
- [ ] Export messages to PDF

---

## 🤝 Contributing

Found a bug? Have an idea? Contributions are welcome!

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/cool-feature`
3. Commit changes: `git commit -m 'Add cool feature'`
4. Push to branch: `git push origin feature/cool-feature`
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License - feel free to use it for anything!

---

## 💬 Support

Having trouble? Here's how to get help:

1. **Check the Troubleshooting section** above
2. **Read the error message** - it usually tells you what's wrong
3. **Google the error** - someone else has probably had the same issue
4. **Check Supabase status** - https://status.supabase.com/
5. **Create an issue** on GitHub with:
   - What you tried to do
   - What happened instead
   - Error messages (screenshots help!)
   - Your Node.js version (`node --version`)

---

## 🎓 Learning Resources

Want to understand the technologies better?

- **React:** https://react.dev/learn
- **TypeScript:** https://www.typescriptlang.org/docs/
- **NestJS:** https://docs.nestjs.com/
- **Supabase:** https://supabase.com/docs
- **Tailwind CSS:** https://tailwindcss.com/docs
- **Vite:** https://vitejs.dev/guide/

---

## 🌟 Acknowledgments

- Inspired by traditional guest books
- Built with love and modern web technologies
- Special thanks to the open-source community

---

**Made with ❤️ for learning and sharing**

*Remember: Every expert was once a beginner. Keep learning, keep building!* 🚀
#   w e b p r o g - i t 2 4 1 - r e a c t - f l a s k - s u p a b a s e  
 #   w e b p r o g - i t 2 4 1 - r e a c t - f l a s k - s u p a b a s e  
 #   w e b p r o g - i t 2 4 1 - r e a c t - f l a s k - s u p a b a s e  
 