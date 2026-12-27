# Architecture

Browser (Next.js on Vercel) <-> Supabase (login, database, file storage)

```
architech/
├── AGENTS.md
├── PROJECT_PROMPT.md
├── ARCHITECTURE.md
├── PROGRESS.md
├── .env.example               # names of settings, no real keys
├── .gitignore
├── package.json
├── public/
│   ├── icons/                 # our own icons
│   └── manifest.json          # lets phones install the site
├── supabase/
│   └── migrations/
│       ├── 001_tables.sql
│       └── 002_security.sql   # Row Level Security rules
└── src/
    ├── app/
    │   ├── layout.tsx
    │   ├── page.tsx           # home page
    │   ├── (auth)/
    │   │   ├── login/page.tsx
    │   │   └── signup/page.tsx
    │   ├── dashboard/page.tsx # project folders
    │   ├── projects/[id]/page.tsx
    │   ├── editor/[id]/page.tsx
    │   └── viewer/[fileId]/page.tsx
    ├── components/
    │   ├── files/             # upload, list, delete
    │   ├── editor/            # Canvas2D, View3D, Toolbar
    │   ├── viewer/            # IfcViewer
    │   └── ui/                # buttons, dialogs
    └── lib/
        ├── supabase/          # client.ts, server.ts
        ├── model/             # types.ts, geometry.ts, history.ts (undo)
        └── files/             # validate.ts
```

## Database
| Table | Columns |
|---|---|
| profiles | id, full_name |
| projects | id, owner_id, name, created_at |
| files | id, project_id, owner_id, name, path, size, type, created_at |
| drawings | id, project_id, owner_id, data (JSON), updated_at |
