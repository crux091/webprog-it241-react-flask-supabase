# Changelog

All notable changes to the Guest Book System will be documented in this file.

## [2.0.0] - 2026-02-18

### 🎉 Major Refactor - Complete System Redesign

#### Added
- **React + Vite Frontend** - Migrated from Next.js to React with Vite for faster builds
- **Monorepo Structure** - Unified client/server architecture with npm workspaces
- **Auto-Run System** - Single `npm run dev` command runs both frontend and backend
- **Minimalist Blue & Black Theme** - Complete UI redesign with professional styling
- **Tailwind CSS Integration** - Modern utility-first CSS framework
- **Comprehensive Documentation** - Beginner-friendly README with step-by-step guides
- **Environment Configuration** - Centralized .env file for all configuration
- **Database Setup Guide** - Detailed DATABASE.md with SQL scripts and instructions
- **Technical Documentation** - DOCUMENTATION.md with architecture details
- **TypeScript Throughout** - Full type safety in both client and server
- **Component System** - Clean, reusable React components (CommentForm, CommentList, CommentCard)
- **API Service Layer** - Axios-based service for clean API communication
- **Config Module** - Centralized configuration management in NestJS
- **Validation** - Comprehensive input validation on both client and server
- **Error Handling** - Graceful error states and user feedback
- **Loading States** - Visual feedback during async operations
- **Responsive Design** - Mobile-first approach with breakpoints
- **Character Counters** - Real-time feedback on input length
- **Time Formatting** - Relative time display ("2 hours ago")

#### Changed
- **Frontend Framework** - Next.js → React + Vite
- **Project Structure** - `/frontend` and `/backend` → `/client` and `/server`
- **Build Tool** - Webpack/Next.js → Vite (significantly faster)
- **CSS Approach** - CSS Modules → Tailwind CSS + CSS Modules hybrid
- **Environment Files** - Multiple .env files → Single centralized .env
- **Port Configuration** - Backend now on 4000, frontend on 3000
- **API URL Configuration** - Uses VITE_ prefix for environment variables
- **Component Organization** - Flatter, more intuitive structure
- **Styling Approach** - Minimalist flat design with subtle effects
- **Color Scheme** - Enhanced blue (#2563EB) on dark navy (#0B0F19)

#### Improved
- **Development Experience** - Auto-run both servers with one command
- **Documentation Quality** - Layman-friendly explanations with analogies
- **Code Comments** - Extensive inline documentation
- **Error Messages** - More informative and user-friendly
- **Performance** - Vite's HMR is significantly faster than webpack
- **Type Safety** - Better TypeScript usage throughout
- **Code Organization** - Cleaner separation of concerns
- **Accessibility** - Better contrast ratios and semantic HTML

#### Removed
- **Next.js Dependency** - No longer needed
- **Next-specific Files** - next.config.js, next-env.d.ts
- **App Router Complexity** - Simplified to standard React
- **Server Components** - Simplified to client-side rendering
- **.env.local Files** - Consolidated to single .env

#### Technical Details

**Frontend Stack:**
- React 18.2
- Vite 5.1
- TypeScript 5.3
- Tailwind CSS 3.4
- Axios 1.6

**Backend Stack:**
- NestJS 10.3
- TypeScript 5.3
- class-validator 0.14
- Supabase JS 2.39

**Developer Tools:**
- Concurrently for running multiple processes
- ESLint for code linting
- Prettier for code formatting

#### Breaking Changes
⚠️ **This is a major version with breaking changes from v1.x:**

- Frontend moved from Next.js to React + Vite
- Folder structure changed (`frontend` → `client`, `backend` → `server`)
- Environment variable names changed (VITE_ prefix required for client vars)
- Build commands and scripts updated
- New installation process required

#### Migration from v1.x

If you're coming from the Next.js version:

1. **Backup your `.env` file**
2. **Pull the latest code**
3. **Run `npm run install:all`** to install new dependencies
4. **Update environment variables:**
   - Add `VITE_` prefix to client-side variables
   - Update `VITE_API_URL` (was `NEXT_PUBLIC_API_URL`)
5. **Database remains unchanged** - no migration needed
6. **Run `npm run dev`** to start the new system

---

## [1.0.0] - 2026-02-01

### Initial Release

#### Added
- Next.js 14 frontend with App Router
- NestJS 10 backend API
- Supabase PostgreSQL database integration
- Comment creation and display functionality
- Basic input validation
- CSS Modules for styling
- TypeScript support
- REST API endpoints (GET/POST /comments)
- Database schema with created_at timestamp
- Basic error handling
- Environment configuration
- README documentation

#### Features
- Create comments with name and message
- View all comments sorted by newest first
- Responsive design
- Client and server validation
- Supabase integration

---

## Version History Summary

- **v2.0.0** (2026-02-18) - Complete refactor to React + Vite monorepo
- **v1.0.0** (2026-02-01) - Initial Next.js + NestJS implementation

---

## Upgrade Guide

### From v1.0.0 to v2.0.0

**Before you start:**
1. Ensure you have Node.js 18+ installed
2. Backup your current `.env` file and database

**Step-by-step migration:**

```bash
# 1. Save your environment variables
cp .env .env.backup

# 2. Pull the latest changes
git pull origin main

# 3. Clean old dependencies
npm run clean

# 4. Install new dependencies
npm run install:all

# 5. Update .env file with new variable names
# - NEXT_PUBLIC_API_URL → VITE_API_URL
# - Add CLIENT_URL and PORT variables

# 6. Start the new system
npm run dev
```

**What stays the same:**
- Database schema (no migration needed)
- API endpoints
- Supabase configuration
- Core functionality

**What changed:**
- Frontend framework and folder structure
- Build system and development server
- Environment variable naming
- Component organization

**Need help?** See README.md section on Troubleshooting

---

## Contributing

When contributing, please:
1. Follow the existing code style
2. Update this CHANGELOG with your changes
3. Use semantic versioning for version numbers
4. Document breaking changes clearly

## Format

This changelog follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/) format.

Version numbering follows [Semantic Versioning](https://semver.org/):
- MAJOR version for incompatible API changes
- MINOR version for backwards-compatible functionality
- PATCH version for backwards-compatible bug fixes
