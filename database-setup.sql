-- ========================================
-- GUEST BOOK DATABASE SETUP
-- ========================================
-- Run this SQL in your Supabase SQL Editor
-- https://app.supabase.com/project/YOUR_PROJECT/sql

-- Drop existing table if it exists (use with caution!)
DROP TABLE IF EXISTS comments CASCADE;

-- Create the comments table
CREATE TABLE comments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL CHECK (char_length(name) > 0 AND char_length(name) <= 100),
  message TEXT NOT NULL CHECK (char_length(message) > 0 AND char_length(message) <= 500),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create an index for faster sorting by created_at (newest first)
CREATE INDEX comments_created_at_idx ON comments(created_at DESC);

-- Add some sample data (optional - for testing)
INSERT INTO comments (name, message) VALUES
  ('Guest Book System', 'Welcome to the new Guest Book! Feel free to leave your message.'),
  ('Alice', 'This is a beautiful and clean design!'),
  ('Bob', 'Great work on the minimalist approach. Love the blue theme!');

-- Verify the table was created successfully
SELECT * FROM comments ORDER BY created_at DESC;

-- ========================================
-- IMPORTANT: ENABLE ROW LEVEL SECURITY (RLS)
-- ========================================
-- For production, enable RLS for better security

-- Enable Row Level Security
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;

-- Create policy to allow public read access
CREATE POLICY "Allow public read access"
  ON comments
  FOR SELECT
  USING (true);

-- Create policy to allow public insert access
CREATE POLICY "Allow public insert access"
  ON comments
  FOR INSERT
  WITH CHECK (true);

-- Note: Adjust these policies based on your security requirements
-- For a guest book, public read/write is typically acceptable
-- For more sensitive applications, restrict access as needed
