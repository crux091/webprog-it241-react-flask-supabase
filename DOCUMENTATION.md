# Guest Book System - Project Documentation

## Overview

This is a complete refactored monorepo implementation of a Guest Book system using React (Vite), NestJS, and Supabase.

## Architecture

### Monorepo Structure

The project uses a **monorepo** architecture managed with npm workspaces:

```
guestbook-system/
├── client/     - React + Vite frontend
├── server/     - NestJS backend
├── .env        - Shared environment variables
└── package.json - Root workspace configuration
```

### Technology Stack

**Frontend (Client):**
- React 18.2
- Vite 5.1 (build tool)
- TypeScript 5.3
- Tailwind CSS 3.4
- Axios (HTTP client)

**Backend (Server):**
- NestJS 10.3
- TypeScript 5.3
- class-validator (DTO validation)
- Supabase JS SDK

**Database:**
- Supabase (PostgreSQL)

**Development:**
- Concurrently (run both servers)
- ESLint + Prettier (code quality)

## Key Features

### Auto-Run System

The most important feature is the **single-command auto-run**:

```bash
npm run dev
```

This command:
1. Starts the NestJS server on port 4000
2. Starts the React dev server on port 3000
3. Runs both concurrently with color-coded output
4. Blue = Server logs
5. Cyan = Client logs

Implementation: `concurrently` package in root `package.json`

### Component Architecture

**Client Components:**
- `CommentForm` - Controlled form with validation
- `CommentList` - Renders array of comments
- `CommentCard` - Individual comment display with avatar

**Server Modules:**
- `CommentsModule` - Feature module for comments
- `ConfigModule` - Environment configuration
- `SupabaseService` - Database client singleton

### API Design

RESTful endpoints:

```
GET  /comments     - Fetch all comments (newest first)
POST /comments     - Create new comment
GET  /             - Health check
```

### Data Flow

1. User submits form → 
2. CommentForm validates → 
3. ApiService (axios) sends POST → 
4. CommentsController receives → 
5. CommentsService validates with DTOs → 
6. SupabaseService saves to DB → 
7. Response returns through stack → 
8. Frontend updates UI

## Design System

### Color Palette

```css
Primary Blue:    #2563EB
Background Dark: #0B0F19
Text White:      #FFFFFF
Text Gray:       #9CA3AF
Border Blue:     rgba(37, 99, 235, 0.2)
```

### Typography

- Font Family: Inter (via Google Fonts)
- Headings: 600-700 weight
- Body: 400 weight
- Monospace: for code

### Component Patterns

- **Cards**: Flat with blue borders, subtle hover lift
- **Buttons**: Blue gradient, rounded, scale on hover
- **Forms**: Dark inputs with blue focus rings
- **Spacing**: Generous padding and margins
- **Shadows**: Minimal, only on hover

## Environment Configuration

### Centralized .env

All environment variables in **one file** at root:

```env
# Supabase (shared by client & server)
SUPABASE_URL=...
SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_KEY=...

# Server
PORT=4000
NODE_ENV=development

# Client
CLIENT_URL=http://localhost:3000
VITE_API_URL=http://localhost:4000
```

### How it's loaded:

**Server:** `dotenv.config({ path: '../.env' })`  
**Client:** Vite automatically reads `.env` with `VITE_` prefix

## Development Workflow

### Initial Setup

```bash
# 1. Install root dependencies
npm install

# 2. Install all workspace dependencies
npm run install:all

# 3. Configure .env with Supabase credentials

# 4. Run database setup SQL in Supabase

# 5. Start development
npm run dev
```

### Making Changes

**Frontend:**
1. Edit files in `client/src/`
2. Vite hot-reloads automatically
3. Check browser console for errors

**Backend:**
1. Edit files in `server/src/`
2. NestJS watch mode recompiles automatically
3. Check terminal for compilation errors

### Code Quality

```bash
# Lint frontend
cd client && npm run lint

# Lint backend
cd server && npm run lint

# Format code (if Prettier configured)
cd client && npm run format
cd server && npm run format
```

## Deployment Strategy

### Frontend Deployment (Vercel)

```bash
# Build command
cd client && npm run build

# Output directory
client/dist

# Environment variables needed
VITE_API_URL=https://your-backend-url.com
```

### Backend Deployment (Railway/Render/Heroku)

```bash
# Build command
cd server && npm run build

# Start command
cd server && npm run start:prod

# Environment variables needed
SUPABASE_URL=...
SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_KEY=...
PORT=4000
CLIENT_URL=https://your-frontend-url.com
```

### Database (Supabase)

Already cloud-hosted, no deployment needed. Just ensure:
- RLS policies are enabled
- API keys are kept secret
- Backup strategy in place

## Security Considerations

### Input Validation

**Client-side:**
- Form validation before submit
- Character counters
- Required field checks

**Server-side:**
- class-validator DTOs
- @IsString(), @IsNotEmpty(), @MaxLength()
- Whitelist unknown properties

### API Security

- CORS enabled for specific origin
- Environment variables for secrets
- No exposed service keys in client
- Validation pipe globally applied

### Database Security

- Row Level Security (RLS) enabled
- Public read/insert policies
- Input constraints (character limits)
- Prepared statements (SQL injection safe)

## Testing Strategy

### Manual Testing Checklist

**Frontend:**
- [ ] Form validates empty fields
- [ ] Character limits enforced (100 name, 500 message)
- [ ] Messages load on page load
- [ ] New message appears after submit
- [ ] Loading states show correctly
- [ ] Error states display properly
- [ ] Mobile responsive
- [ ] Hover effects work

**Backend:**
- [ ] POST /comments creates entry
- [ ] GET /comments returns sorted list
- [ ] Invalid data rejected
- [ ] Database connection works
- [ ] CORS allows frontend requests

**Integration:**
- [ ] End-to-end: submit → save → display
- [ ] Multiple users can post
- [ ] Newest comments show first

## Performance Optimization

### Frontend

- Code splitting with Vite
- Lazy component loading possible
- Optimized CSS with Tailwind purge
- Minified production builds

### Backend

- Supabase connection pooling
- Database indexes on `created_at`
- Efficient SQL queries (SELECT specific fields if scaling)

### Database

- Indexed `created_at` column
- Efficient query planning
- Connection pooling via Supabase

## Future Enhancements

### High Priority
- [ ] Pagination (10 comments per page)
- [ ] Real-time updates with WebSocket
- [ ] Rich text editor for messages
- [ ] User authentication

### Medium Priority
- [ ] Comment editing/deletion
- [ ] Reactions (likes, emojis)
- [ ] Search and filter
- [ ] Admin moderation panel

### Low Priority
- [ ] Export to PDF
- [ ] Email notifications
- [ ] Social media sharing
- [ ] Analytics dashboard

## Troubleshooting Guide

### Build Issues

**Problem:** TypeScript errors  
**Solution:** Delete `node_modules`, reinstall, check TS version

**Problem:** Vite build fails  
**Solution:** Check `vite.config.ts`, ensure paths are correct

### Runtime Issues

**Problem:** CORS errors  
**Solution:** Verify `CLIENT_URL` in server `.env`, check CORS config in `main.ts`

**Problem:** Database connection fails  
**Solution:** Check Supabase credentials, verify project is active

**Problem:** 404 on API calls  
**Solution:** Verify `VITE_API_URL` matches server port

## Maintenance

### Regular Tasks

- **Weekly:** Check Supabase dashboard for usage
- **Monthly:** Update npm packages
- **Quarterly:** Review and optimize database

### Dependency Updates

```bash
# Check outdated packages
npm outdated

# Update with caution
npm update

# Or update individually
npm install <package>@latest
```

### Database Maintenance

```sql
-- Check table size
SELECT pg_size_pretty(pg_total_relation_size('comments'));

-- Analyze query performance
EXPLAIN ANALYZE SELECT * FROM comments ORDER BY created_at DESC;

-- Vacuum (Supabase handles automatically)
```

## Learning Resources

### Recommended Reading Order

1. **React Basics** - react.dev/learn
2. **TypeScript Fundamentals** - typescriptlang.org/docs
3. **NestJS Introduction** - docs.nestjs.com/first-steps
4. **Supabase Quickstart** - supabase.com/docs/guides/database

### Code Examples

See inline code comments for detailed explanations of:
- React hooks usage
- NestJS decorators
- Supabase client methods
- TypeScript type definitions

---

**Project Status:** Production Ready ✅  
**Version:** 2.0.0  
**Last Updated:** February 2026  
**Maintainer:** [Your Name]
