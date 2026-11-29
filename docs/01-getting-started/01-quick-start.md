---
sidebar_position: 1
title: Quick Start Guide
description: Learn how to author docs, embed Mermaid diagrams, and manage your portal.
---

# Quick Start Guide

Use the CMS Admin panel at `/admin/` to edit this page or create new guides.

## Example Diagram (Mermaid)

```mermaid
flowchart LR
  Author[Author in Tiptap CMS] --> SQLite[(SQLite + FTS5)]
  SQLite --> Sync[Sync Markdown to docs/]
  Sync --> Build[Docusaurus Fast Build]
  Build --> Readers[Public Documentation Site]
```

## Example Comparison Table

| Feature | Included | Where to Configure |
| :--- | :--- | :--- |
| Visual Editor + Slash Commands | Yes | Content → Edit Post |
| Two-Factor Auth (TOTP QR) | Yes | Settings → Account Security |
| S3 / MinIO / Garage / R2 Storage | Yes | `.env` or Dockge Environment |
| Apprise Alerts (Discord/Telegram/ntfy) | Yes | Settings → Apprise Notifications |
| Automated Daily Backups + Restore | Yes | Settings → SQLite + Docs Backups |
