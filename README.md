# Docusaurus CMS (Whitelabel Self-Hosted Edition)

A turnkey, self-hosted **Docusaurus v3 + SQLite (FTS5) + Tiptap WYSIWYG CMS** packaged for **Dockge / Docker Compose** with automated **GitHub Container Registry (GHCR)** builds (`linux/amd64` + `linux/arm64`).

## Included Features
- **Tiptap Visual Editor:** `/` slash commands, visual Tables, Docusaurus Callouts (`:::tip`, `:::warning`, `:::danger`), Mermaid diagrams, drag-and-drop auto-WebP image uploads, `localStorage` auto-save drafts, shareable draft preview links, templates, and one-click post cloning.
- **Security & Governance:** Argon2id password hashing, optional **2FA (Authenticator App QR)**, active sessions manager, Admin/Moderator/Contributor RBAC, approval workflow with preview, full audit log, and scoped read-only API keys (`X-API-Key`).
- **Storage Connectors:** Local self-hosted storage (auto-WebP + EXIF stripping + 400px mobile thumbnails), **Self-Hosted S3-compatible storage** (MinIO, Garage, SeaweedFS, RustFS, Backblaze B2, Wasabi, AWS S3), and **Cloudflare R2**.
- **Reader Experience:** Instant `Ctrl+K` FTS5 search, threaded anonymous comments with GitHub Identicons, Likes, Popular/Newest/Oldest sorting, Pinned/Staff badges, Report/Mute/Spam filter, Helpful feedback widget, Related Guides, Image Lightbox, Reading Time, `/rss.xml`, and `/api/public/feed.json`.
- **Operations:** 301 Redirect Manager, Broken Link & Image Scanner, Live Docusaurus Build Log Viewer with fast `--no-minify` rebuilds, Apprise notifications (100+ services), and Automated Daily Backups + One-Click Restore.

---

## Quick Deploy with Dockge (Pulling from GHCR)

1. In **Dockge**, click **+ Compose** and name your stack `docusaurus-cms`.
2. Paste `docker-compose.yml` from this repository:

```yaml
services:
  docusaurus-cms:
    image: ghcr.io/hinzwifi/docusaurus-cms:latest
    container_name: docusaurus-cms
    restart: unless-stopped
    ports:
      - "4000:4000"
    environment:
      NODE_ENV: production
      SITE_URL: https://docs.yourdomain.com
      ALLOWED_ORIGINS: https://docs.yourdomain.com,http://localhost:4000
      STORAGE_PROVIDER: local
      APPRISE_API_URL: http://apprise:8000/notify
      APPRISE_URLS: ""
    volumes:
      - ./data:/app/data
      - ./uploads:/app/uploads
      - ./docs:/app/docs
    depends_on:
      - apprise

  apprise:
    image: caronc/apprise:latest
    container_name: docusaurus-apprise
    restart: unless-stopped
    environment:
      APPRISE_STATEFUL_MODE: simple
```

3. Click **Deploy**.
4. Open `http://<your-server-ip>:4000/admin/` — the first account you register automatically becomes **Admin**.
5. Customize your site title, logo, primary color, announcement banner, and homepage buttons in **Settings → Site Branding**.

> **Note:** On first boot, empty `./docs` and `./data/site-branding.json` are automatically seeded from the image defaults, so you never have to pre-create files on your server.

---

## Using Self-Hosted S3 Storage (MinIO, Garage, SeaweedFS, RustFS, B2)

Set these environment variables in Dockge or `.env`:

```env
STORAGE_PROVIDER=s3
S3_ENDPOINT=https://s3.yourdomain.com
S3_FORCE_PATH_STYLE=true
S3_BUCKET=docs-media
S3_REGION=us-east-1
S3_ACCESS_KEY_ID=your-access-key
S3_SECRET_ACCESS_KEY=your-secret-key
S3_PUBLIC_URL=https://s3.yourdomain.com/docs-media
```

---

## Automated GHCR Builds (GitHub Actions)

Every push to `main` (or tag `v*.*.*`) runs `.github/workflows/docker-publish.yml` and publishes multi-arch images to:
- `ghcr.io/<your-github-username>/docusaurus-cms:latest`

In Dockge, just click **Update** to pull the newest image!
