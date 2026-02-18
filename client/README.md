# Guest Book Client (Frontend)

Modern React frontend for the Guest Book system, built with Vite and TypeScript.

## Tech Stack

- **React** 18.2 - UI library
- **Vite** 5.1 - Build tool & dev server
- **TypeScript** 5.3 - Type safety
- **Tailwind CSS** 3.4 - Styling
- **Axios** - HTTP client

## Project Structure

```
src/
├── components/          # Reusable React components
│   ├── CommentCard.tsx  # Individual comment display
│   ├── CommentForm.tsx  # Form to create comments
│   └── CommentList.tsx  # List of all comments
├── services/            # API service layer
│   └── api.service.ts   # Axios HTTP client
├── types/               # TypeScript type definitions
│   └── comment.ts       # Comment interfaces
├── App.tsx              # Main application component
├── App.css              # Application styles
├── main.tsx             # Entry point
└── index.css            # Global styles
```

## Development

```bash
# Install dependencies
npm install

# Run development server (http://localhost:3000)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## Environment Variables

Create a `.env` file in the root project directory (not in client/):

```env
VITE_API_URL=http://localhost:4000
```

**Note:** Vite only exposes variables prefixed with `VITE_`

## Components

### CommentForm
- Controlled form inputs
- Client-side validation
- Character counters
- Loading and error states
- Clears form on successful submit

### CommentList
- Renders array of comments
- Empty state handling
- Passes comments to CommentCard

### CommentCard
- Displays single comment
- Avatar with initials
- Relative time formatting
- Hover effects

## API Service

The `api.service.ts` provides centralized API communication:

```typescript
ApiService.getComments()     // GET /comments
ApiService.createComment()   // POST /comments
```

## Styling Approach

- **Tailwind CSS** for utility classes
- **CSS Modules** for component-specific styles
- **Global styles** in `index.css`
- **Theme colors** defined in `tailwind.config.js`

### Theme Colors

```javascript
primary: {
  blue: '#2563EB',
  dark: '#0B0F19',
}
```

## Building for Production

```bash
npm run build
```

Output is in `dist/` directory.

### Deployment

**Vercel (Recommended):**
1. Connect repository
2. Set root directory to `client`
3. Add environment variable: `VITE_API_URL`
4. Deploy

**Netlify:**
- Build command: `npm run build`
- Publish directory: `dist`
- Environment: `VITE_API_URL`

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Code splitting with Vite
- Tree shaking in production
- Minified CSS and JS
- Fast HMR during development

## License

MIT
