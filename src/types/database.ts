/**
 * Generated-style database types for TodayBharat Supabase schema.
 * Keep in sync with supabase/migrations and production project zbnnaolsttlieegmvxyt.
 */

export type UserRole = "super_admin" | "editor" | "reporter";
export type ArticleStatus = "draft" | "review" | "published" | "archived";
export type VideoSource = "youtube" | "instagram";
export type ContactStatus = "new" | "read" | "archived";

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string | null;
          role: UserRole;
          avatar_url: string | null;
          email: string | null;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          full_name?: string | null;
          role?: UserRole;
          avatar_url?: string | null;
          email?: string | null;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          full_name?: string | null;
          role?: UserRole;
          avatar_url?: string | null;
          email?: string | null;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      categories: {
        Row: {
          id: string;
          name: string;
          slug: string;
          description: string | null;
          sort_order: number;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          description?: string | null;
          sort_order?: number;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          slug?: string;
          description?: string | null;
          sort_order?: number;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      articles: {
        Row: {
          id: string;
          title: string;
          slug: string;
          excerpt: string | null;
          body: string | null;
          status: ArticleStatus;
          category_id: string | null;
          author_id: string | null;
          featured_image_url: string | null;
          featured_image_alt: string | null;
          seo_title: string | null;
          seo_description: string | null;
          is_featured: boolean;
          is_trending: boolean;
          reading_time_minutes: number | null;
          published_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          slug: string;
          excerpt?: string | null;
          body?: string | null;
          status?: ArticleStatus;
          category_id?: string | null;
          author_id?: string | null;
          featured_image_url?: string | null;
          featured_image_alt?: string | null;
          seo_title?: string | null;
          seo_description?: string | null;
          is_featured?: boolean;
          is_trending?: boolean;
          reading_time_minutes?: number | null;
          published_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          slug?: string;
          excerpt?: string | null;
          body?: string | null;
          status?: ArticleStatus;
          category_id?: string | null;
          author_id?: string | null;
          featured_image_url?: string | null;
          featured_image_alt?: string | null;
          seo_title?: string | null;
          seo_description?: string | null;
          is_featured?: boolean;
          is_trending?: boolean;
          reading_time_minutes?: number | null;
          published_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      tags: {
        Row: {
          id: string;
          name: string;
          slug: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          slug?: string;
          created_at?: string;
        };
        Relationships: [];
      };
      article_tags: {
        Row: { article_id: string; tag_id: string };
        Insert: { article_id: string; tag_id: string };
        Update: { article_id?: string; tag_id?: string };
        Relationships: [];
      };
      media: {
        Row: {
          id: string;
          storage_path: string;
          url: string;
          alt_text: string | null;
          mime_type: string | null;
          width: number | null;
          height: number | null;
          file_size: number | null;
          uploaded_by: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          storage_path: string;
          url: string;
          alt_text?: string | null;
          mime_type?: string | null;
          width?: number | null;
          height?: number | null;
          file_size?: number | null;
          uploaded_by?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          storage_path?: string;
          url?: string;
          alt_text?: string | null;
          mime_type?: string | null;
          width?: number | null;
          height?: number | null;
          file_size?: number | null;
          uploaded_by?: string | null;
          created_at?: string;
        };
        Relationships: [];
      };
      videos: {
        Row: {
          id: string;
          title: string;
          source: VideoSource;
          external_id: string | null;
          embed_url: string | null;
          thumbnail_url: string | null;
          duration_seconds: number | null;
          is_published: boolean;
          published_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          source?: VideoSource;
          external_id?: string | null;
          embed_url?: string | null;
          thumbnail_url?: string | null;
          duration_seconds?: number | null;
          is_published?: boolean;
          published_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["videos"]["Insert"]>;
        Relationships: [];
      };
      photo_galleries: {
        Row: {
          id: string;
          title: string;
          slug: string;
          description: string | null;
          cover_image_url: string | null;
          is_published: boolean;
          published_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          slug: string;
          description?: string | null;
          cover_image_url?: string | null;
          is_published?: boolean;
          published_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["photo_galleries"]["Insert"]>;
        Relationships: [];
      };
      gallery_images: {
        Row: {
          id: string;
          gallery_id: string;
          media_id: string | null;
          image_url: string;
          caption: string | null;
          alt_text: string | null;
          sort_order: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          gallery_id: string;
          media_id?: string | null;
          image_url: string;
          caption?: string | null;
          alt_text?: string | null;
          sort_order?: number;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["gallery_images"]["Insert"]>;
        Relationships: [];
      };
      breaking_news: {
        Row: {
          id: string;
          text: string;
          href: string | null;
          is_active: boolean;
          sort_order: number;
          starts_at: string | null;
          ends_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          text: string;
          href?: string | null;
          is_active?: boolean;
          sort_order?: number;
          starts_at?: string | null;
          ends_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["breaking_news"]["Insert"]>;
        Relationships: [];
      };
      homepage_sections: {
        Row: {
          id: string;
          key: string;
          title: string;
          is_enabled: boolean;
          sort_order: number;
          config: Record<string, unknown>;
          updated_at: string;
        };
        Insert: {
          id?: string;
          key: string;
          title: string;
          is_enabled?: boolean;
          sort_order?: number;
          config?: Record<string, unknown>;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["homepage_sections"]["Insert"]>;
        Relationships: [];
      };
      contact_messages: {
        Row: {
          id: string;
          name: string;
          email: string;
          subject: string | null;
          message: string;
          status: ContactStatus;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          email: string;
          subject?: string | null;
          message: string;
          status?: ContactStatus;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["contact_messages"]["Insert"]>;
        Relationships: [];
      };
      article_views: {
        Row: {
          id: string;
          article_id: string;
          viewed_at: string;
          viewer_hash: string | null;
        };
        Insert: {
          id?: string;
          article_id: string;
          viewed_at?: string;
          viewer_hash?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["article_views"]["Insert"]>;
        Relationships: [];
      };
      site_settings: {
        Row: {
          key: string;
          value: Record<string, unknown>;
          updated_at: string;
        };
        Insert: {
          key: string;
          value?: Record<string, unknown>;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["site_settings"]["Insert"]>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: {
      current_user_role: { Args: Record<string, never>; Returns: UserRole };
      is_staff: { Args: Record<string, never>; Returns: boolean };
      is_editor_or_above: { Args: Record<string, never>; Returns: boolean };
      is_super_admin: { Args: Record<string, never>; Returns: boolean };
    };
    Enums: {
      user_role: UserRole;
      article_status: ArticleStatus;
      video_source: VideoSource;
      contact_status: ContactStatus;
    };
    CompositeTypes: Record<string, never>;
  };
}

export type Profile = Database["public"]["Tables"]["profiles"]["Row"];
export type Category = Database["public"]["Tables"]["categories"]["Row"];
export type Article = Database["public"]["Tables"]["articles"]["Row"];
export type Tag = Database["public"]["Tables"]["tags"]["Row"];
export type Media = Database["public"]["Tables"]["media"]["Row"];
export type Video = Database["public"]["Tables"]["videos"]["Row"];
export type PhotoGallery = Database["public"]["Tables"]["photo_galleries"]["Row"];
export type BreakingNews = Database["public"]["Tables"]["breaking_news"]["Row"];
export type HomepageSection = Database["public"]["Tables"]["homepage_sections"]["Row"];
export type ContactMessage = Database["public"]["Tables"]["contact_messages"]["Row"];
export type SiteSetting = Database["public"]["Tables"]["site_settings"]["Row"];

export type ArticleWithRelations = Article & {
  categories?: Pick<Category, "id" | "name" | "slug"> | null;
  profiles?: Pick<Profile, "id" | "full_name" | "avatar_url"> | null;
};
