# Build ARCHITECH

Read AGENTS.md and ARCHITECTURE.md, then build this project one phase at a time. Do not start a phase until I confirm the last one works.

## Goal
"Google Drive for architects" with a simple SketchUp-style drawing tool and a few Revit-style features.

## Phase 0: Setup
Create the Next.js app, folder structure, .env.example and PROGRESS.md.
Done when: the home page opens on my computer.

## Phase 1: Accounts and files
Sign up, log in, log out, project folders, upload, download, delete.
Allow PDF, images, .skp, .rvt and .ifc. Limit each file to 50 MB.
.skp and .rvt are stored for download only.
Done when: two test users cannot see each other's files.

## Phase 2: Put it online
Deploy to Vercel using the free vercel.app address.
Done when: I can log in from my phone.

## Phase 3: 2D drawing
Grid, snapping, zoom, pan, line, rectangle, select, move, erase, undo, save and reopen.
Done when: a room drawn on a phone is still there after reloading.

## Phase 4: Walls and 3D
Walls with height and thickness, doors, windows, tape measure, 3D orbit view, push/pull for rectangles, copy, rotate.
Done when: a wall drawn in 2D appears correctly in 3D.

## Phase 5: IFC viewer
Open and look around .ifc files using That Open Engine.
Done when: a sample IFC file displays.

## Phase 6: Mobile
Make the site installable from the phone browser (PWA). Android packaging with Capacitor comes later.

## Not in this version
Payments, live co-editing, reading or writing .rvt or .skp contents, MEP, custom family editor.

## Start now
Tell me your plan for Phase 0 only.
