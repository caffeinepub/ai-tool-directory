# AI Tool Directory

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- Backend: Store AI tools with fields: id, name, description, category, url, logoUrl, upvotes, submittedAt
- Backend: Seed 12+ AI tools across categories (Writing, Code, Image Generation, Productivity, Research, Audio, Video)
- Backend: APIs for listing tools, searching by keyword, filtering by category, upvoting a tool, submitting a new tool
- Frontend: Homepage with hero section, search bar, and category filter tabs
- Frontend: Tool cards showing logo, name, description, category badge, upvote count and button, and link to tool
- Frontend: Featured tools section (top upvoted)
- Frontend: Submit tool modal/form with fields for name, description, URL, category, logo URL
- Frontend: Tool detail modal with full info and visit link
- Frontend: Empty state for no search results

### Modify
- N/A (new project)

### Remove
- N/A (new project)

## Implementation Plan
1. Generate Motoko backend with tool data model and CRUD/search/upvote APIs
2. Build React frontend with search, filters, tool cards, submit form, and detail modal
3. Pre-seed 12 AI tools across multiple categories
4. Wire frontend to backend actor APIs
