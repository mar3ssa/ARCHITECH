# AGENTS.md: rules for the AI agent

## Project
ARCHITECH: a Nigerian cloud platform where architects store, view and draw building designs. Web first, mobile later.

## Who you are helping
Beginners. Use plain English, numbered steps and copy-paste commands. Say exactly where to click.

## Read first
1. PROJECT_PROMPT.md (what to build)
2. ARCHITECTURE.md (where files go)

## How to work
- Do one task at a time. Show a short plan, then wait for "yes".
- After each task, explain how to test it, then wait for "done".
- Keep a checklist in PROGRESS.md.
- Suggest a git commit after each working task.
- Fix only the error reported. Do not rewrite unrelated code.

## Stack
Next.js (App Router), TypeScript, TailwindCSS, Supabase, Fabric.js (2D), Three.js (3D), That Open Engine (IFC), Vercel.

## Commands
- npm install
- npm run dev
- npm run lint
- npm run build

## Code rules
- Walls, doors, windows and floors are data objects (see src/lib/model/types.ts). The 2D and 3D views are drawn from that data.
- Store lengths in millimetres.
- Every screen must work on a phone with touch.
- Check current library documentation before using an API you are unsure of.

## Security
- Turn on Row Level Security for every table and storage bucket.
- Never put secret keys in browser code or GitHub. Keep them in .env.local.
- Validate file type and size on upload.

## Free only
- Use free plans and open-source libraries.
- Ask before adding anything that needs a card or payment.

## Do not
- Delete user data or database tables without asking.
- Copy Revit or SketchUp icons, artwork or code.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
