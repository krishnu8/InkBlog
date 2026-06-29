import { Database } from '../types/database.types';
import { BlogWithCategory } from './blogs';
import { mockBlogs, mockCategories } from './mockData';

type Category = Database['public']['Tables']['categories']['Row'];

export async function getAllCategories(): Promise<Category[]> {
  return [...mockCategories].sort((a, b) => a.name.localeCompare(b.name));
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  const category = mockCategories.find(c => c.slug === slug);
  return category || null;
}

export async function getBlogsByCategory(categoryId: string, limit = 20): Promise<BlogWithCategory[]> {
  const published = mockBlogs
    .filter(b => b.category_id === categoryId && b.status === 'published')
    .sort((a, b) => new Date(b.published_at || 0).getTime() - new Date(a.published_at || 0).getTime())
    .slice(0, limit);

  return published.map(blog => {
    const category = mockCategories.find(c => c.id === blog.category_id) || null;
    return {
      ...blog,
      categories: category
    };
  });
}
