-- Run this in your Supabase SQL Editor to create the comments table

CREATE TABLE public.comments (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  blog_id text NOT NULL, -- Will store the blog slug or UUID
  author_name text NOT NULL,
  content text NOT NULL,
  is_approved boolean DEFAULT true -- Set to true by default for now, could be used for moderation
);

-- Enable RLS
ALTER TABLE public.comments ENABLE ROW LEVEL SECURITY;

-- Allow public read access to approved comments
CREATE POLICY "Public can view approved comments"
  ON public.comments
  FOR SELECT
  USING (is_approved = true);

-- Allow public to insert comments (anonymous posting)
CREATE POLICY "Public can insert comments"
  ON public.comments
  FOR INSERT
  WITH CHECK (true);

-- Allow admin (authenticated users) full access
CREATE POLICY "Admin can manage all comments"
  ON public.comments
  FOR ALL
  USING (auth.role() = 'authenticated');
