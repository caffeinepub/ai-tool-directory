# AI Tool Directory

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- A browsable directory of AI tools with name, description, category, tags, website URL, and pricing model
- Category filtering (e.g. Writing, Image Generation, Code, Video, Audio, Productivity, Research, etc.)
- Search by tool name or description
- Tool detail view with full info
- Admin ability to submit/add new tools
- Upvote/like system per tool
- Featured/trending tools section on the homepage

### Modify
N/A

### Remove
N/A

## Implementation Plan
- Backend: Store AI tools with fields: id, name, description, longDescription, category, tags, websiteUrl, pricingModel (Free/Freemium/Paid), logoUrl, upvotes, featured, dateAdded
- Backend: CRUD for tools — add, list (with optional category filter and search query), get by id, upvote
- Backend: Seed with sample AI tools across categories
- Frontend: Homepage with hero, search bar, category filter tabs, featured tools grid, full tools list
- Frontend: Tool card component showing logo, name, description, category badge, pricing badge, upvote button
- Frontend: Tool detail modal or page with full info and visit website link
- Frontend: Submit a tool form (admin-accessible)
