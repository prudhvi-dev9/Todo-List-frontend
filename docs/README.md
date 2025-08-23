# README for `/docs` Folder

## Purpose
This folder contains **user-facing documentation content** that will be rendered as part of your Next.js application (help pages, user guides, API docs, tutorials).

## What Goes Here
- Markdown files for documentation pages
- User guides and tutorials
- API reference documentation
- FAQ and troubleshooting content
- Images and assets for documentation

## Why It's Here
- **Root Level Placement**: Follows Next.js conventions, easier imports
- **Content Separation**: Keeps documentation content separate from app code
- **Template Ready**: Pre-structured for apps that need built-in help systems

## Typical Structure
```
docs/
├── getting-started.md
├── user-guides/
├── api-reference/  
├── faq.md
└── images/
```

## Usage
Create dynamic routes like `/docs/[...slug]` to render this content in your Next.js app. Use libraries like `gray-matter` or `next-mdx-remote` to process markdown files.

