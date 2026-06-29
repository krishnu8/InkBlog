import { Database } from '../types/database.types';

export const mockCategories: Database['public']['Tables']['categories']['Row'][] = [
  {
    id: 'cat-1',
    name: 'Technology',
    slug: 'technology',
    description: 'All about tech',
    color: '#3b82f6',
    icon: 'cpu',
    blog_count: 1,
    created_at: new Date().toISOString()
  },
  {
    id: 'cat-2',
    name: 'Design',
    slug: 'design',
    description: 'Design principles and thoughts',
    color: '#ec4899',
    icon: 'pen-tool',
    blog_count: 1,
    created_at: new Date().toISOString()
  }
];

export const mockBlogs: Database['public']['Tables']['blogs']['Row'][] = [
  {
    id: 'blog-1',
    title: 'The Future of AI in Development',
    slug: 'future-of-ai-development',
    subtitle: 'How AI is changing the landscape of software engineering',
    excerpt: 'Explore the revolutionary changes AI brings to software development...',
    content: 'Long form content goes here...',
    hero_image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=600&q=80',
    category_id: 'cat-1',
    status: 'published',
    read_time: 5,
    author_name: 'John Doe',
    author_image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
    ai_summary: 'AI is fundamentally changing how we write code.',
    faq: null,
    youtube_source: null,
    seo_score: 95,
    readability_score: 'A',
    view_count: 120,
    published_at: new Date(Date.now() - 86400000).toISOString(),
    created_at: new Date(Date.now() - 86400000).toISOString(),
    updated_at: new Date(Date.now() - 86400000).toISOString()
  },
  {
    id: 'blog-2',
    title: 'Minimalist Web Design',
    slug: 'minimalist-web-design',
    subtitle: 'Less is more when it comes to the web',
    excerpt: 'Why minimalist web design is making a huge comeback...',
    content: 'Long form content goes here...',
    hero_image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=600&q=80',
    category_id: 'cat-2',
    status: 'published',
    read_time: 4,
    author_name: 'Jane Smith',
    author_image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jane',
    ai_summary: 'Minimalism improves user focus and site performance.',
    faq: null,
    youtube_source: null,
    seo_score: 88,
    readability_score: 'B+',
    view_count: 45,
    published_at: new Date(Date.now() - 172800000).toISOString(),
    created_at: new Date(Date.now() - 172800000).toISOString(),
    updated_at: new Date(Date.now() - 172800000).toISOString()
  }
];
