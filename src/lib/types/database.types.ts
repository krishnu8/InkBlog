export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      blogs: {
        Row: {
          id: string
          title: string
          slug: string
          subtitle: string | null
          excerpt: string | null
          content: string | null
          hero_image: string | null
          thumbnail: string | null
          category_id: string | null
          status: 'draft' | 'published' | 'archived'
          read_time: number | null
          author_name: string | null
          author_image: string | null
          ai_summary: string | null
          faq: Json | null
          youtube_source: string | null
          seo_score: number | null
          readability_score: string | null
          view_count: number | null
          published_at: string | null
          created_at: string | null
          updated_at: string | null
        }
        Insert: {
          id?: string
          title: string
          slug: string
          subtitle?: string | null
          excerpt?: string | null
          content?: string | null
          hero_image?: string | null
          thumbnail?: string | null
          category_id?: string | null
          status?: 'draft' | 'published' | 'archived'
          read_time?: number | null
          author_name?: string | null
          author_image?: string | null
          ai_summary?: string | null
          faq?: Json | null
          youtube_source?: string | null
          seo_score?: number | null
          readability_score?: string | null
          view_count?: number | null
          published_at?: string | null
          created_at?: string | null
          updated_at?: string | null
        }
        Update: {
          id?: string
          title?: string
          slug?: string
          subtitle?: string | null
          excerpt?: string | null
          content?: string | null
          hero_image?: string | null
          thumbnail?: string | null
          category_id?: string | null
          status?: 'draft' | 'published' | 'archived'
          read_time?: number | null
          author_name?: string | null
          author_image?: string | null
          ai_summary?: string | null
          faq?: Json | null
          youtube_source?: string | null
          seo_score?: number | null
          readability_score?: string | null
          view_count?: number | null
          published_at?: string | null
          created_at?: string | null
          updated_at?: string | null
        }
      }
      categories: {
        Row: {
          id: string
          name: string
          slug: string
          description: string | null
          color: string | null
          icon: string | null
          blog_count: number | null
          created_at: string | null
        }
        Insert: {
          id?: string
          name: string
          slug: string
          description?: string | null
          color?: string | null
          icon?: string | null
          blog_count?: number | null
          created_at?: string | null
        }
        Update: {
          id?: string
          name?: string
          slug?: string
          description?: string | null
          color?: string | null
          icon?: string | null
          blog_count?: number | null
          created_at?: string | null
        }
      }
      tags: {
        Row: {
          id: string
          name: string
          slug: string
          created_at: string | null
        }
        Insert: {
          id?: string
          name: string
          slug: string
          created_at?: string | null
        }
        Update: {
          id?: string
          name?: string
          slug?: string
          created_at?: string | null
        }
      }
    }
  }
}
