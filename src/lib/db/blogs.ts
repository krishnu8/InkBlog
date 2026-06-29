import { Database } from '../types/database.types';
import { mockBlogs, mockCategories } from './mockData';

type Blog = Database['public']['Tables']['blogs']['Row'];
type Category = Database['public']['Tables']['categories']['Row'];

export type BlogWithCategory = Blog & {
  categories: Category | null;
};

function getCategoryForBlog(categoryId: string | null): Category | null {
  if (!categoryId) return null;
  return mockCategories.find(c => c.id === categoryId) || null;
}

export async function getPublishedBlogs(limit = 10): Promise<BlogWithCategory[]> {
  const published = mockBlogs
    .filter(b => b.status === 'published')
    .sort((a, b) => new Date(b.published_at || 0).getTime() - new Date(a.published_at || 0).getTime())
    .slice(0, limit);
    
  return published.map(blog => ({
    ...blog,
    categories: getCategoryForBlog(blog.category_id)
  }));
}

export async function getBlogBySlug(slug: string): Promise<BlogWithCategory | null> {
  const blog = mockBlogs.find(b => b.slug === slug);
  if (!blog) return null;
  
  return {
    ...blog,
    categories: getCategoryForBlog(blog.category_id)
  };
}

export async function getFeaturedBlog(): Promise<BlogWithCategory | null> {
  const published = mockBlogs
    .filter(b => b.status === 'published')
    .sort((a, b) => new Date(b.published_at || 0).getTime() - new Date(a.published_at || 0).getTime());
    
  if (published.length === 0) return null;
  
  const blog = published[0];
  return {
    ...blog,
    categories: getCategoryForBlog(blog.category_id)
  };
}
