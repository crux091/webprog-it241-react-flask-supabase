# Guest Book Server (Backend)

NestJS RESTful API for the Guest Book system.

## Tech Stack

- **NestJS** 10.3 - Backend framework
- **TypeScript** 5.3 - Language
- **Supabase** - PostgreSQL database
- **class-validator** - DTO validation
- **dotenv** - Environment configuration

## Project Structure

```
src/
├── comments/                    # Comments feature module
│   ├── dto/                     # Data Transfer Objects
│   │   └── create-comment.dto.ts
│   ├── entities/                # Database entities
│   │   └── comment.entity.ts
│   ├── supabase/                # Supabase service
│   │   └── supabase.service.ts
│   ├── comments.controller.ts   # HTTP request handlers
│   ├── comments.service.ts      # Business logic
│   └── comments.module.ts       # Module definition
├── config/                      # Configuration module
│   ├── config.service.ts        # Environment variables
│   └── config.module.ts
├── app.module.ts                # Root module
├── app.controller.ts            # Health check endpoint
├── app.service.ts               # App-level services
└── main.ts                      # Application entry point
```

## API Endpoints

### Health Check
```
GET /
Response: { status: "ok", message: "...", timestamp: "...", version: "..." }
```

### Get All Comments
```
GET /comments
Response: Comment[]  // Sorted by newest first
```

### Create Comment
```
POST /comments
Body: { name: string, message: string }
Response: Comment
```

## Development

```bash
# Install dependencies
npm install

# Run in watch mode
npm run start:dev

# Build for production
npm run build

# Run production build
npm run start:prod

# Lint code
npm run lint
```

## Environment Variables

Create a `.env` file in the **root project directory**:

```env
# Supabase Configuration
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_KEY=your-service-role-key

# Server Configuration
PORT=4000
NODE_ENV=development

# Client URL (for CORS)
CLIENT_URL=http://localhost:3000
```

## Architecture

### Module Structure

- **AppModule** - Root module, imports all feature modules
- **CommentsModule** - Handles all comment-related functionality
- **ConfigModule** - Global configuration management

### Dependency Injection

```typescript
CommentsController → CommentsService → SupabaseService
                                    ↓
                                 Supabase Client
```

### Validation Pipeline

1. Request arrives at controller
2. Global validation pipe checks DTO
3. class-validator decorators enforce rules:
   - `@IsString()`
   - `@IsNotEmpty()`
   - `@MaxLength()`
4. Valid requests proceed to service
5. Invalid requests return 400 Bad Request

## Database Connection

The `SupabaseService` creates a singleton Supabase client:

```typescript
const client = createClient(url, serviceKey)
```

Used by `CommentsService` for all database operations.

## Error Handling

- **Validation errors**: 400 Bad Request
- **Database errors**: 500 Internal Server Error
- **All errors**: Logged to console with details

## CORS Configuration

Configured in `main.ts`:

```typescript
app.enableCors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
  credentials: true,
})
```

## Security

- **Input validation** with class-validator
- **Environment variables** for secrets
- **CORS** restricted to client URL
- **DTO whitelisting** strips unknown properties
- **SQL injection** prevented by Supabase client

## Testing

```bash
# Unit tests
npm run test

# e2e tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## Building for Production

```bash
npm run build
```

Output is in `dist/` directory.

### Deployment

**Railway:**
1. Connect repository
2. Set root directory to `server`
3. Add all environment variables
4. Build command: `npm run build`
5. Start command: `npm run start:prod`

**Render:**
- Build command: `npm install && npm run build`
- Start command: `npm run start:prod`
- Add environment variables in dashboard

**Heroku:**
```bash
# Procfile
web: npm run start:prod
```

## Performance Considerations

- Database connection pooling via Supabase
- Efficient queries with proper indexing
- Async/await for non-blocking operations
- Production mode disables debug logging

## Monitoring

- Check logs with `console.log` statements
- Monitor database in Supabase dashboard
- Set up error tracking (Sentry, etc.) for production

## License

MIT
