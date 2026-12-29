"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Project } from "@/lib/model/projects";
import { Icon } from "@/components/ui/icon";
import { SitePage } from "@/components/ui/site-page";

type ProjectFile = {
  id: string;
  type: "pdf-img" | "cad";
  badge: string;
  name: string;
  meta: string;
  openHref?: string;
};

const files: ProjectFile[] = [
  {
    id: "atrium-ifc",
    type: "cad",
    badge: "IFC",
    name: "Atrium_Structural_Model.ifc",
    meta: "14.2 MB · 26 Dec 2026",
    openHref: "/viewer/atrium-structural-model",
  },
  {
    id: "thesis-skp",
    type: "cad",
    badge: "SKP",
    name: "Thesis_Pavilion_Massing.skp",
    meta: "9.8 MB · Download only · 25 Dec 2026",
  },
  {
    id: "site-pdf",
    type: "pdf-img",
    badge: "PDF",
    name: "Pavilion_Site_Survey.pdf",
    meta: "8.4 MB · 26 Dec 2026",
  },
  {
    id: "elevation-pdf",
    type: "pdf-img",
    badge: "PDF",
    name: "Elevation_North_South.pdf",
    meta: "3.1 MB · 24 Dec 2026",
  },
  {
    id: "arch-image",
    type: "pdf-img",
    badge: "JPG",
    name: "Laterite_Arch_Detail.jpg",
    meta: "2.7 MB · 24 Dec 2026",
  },
];

const fileFilters = [
  { id: "all", label: "All Files (5)" },
  { id: "pdf-img", label: "PDF & Images (3)" },
  { id: "cad", label: "SKP / RVT / IFC (2)" },
];

export function ProjectFolder({ project }: { project: Project }) {
  const [activeFilter, setActiveFilter] = useState("all");
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const visibleFiles = files.filter((file) => {
    const filterMatches =
      activeFilter === "all" || file.type === activeFilter;
    const searchMatches =
      !normalizedQuery || file.name.toLowerCase().includes(normalizedQuery);
    return filterMatches && searchMatches;
  });

  return (
    <SitePage
      header={
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1.5 rounded-full border border-clay-border bg-paper px-3.5 py-1.5 text-[12px] font-semibold text-umber transition-colors hover:border-terracotta"
              >
                <Icon name="arrow_back" className="text-[15px]" />
                <span>All Projects</span>
              </Link>
              <span className="font-mono text-[11px] uppercase tracking-wider text-umber-muted">
                {project.studio} · {project.date}
              </span>
            </div>
            <h1 className="font-display text-4xl font-semibold italic leading-none tracking-tight text-balance text-umber sm:text-[44px]">
              {project.title}
            </h1>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full border border-clay-border bg-paper px-3 py-1 font-mono text-[11px] font-bold tabular-nums text-umber">
                {project.dimensions}
              </span>
              <span className="rounded-full border border-clay-border bg-paper px-3 py-1 font-mono text-[11px] tabular-nums text-umber-muted">
                {project.size} used
              </span>
              <span className="rounded-full bg-sage-soft px-3 py-1 font-mono text-[11px] font-bold text-sage">
                {project.id === "m-arch-thesis-pavilion"
                  ? "7 files · 2 drawings"
                  : "Private project folder"}
              </span>
            </div>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <button
              type="button"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-terracotta px-6 font-semibold text-on-terracotta transition-colors hover:bg-terracotta-dark"
            >
              <Icon name="upload_file" className="text-[19px]" />
              <span>Upload file</span>
            </button>
            <Link
              href={`/editor/${project.id}`}
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-clay-border bg-paper px-6 font-semibold text-umber transition-colors hover:border-terracotta"
            >
              <Icon name="architecture" className="text-[19px]" />
              <span>Open 2D editor</span>
            </Link>
          </div>
        </div>
      }
    >
      <div className="flex flex-col gap-6">
        <section className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-clay-border bg-paper p-4">
          <div className="flex flex-wrap items-center gap-2">
            {fileFilters.map((filter) => (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                className={`rounded-full px-4 py-2 text-[12px] font-semibold transition-colors ${
                  activeFilter === filter.id
                    ? "bg-umber text-paper"
                    : "bg-sand text-umber-muted hover:text-umber"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-[11px] text-umber-muted">
              Allowed: PDF, JPG/PNG, .SKP, .RVT, .IFC · 50 MB max/file
            </span>
            <div className="relative w-full sm:w-56">
              <Icon
                name="search"
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[18px] text-umber-muted"
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search files..."
                className="min-h-10 w-full rounded-full border border-clay-border bg-ground pl-10 pr-4 text-[13px] text-umber placeholder:text-umber-muted focus:border-terracotta focus:ring-1 focus:ring-terracotta"
              />
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <section className="flex flex-col gap-4 rounded-3xl border border-clay-border bg-paper p-5 sm:p-6 lg:col-span-8">
            <div className="flex items-center justify-between gap-3 border-b border-clay-border pb-2">
              <h2 className="font-display text-[22px] font-bold text-umber">
                Project Files
              </h2>
              <span className="font-mono text-[11px] uppercase tracking-wider text-umber-muted">
                Private Bucket · RLS
              </span>
            </div>
            <div className="flex flex-col gap-2.5">
              {visibleFiles.map((file) => (
                <div
                  key={file.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-clay-border bg-sand px-4 py-3 transition-colors hover:border-terracotta"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-1 font-mono text-[11px] font-bold ${
                        file.badge === "IFC"
                          ? "bg-sage-soft text-sage"
                          : "border border-clay-border bg-paper text-umber"
                      }`}
                    >
                      {file.badge}
                    </span>
                    <div className="flex min-w-0 flex-col">
                      <span className="truncate text-[14px] font-semibold text-umber">
                        {file.name}
                      </span>
                      <span className="font-mono text-[11px] tabular-nums text-umber-muted">
                        {file.meta}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {file.openHref ? (
                      <Link
                        href={file.openHref}
                        className="rounded-full bg-terracotta px-3.5 py-1.5 text-[12px] font-semibold text-on-terracotta transition-colors hover:bg-terracotta-dark"
                      >
                        Open IFC
                      </Link>
                    ) : file.badge === "SKP" ? (
                      <button
                        type="button"
                        className="rounded-full border border-clay-border bg-paper px-3.5 py-1.5 text-[12px] font-semibold text-umber transition-colors hover:border-terracotta"
                      >
                        Download
                      </button>
                    ) : null}
                    <button
                      type="button"
                      aria-label={`Download ${file.name}`}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-clay-border bg-paper text-umber transition-colors hover:border-terracotta"
                    >
                      <Icon name="download" className="text-[17px]" />
                    </button>
                    <button
                      type="button"
                      aria-label={`Delete ${file.name}`}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-clay-border bg-paper text-umber-muted transition-colors hover:border-terracotta hover:text-terracotta"
                    >
                      <Icon name="delete" className="text-[17px]" />
                    </button>
                  </div>
                </div>
              ))}
              {visibleFiles.length === 0 ? (
                <p className="rounded-2xl bg-sand p-6 text-center text-sm text-umber-muted">
                  No files match this search.
                </p>
              ) : null}
            </div>
          </section>

          <aside className="flex flex-col gap-5 lg:col-span-4">
            <section className="flex flex-col overflow-hidden rounded-3xl border border-clay-border bg-paper">
              <div className="relative h-44">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
                <span className="absolute bottom-3 left-3 rounded-full border border-clay-border bg-paper px-3 py-1 font-mono text-[11px] font-bold tabular-nums text-umber">
                  {project.dimensions}
                </span>
              </div>
              <div className="flex flex-col gap-3 p-5">
                <div className="flex items-center justify-between">
                  <h2 className="font-brand text-[15px] font-bold text-umber">
                    Saved 2D Drawings
                  </h2>
                  <span className="font-mono text-[11px] text-umber-muted">
                    JSON · mm
                  </span>
                </div>
                <Link
                  href={`/editor/${project.id}`}
                  className="flex items-center justify-between gap-2 rounded-2xl bg-terracotta px-4 py-3 text-on-terracotta transition-colors hover:bg-terracotta-dark"
                >
                  <span className="flex min-w-0 flex-col">
                    <span className="truncate text-[13px] font-semibold">
                      Ground Floor Plan — Rev 3
                    </span>
                    <span className="font-mono text-[10px] tabular-nums">
                      Updated 2h ago · 18 walls
                    </span>
                  </span>
                  <Icon name="arrow_forward" className="shrink-0 text-[18px]" />
                </Link>
                <Link
                  href={`/editor/${project.id}`}
                  className="flex items-center justify-between gap-2 rounded-2xl border border-clay-border bg-sand px-4 py-3 transition-colors hover:border-terracotta"
                >
                  <span className="flex min-w-0 flex-col">
                    <span className="truncate text-[13px] font-semibold text-umber">
                      Mezzanine Arch Grid
                    </span>
                    <span className="font-mono text-[10px] tabular-nums text-umber-muted">
                      Updated 25 Dec · 12 columns
                    </span>
                  </span>
                  <Icon
                    name="arrow_forward"
                    className="shrink-0 text-[18px] text-terracotta"
                  />
                </Link>
              </div>
            </section>
          </aside>
        </div>
      </div>
    </SitePage>
  );
}
