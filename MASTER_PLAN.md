# ARCHITECH Project Master Plan

## Document control

| Field | Value |
|---|---|
| Document | ARCHITECH Project Master Plan |
| Version | 1.1 |
| Date | 2027-01-01 |
| Status | Active planning document |
| Purpose | Guide the product, code base, progress, security, maintenance, and development of ARCHITECH |

## 1. Project summary

ARCHITECH is a cloud platform for architects to store, view, and draw building designs. It is web first and mobile later.

The platform combines private project folders and file storage with a simple SketchUp-style 2D drawing tool. Later phases add walls, doors, windows, a 3D view, an IFC viewer, and installable mobile access.

The first target is Nigeria. The platform is designed for individual architects, architecture students, and small practices that need a simple and affordable way to manage architectural work.

The project will use free plans and open-source tools wherever possible. No payment service is required in this version.

## 2. Why ARCHITECH is needed

Architects and students commonly work with drawings and large building files across phones, computers, email, messaging apps, and local storage. This can make files difficult to find, organize, and access when needed.

ARCHITECH addresses these problems by providing:

- One private place for project folders and files.
- Simple account-based access instead of sharing files through messages.
- A drawing tool that does not require enterprise-level complexity.
- Web access from a phone as well as a computer.
- A later 3D and IFC viewing workflow for building information models.
- A free-to-build foundation for small practices and students.

## 3. Target users

### Primary users

| User | What they need | How ARCHITECH helps |
|---|---|---|
| Independent architects | Private storage, project organization, drawing, and file access | Accounts, project folders, file management, 2D drawing, and later 3D/IFC viewing |
| Architecture students | A simple place for school projects and drawings | Project folders, uploads, drawing tools, and mobile access |
| Architectural technologists | Basic drawing and building-file management | 2D tools, later wall and opening objects, and IFC viewing |
| Small architecture practices | A simple starting point for digital project organization | Private project workspaces without paying for a complex enterprise system |

### Secondary users

- Civil and building professionals who need to store files and view IFC models.
- Educators and learners who want a simple browser-based drawing environment.

### Not intended for this version

- Large teams that require live co-editing.
- Users who need payments or subscription management.
- Full Revit or SketchUp editing.
- MEP design or a custom family editor.

## 4. Target devices and platforms

| Device or platform | Role |
|---|---|
| Android phone browser | Important mobile target; touch support is required, and PWA installation comes in Phase 6 |
| Other mobile browsers | Responsive web access; test on real devices when available |
| Desktop and laptop browsers | Main development target and detailed drawing environment |
| Vercel | Free web hosting and preview deployments |
| Supabase | Free authentication, database, and file storage |
| Native Android packaging | Later work with Capacitor; not part of the current version |

### Basic user requirements

- A modern web browser.
- An internet connection for cloud features.
- A touch screen, mouse, or keyboard depending on the device.

Every screen must work with touch. Measurements are stored in millimetres.

## 5. Project goals

1. Provide secure sign-up, login, and logout.
2. Let users organize files inside project folders.
3. Let users upload, download, and delete files up to 50 MB each.
4. Support PDF, images, `.skp`, `.rvt`, and `.ifc` files.
5. Store `.skp` and `.rvt` files for download only; do not read or write their contents.
6. Provide grid, snapping, zoom, pan, line, rectangle, select, move, erase, undo, save, and reopen in the 2D editor.
7. Add walls with height and thickness, doors, windows, tape measure, 3D orbit view, push/pull for rectangles, copy, and rotate.
8. Let users open and look around `.ifc` files with That Open Engine.
9. Make the site installable from a phone browser as a PWA.

### Revit-style 2D editor requirements

These requirements come from the project owner's notes, "ARCHITECH 2D Page Features" (29 December 2026). All tools work in plan form, and measurements remain in millimetres.

#### Drawing tools

- **Wall:** use a thick double-line plan symbol. Length, thickness/width, height, start point, and end point must be editable. Provide **Draw / sketch** for free drawing and **Pre-drawn shapes** for square, rectangle, circle, and polygon. Each shape remains independently editable. Corners and edges snap together automatically; lines stay straight unless the user chooses otherwise.
- **Line:** use a thin diagonal line with a dot at each end and draw lines on the plan.

#### Fixtures and objects

- **Door and Window:** use plan symbols, including a door swing arc and parallel window lines in a wall. Provide separate or shared buttons and a dropdown showing the different door and window types in plan form.

#### Measuring and text

- **Tape measure and dimensions:** measure, dimension, and calculate area, perimeter, angles, and related values. Dimensions appear automatically while a shape is drawn, stay visible afterwards by default, and can be switched off.
- **Text:** use a capital **T** icon and allow text to be added to the project.

#### Editing tools

- **Select:** select any object.
- **Move:** move a line, wall, object, or fixture to a new position.
- **Copy, Cut, and Paste:** copy, cut, and paste objects.
- **Rotate:** rotate any shape, wall, door, window, or other object to any angle. Show the angle while rotating and hide it after the object is fixed.
- **Undo:** reverse the last action or actions, with a dropdown showing recent history.
- **Erase:** delete a shape, fixture, or object.

#### View tools

- **Pan and zoom:** move around the plan and zoom in or out.
- **Grid:** show automatically and allow the grid to be turned on or off.
- **Layers:** provide separate layers for different floors with visibility controls.

#### File tools

- **Save:** save or update progress.
- **Import:** import an image or drawing for tracing. Automatic detection may be attempted only with free, local browser code and must not require a paid service.
- **Print:** print the project using browser printing.

#### Keyboard shortcuts

| Shortcut | Action |
|---|---|
| Ctrl + C | Copy |
| Ctrl + V | Paste |
| Ctrl + X | Cut |
| Ctrl + A | Select all |
| Ctrl + Z | Undo |
| Ctrl + S | Save |
| Ctrl + P | Print |
| WA | Wall |
| LI | Line |
| DR | Door |
| WN | Window |
| TX | Text |
| MR | Measure |
| DN | Dimension |
| MO | Move |
| RO | Rotate |
| ER | Erase |

## 6. Non-goals for this version

- Payments or subscriptions.
- Live co-editing.
- Reading or writing `.rvt` or `.skp` contents.
- MEP design.
- A custom family editor.
- Native Android packaging in the current phase plan; this is later work with Capacitor.

## 7. High-level architecture

```text
Phone or desktop browser
            |
            v
Next.js App Router on Vercel
(TypeScript and TailwindCSS)
            |
            v
Supabase free plan
|----------------|----------------|
|                |                |
Authentication   Postgres         Private file storage
```

### Drawing and viewing libraries

| Area | Technology | Purpose |
|---|---|---|
| 2D editor | Fabric.js | Canvas drawing and interaction |
| 3D view | Three.js | Orbit and 3D representation |
| IFC viewer | That Open Engine | Open and display IFC files |

Walls, doors, windows, and floors are data objects defined in `src/lib/model/types.ts`. The 2D and 3D views are drawn from the same data. This prevents the two views from becoming separate sources of truth.

### Security boundary

- Row Level Security must be enabled for every database table and storage bucket.
- Users must only access their own projects, files, and drawings.
- Secret keys must stay in `.env.local` and must never be placed in browser code or GitHub.
- `.env.example` contains setting names and placeholders only.
- File type and size must be validated on upload.

## 8. Code base and project tree

```text
architech/
├── AGENTS.md                  # Rules for working on the project
├── PROJECT_PROMPT.md          # Product scope and phases
├── ARCHITECTURE.md            # Architecture and database overview
├── MASTER_PLAN.md             # This management and maintenance plan
├── PROGRESS.md                # Phase checklist
├── README.md
├── .env.example               # Setting names only; no real keys
├── .gitignore
├── package.json
├── package-lock.json
├── next.config.ts
├── tsconfig.json
├── public/
│   ├── icons/                 # Original project icons
│   └── manifest.json          # PWA manifest
├── supabase/
│   └── migrations/
│       ├── 001_tables.sql     # Database tables
│       └── 002_security.sql   # Row Level Security rules
└── src/
    ├── app/
    │   ├── layout.tsx         # Root layout
    │   ├── page.tsx           # Home page
    │   ├── globals.css
    │   ├── (auth)/
    │   │   ├── login/page.tsx
    │   │   └── signup/page.tsx
    │   ├── dashboard/page.tsx # Project folders
    │   ├── projects/[id]/page.tsx
    │   ├── editor/[id]/page.tsx
    │   └── viewer/[fileId]/page.tsx
    ├── components/
    │   ├── files/             # Upload, list, download, and delete
    │   ├── editor/            # Canvas2D, View3D, and Toolbar
    │   ├── viewer/            # IFC viewer
    │   └── ui/                # Buttons, dialogs, and shared UI
    └── lib/
        ├── supabase/          # Browser and server clients
        ├── model/
        │   ├── types.ts       # Drawing and building data objects
        │   ├── geometry.ts
        │   └── history.ts     # Undo history
        └── files/
            └── validate.ts    # File type and size validation
```

## 9. Database and storage plan

| Table | Columns | Purpose |
|---|---|---|
| `profiles` | `id`, `full_name` | User profile information |
| `projects` | `id`, `owner_id`, `name`, `created_at` | User-owned project folders |
| `files` | `id`, `project_id`, `owner_id`, `name`, `path`, `size`, `type`, `created_at` | File metadata and ownership |
| `drawings` | `id`, `project_id`, `owner_id`, `data`, `updated_at` | Saved drawing data as JSON |

Storage rules:

- Use private storage, not public buckets.
- Check both project ownership and file ownership in security rules.
- Allow PDF, images, `.skp`, `.rvt`, and `.ifc`.
- Reject files larger than 50 MB.
- Treat `.skp` and `.rvt` as download-only files.
- Never delete user data or database tables without asking the project owner.

## 10. Phased roadmap

A phase is not complete until the project owner confirms that it works.

| Phase | Main work | Done when | Status |
|---|---|---|---|
| 0: Setup | Next.js app, folders, `.env.example`, and `PROGRESS.md` | The home page opens | Complete |
| 1: Accounts and files | Sign-up, login, logout, project folders, upload, download, and delete | Two test users cannot see each other's files | Not started |
| 2: Put it online | Deploy to the free Vercel `vercel.app` address | The user can log in from a phone | Not started |
| 3: 2D drawing | Revit-style drawing, fixtures, measuring, text, editing, view, file, and keyboard-shortcut tools in Section 5 | A room can be drawn, edited, measured, saved, and reopened on a phone; required shortcuts work | Not started |
| 4: Walls and 3D | Walls, doors, windows, tape measure, 3D orbit, push/pull, copy, and rotate | A wall drawn in 2D appears correctly in 3D | Not started |
| 5: IFC viewer | Open and explore `.ifc` files with That Open Engine | A sample IFC file displays | Not started |
| 6: Mobile | Installable PWA | The site can be installed from a phone browser | Not started |

`PROGRESS.md` is the short checklist. This section explains the phase acceptance criteria.

## 11. Progress and change management

Follow this workflow for every task:

1. Read `PROJECT_PROMPT.md`, `ARCHITECTURE.md`, `AGENTS.md`, and the relevant part of this plan.
2. Work on only the next task or phase that has been confirmed.
3. Show a short plan and wait for confirmation before editing.
4. Make the smallest correct change and follow the existing code style.
5. Run the relevant checks:
   ```bash
   npm install
   npm run lint
   npm run build
   ```
6. Explain how to test the result and wait for the owner to confirm it works.
7. Update `PROGRESS.md` after a working phase.
8. Suggest a focused git commit after each working task.
9. Do not start the next phase until the current phase is confirmed.
10. Update this plan when the scope, architecture, or technology choices change.

## 12. Development standards

- Use Next.js App Router, TypeScript, and TailwindCSS.
- Use plain English, numbered steps, and exact instructions for the project owner.
- Keep all measurements in millimetres.
- Draw 2D and 3D views from shared data objects.
- Make every screen usable with touch.
- Check current library documentation before using an unfamiliar API.
- Use free plans and open-source libraries.
- Ask before adding anything that needs a card or payment.
- Do not copy Revit or SketchUp icons, artwork, or code.
- Keep real environment values in `.env.local`, never in GitHub.
- Validate file type and size on upload.
- Enable Row Level Security for every table and storage bucket.
- Fix only the reported error unless the owner asks for a broader change.

## 13. Security and privacy plan

1. Use Supabase Authentication for accounts.
2. Enable Row Level Security on `profiles`, `projects`, `files`, and `drawings`.
3. Enable Row Level Security on the private file storage bucket.
4. Test isolation with two accounts before marking Phase 1 complete.
5. Keep the service-role key on the server only. Never expose it to the browser.
6. Use `.env.example` for placeholders and `.env.local` for real local values.
7. Validate allowed file types and the 50 MB limit during upload.
8. Review security rules whenever the database or storage design changes.
9. Do not make user files publicly accessible by default.

## 14. Verification and acceptance tests

| Phase | Required verification |
|---|---|
| 0 | `npm run lint`, `npm run build`, and the home page opens |
| 1 | Two test users cannot see each other's projects or files; upload, download, and delete work |
| 2 | Login works from a phone through the free Vercel address |
| 3 | Draw and edit a room with walls, a door, a window, text, and dimensions; test copy/cut/paste, rotate, undo, grid/layers, image import for tracing, save/reopen, print, and keyboard shortcuts on desktop and phone |
| 4 | A wall drawn in 2D appears with the correct position and size in 3D |
| 5 | A sample IFC file opens and can be explored |
| 6 | The site can be installed from a phone browser |

Run `npm run lint` and `npm run build` after code changes. Use manual device tests for behavior that automated checks cannot prove.

## 15. Maintenance plan

| Activity | When | Free method |
|---|---|---|
| Lint and production build | After every code change | Local `npm run lint` and `npm run build` |
| Dependency security check | Monthly and before releases | `npm audit` and compatible open-source updates |
| Library documentation review | Before upgrades or unfamiliar API use | Official free documentation and release notes |
| Database and RLS review | After every schema or security change | Supabase migrations and two-user tests |
| Free-plan usage review | Monthly | Vercel and Supabase free dashboards |
| Backup and restore check | Regularly and before major changes | Free Supabase export tools where available, plus a local backup; do not assume the free plan includes automated backups |
| Documentation update | After every phase or architectural change | Update `README.md`, `ARCHITECTURE.md`, `PROGRESS.md`, and this plan |
| User-data deletion | Only after explicit permission | Owner-approved Supabase dashboard or migration |

Maintenance should not introduce paid monitoring, paid backups, or paid infrastructure without asking the project owner first.

## 16. Free resource plan

| Resource | Use | Cost approach |
|---|---|---|
| GitHub | Source control and pull requests | Free repository and collaboration features |
| Vercel | Web hosting and previews | Free plan and free `vercel.app` address |
| Supabase | Authentication, Postgres, and Storage | Free plan, subject to its usage limits |
| Next.js, React, and TailwindCSS | Web application | Open-source tools |
| Fabric.js | 2D drawing | Open-source library |
| Three.js | 3D view | Open-source library |
| That Open Engine | IFC viewing | Open-source library |
| npm, Git, and Supabase CLI | Local development and database workflow | Free tools |

Free plans have limits. Check usage regularly and ask before adding any paid service.

## 17. Risks and mitigations

| Risk | Mitigation |
|---|---|
| Incorrect security rules expose user data | Enable RLS everywhere and require a two-user isolation test in Phase 1 |
| Free-plan limits are reached | Review Vercel and Supabase usage monthly and optimize before considering payment |
| Large IFC files are slow on phones | Load the viewer only when needed and test with sample files |
| Users expect `.skp` or `.rvt` editing | Clearly communicate that these are download-only in this version |
| Scope grows too quickly | Follow the phases and non-goals; confirm each phase before starting the next |
| Data is lost | Keep backups, test restore where possible, and ask before deleting data |
| Dependencies introduce problems | Use `npm audit`, read release notes, update carefully, and rebuild |
| Mobile layouts do not work | Use touch-friendly UI and test on real phone browsers |

## 18. Definition of project success

ARCHITECH is successful when:

- Two users cannot see each other's files.
- A user can log in from a phone.
- A drawing saved on a phone remains after reloading.
- A wall drawn in 2D appears correctly in 3D.
- A sample IFC file displays.
- The site can be installed as a PWA from a phone browser.
- The project continues to use free resources unless the owner approves otherwise.

## 19. Document maintenance

This master plan should be reviewed after every phase and whenever the project scope, architecture, or technology stack changes. The short implementation status belongs in `PROGRESS.md`; this document owns the larger management and maintenance decisions.

| Version | Date | Change |
|---|---|---|
| 1.0 | 2026-12-28 | Initial project master plan |
| 1.1 | 2027-01-01 | Added Revit-style 2D editor requirements and Phase 3 acceptance criteria |
