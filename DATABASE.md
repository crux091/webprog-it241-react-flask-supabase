# Database Setup Guide

This document provides detailed instructions for setting up the Supabase database for the Guest Book system.

## Prerequisites

- A Supabase account (free tier is sufficient)
- Access to your Supabase project dashboard

## Step-by-Step Setup

### 1. Create a Supabase Project

1. Go to [supabase.com](https://supabase.com/)
2. Sign in or create an account
3. Click "New Project"
4. Fill in the project details:
   - **Name**: `guestbook` (or your preferred name)
   - **Database Password**: Choose a strong password (save it!)
   - **Region**: Select the region closest to your users
5. Click "Create new project"
6. Wait 2-3 minutes for the project to be provisioned

### 2. Run the Database Schema

1. In your Supabase project dashboard, navigate to **SQL Editor** (left sidebar)
2. Click **"New Query"**
3. Copy the entire contents of `database-setup.sql` from this repository
4. Paste into the SQL editor
5. Click **"Run"** or press `Ctrl/Cmd + Enter`
6. You should see a success message

### 3. Verify Table Creation

1. Navigate to **Table Editor** (left sidebar)
2. You should see a table called `comments`
3. Click on the table to view its structure:
   - `id` (UUID) - Primary key
   - `name` (TEXT) - User's name
   - `message` (TEXT) - User's message
   - `created_at` (TIMESTAMP) - Automatically set

### 4. View Sample Data

1. In the Table Editor, you should see 3 sample comments
2. These are for testing purposes - you can delete them if you want
3. Try sorting by `created_at` to see the newest first

### 5. Get API Credentials

1. Navigate to **Settings** (gear icon) → **API**
2. You'll find the following information:

   **Project URL:**
   ```
   https://your-project-id.supabase.co
   ```
   
   **API Keys:**
   - `anon` / `public` key - For client-side usage
   - `service_role` key - For server-side usage (keep secret!)

3. Copy these values - you'll need them for the `.env` file

### 6. Configure Row Level Security (RLS)

The SQL script automatically enables RLS with these policies:

- **Public Read**: Anyone can view comments
- **Public Insert**: Anyone can create comments

To view or modify policies:
1. Go to **Authentication** → **Policies**
2. Select the `comments` table
3. You'll see the two policies listed

**For Production:** Consider adding more restrictive policies like:
- Rate limiting for inserts
- Content moderation flags
- User authentication requirements

### 7. Optional: Set Up Database Indexes

The script already creates an index on `created_at` for faster sorting.

To view indexes:
```sql
SELECT * FROM pg_indexes WHERE tablename = 'comments';
```

## Database Schema Details

### Comments Table

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| `id` | UUID | PRIMARY KEY | Unique identifier for each comment |
| `name` | TEXT | NOT NULL, 1-100 chars | Name of the person leaving the comment |
| `message` | TEXT | NOT NULL, 1-500 chars | The comment message |
| `created_at` | TIMESTAMP WITH TIME ZONE | NOT NULL, DEFAULT NOW | When the comment was created |

### Constraints

- **Name**: Must be 1-100 characters long
- **Message**: Must be 1-500 characters long
- **ID**: Automatically generated UUID
- **created_at**: Automatically set to current UTC time

## Testing the Database

### Using Supabase Dashboard

1. Go to **Table Editor** → `comments`
2. Click **"Insert row"**
3. Fill in `name` and `message` (ID and created_at are automatic)
4. Click **"Save"**
5. The new row should appear in the table

### Using SQL Editor

```sql
-- Insert a test comment
INSERT INTO comments (name, message)
VALUES ('Test User', 'This is a test message');

-- View all comments
SELECT * FROM comments ORDER BY created_at DESC;

-- Count total comments
SELECT COUNT(*) FROM comments;

-- Delete test comments (if needed)
DELETE FROM comments WHERE name = 'Test User';
```

## Troubleshooting

### Issue: Table already exists

**Error:** `relation "comments" already exists`

**Solution:**
```sql
DROP TABLE IF EXISTS comments CASCADE;
-- Then run the CREATE TABLE statement again
```

### Issue: RLS prevents operations

**Error:** `new row violates row-level security policy`

**Solution:** Make sure the RLS policies are created:
```sql
-- Check if policies exist
SELECT * FROM pg_policies WHERE tablename = 'comments';

-- If missing, run the policy creation statements from database-setup.sql
```

### Issue: Can't connect from application

**Checklist:**
- [ ] Supabase project is active (check dashboard)
- [ ] API credentials in `.env` are correct
- [ ] No typos in SUPABASE_URL
- [ ] Using the correct API key (service_role for server)
- [ ] Table `comments` exists

## Data Management

### Backup Data

```sql
-- Export all comments to JSON
SELECT json_agg(row_to_json(comments)) FROM comments;
```

### Clear All Data

```sql
-- Delete all comments (use with caution!)
TRUNCATE TABLE comments;
```

### Reset to Sample Data

```sql
-- Delete all existing data
TRUNCATE TABLE comments;

-- Insert sample data again
INSERT INTO comments (name, message) VALUES
  ('Guest Book System', 'Welcome to the new Guest Book!'),
  ('Alice', 'This is a beautiful design!'),
  ('Bob', 'Great work on the minimalist approach!');
```

## Security Best Practices

1. **Never expose service_role key** in client-side code
2. **Use anon key** for client-side operations
3. **Enable RLS** on all tables (already done)
4. **Monitor usage** in Supabase dashboard
5. **Set up backups** for production data
6. **Consider rate limiting** for public inserts
7. **Add content moderation** if needed

## Monitoring

### View Recent Activity

```sql
-- Last 10 comments
SELECT * FROM comments 
ORDER BY created_at DESC 
LIMIT 10;

-- Comments from last 24 hours
SELECT * FROM comments 
WHERE created_at > NOW() - INTERVAL '24 hours'
ORDER BY created_at DESC;

-- Count comments per day
SELECT DATE(created_at) as date, COUNT(*) as count
FROM comments
GROUP BY DATE(created_at)
ORDER BY date DESC;
```

### Database Statistics

1. Go to **Database** → **Database** in Supabase dashboard
2. View:
   - Database size
   - Number of connections
   - Query performance
   - Storage usage

## Next Steps

After setting up the database:

1. Copy the API credentials to your `.env` file
2. Test the connection by running the backend server
3. Try creating a comment through the frontend
4. Monitor the Table Editor to see new entries appear

## Support

If you encounter issues:

1. Check Supabase status: https://status.supabase.com/
2. Review Supabase docs: https://supabase.com/docs
3. Check the project logs in Supabase dashboard
4. Verify your SQL syntax if making custom queries

---

**Database setup is complete!** Your Guest Book is ready to store messages. 🎉
