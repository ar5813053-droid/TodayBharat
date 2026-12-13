# Database architecture (future — Supabase)

Phase 1 does not create production migrations. The following tables are planned.

## Tables

### profiles
Extends Supabase auth users. Fields: id (uuid, FK auth.users), full_name, role (super_admin | editor | reporter), avatar_url, created_at, updated_at.

### categories
id, name, slug (unique), description, sort_order, is_active.

### articles
id, title, slug (unique), excerpt, body (markdown/html), status (draft | review | published | archived), category_id, author_id, featured_image_url, published_at, created_at, updated_at, seo_title, seo_description.

### tags / article_tags
Many-to-many between articles and tags.

### media
id, storage_path, url, alt_text, mime_type, width, height, uploaded_by, created_at.

### videos
id, title, source (youtube | instagram), external_id, embed_url, thumbnail_url, duration_seconds, published_at, created_at.

### photo_galleries / gallery_images
Galleries with ordered image list.

### breaking_news
id, text, href, is_active, sort_order, starts_at, ends_at.

### homepage_sections
Configurable homepage module ordering and content references.

### contact_messages
id, name, email, subject, message, status, created_at.

### article_views
Analytics-friendly view counts (or use an external analytics product).

### site_settings
Key-value store for site-wide configuration.

## Relationships

- articles.category_id → categories.id
- articles.author_id → profiles.id
- article_tags → articles + tags
- gallery_images.gallery_id → photo_galleries.id

## Access policies (RLS outline)

- Public read for published articles, categories, published videos/galleries, active breaking news.
- Authenticated reporters: insert own drafts, update own drafts.
- Editors: update articles in review/published, manage categories and homepage.
- Super admin: full access including users and settings.
- contact_messages: insert public; read/update admin only.

Exact policies will be written with migrations in the phase that introduces Supabase.
