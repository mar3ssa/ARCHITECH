"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { projects } from "@/lib/model/projects";
import { Icon } from "@/components/ui/icon";
import { SitePage } from "@/components/ui/site-page";

const filters = [
  { id: "all", label: "All Folders (3)" },
  { id: "ifc", label: "IFC Models (2)" },
  { id: "2d", label: "2D Drawings (3)" },
];

export function ProjectsDashboard() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [recentOpen, setRecentOpen] = useState(false);
  const normalizedQuery = query.trim().toLowerCase();
  const visibleProjects = projects.filter((project) => {
    const filterMatches = project.filters.includes(activeFilter);
    const searchMatches =
      !normalizedQuery || project.searchTerms.includes(normalizedQuery);
    return filterMatches && searchMatches;
  });

  return (
    <SitePage
      header={
        <>
          <div className="flex flex-col gap-3">
            <h1 className="font-display text-4xl font-semibold italic leading-none tracking-tight text-balance text-umber sm:text-5xl">
              Your Architectural Folders
            </h1>
            <p className="max-w-2xl text-[15px] leading-relaxed text-pretty text-umber-muted">
              Organize site PDFs, SketchUp &amp; Revit deliverables, IFC models,
              and live 2D drawings in millimetres.
            </p>
          </div>

          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <section className="flex flex-col gap-3 rounded-3xl border border-clay-border bg-paper p-3 shadow-sm">
              <div className="rounded-full border border-clay-border bg-sand p-1">
                <div className="flex items-center justify-between gap-3 rounded-full bg-terracotta px-4 py-2 text-on-terracotta">
                  <Icon name="history" className="shrink-0 text-[18px]" />
                  <h2 className="font-brand text-[15px] font-bold tracking-tight">
                    Recent 2D Drawings
                  </h2>
                  <span className="shrink-0 font-mono text-[10px] tabular-nums">
                    113.4 / 500 MB
                  </span>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3 sm:flex-nowrap">
                <Link
                  href="/editor/ground-floor-plan-rev-3"
                  className="flex items-center justify-center rounded-full border border-clay-border bg-sand px-6 py-2 text-center transition-colors hover:border-terracotta"
                >
                  <span className="flex flex-col leading-tight">
                    <span className="whitespace-nowrap text-[12px] font-semibold text-umber">
                      Ground Floor Plan — Rev 3
                    </span>
                    <span className="whitespace-nowrap font-mono text-[10px] tabular-nums text-umber-muted">
                      M.Arch Thesis Pavilion · 2h ago
                    </span>
                  </span>
                  <Icon
                    name="arrow_forward"
                    className="ml-3 text-[15px] text-terracotta"
                  />
                </Link>
                <div className="relative">
                  <div className="flex items-center rounded-full border border-clay-border bg-sand shadow-sm">
                    <Link
                      href="/editor/unit-layout-block-b"
                      className="flex flex-col items-center rounded-full bg-terracotta px-5 py-2 text-center leading-tight text-on-terracotta transition-colors hover:bg-terracotta-dark"
                    >
                      <span className="whitespace-nowrap text-[12px] font-semibold">
                        Unit Layout — Block B
                      </span>
                      <span className="whitespace-nowrap font-mono text-[10px] tabular-nums">
                        Year 4 Housing Block · Yesterday
                      </span>
                    </Link>
                    <button
                      type="button"
                      aria-expanded={recentOpen}
                      aria-label="More recent 2D drawings"
                      onClick={() => setRecentOpen((open) => !open)}
                      className="rounded-r-full px-3 py-2 text-umber transition-colors hover:text-terracotta"
                    >
                      <Icon name="south_east" className="text-[16px]" />
                    </button>
                  </div>
                  {recentOpen ? (
                    <div className="absolute left-0 top-full z-40 mt-2 flex w-72 flex-col gap-1 rounded-2xl border border-clay-border bg-paper p-2 shadow-lg">
                      {[
                        ["Ground Floor Plan — Rev 3", "M.Arch Thesis Pavilion · 2h ago", "/editor/ground-floor-plan-rev-3"],
                        ["Unit Layout — Block B", "Year 4 Housing Block · Yesterday", "/editor/unit-layout-block-b"],
                        ["Courtyard Wall Section", "Lekki Courtyard House · 21 Dec", "/editor/lekki-courtyard-house"],
                      ].map(([title, meta, href]) => (
                        <Link
                          key={title}
                          href={href}
                          className="flex items-center justify-between gap-2 rounded-xl px-3 py-2 transition-colors hover:bg-sand"
                        >
                          <span className="flex min-w-0 flex-col leading-tight">
                            <span className="truncate text-[12px] font-semibold text-umber">
                              {title}
                            </span>
                            <span className="truncate font-mono text-[10px] text-umber-muted">
                              {meta}
                            </span>
                          </span>
                          <Icon
                            name="arrow_forward"
                            className="shrink-0 text-[15px] text-terracotta"
                          />
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              </div>
            </section>

            <div className="flex shrink-0 flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-terracotta px-6 font-semibold text-on-terracotta transition-colors hover:bg-terracotta-dark"
              >
                <Icon name="create_new_folder" className="text-[19px]" />
                <span>New project</span>
              </button>
              <Link
                href="/editor/ground-floor-plan-rev-3"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-clay-border bg-paper px-6 font-semibold text-umber transition-colors hover:border-terracotta"
              >
                <Icon name="architecture" className="text-[19px]" />
                <span>Open 2D editor</span>
              </Link>
            </div>
          </div>
        </>
      }
    >
      <div className="flex flex-col gap-6">
        <section className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-clay-border bg-paper p-4">
          <div className="flex flex-wrap items-center gap-2">
            {filters.map((filter) => (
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
          <div className="relative w-full sm:w-64">
            <Icon
              name="search"
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[18px] text-umber-muted"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search folders..."
              className="min-h-10 w-full rounded-full border border-clay-border bg-ground pl-10 pr-4 text-[13px] text-umber placeholder:text-umber-muted focus:border-terracotta focus:ring-1 focus:ring-terracotta"
            />
          </div>
        </section>

        {visibleProjects.length > 0 ? (
          <section className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 xl:grid-cols-3">
            {visibleProjects.map((project, index) => (
              <article
                key={project.id}
                className="flex flex-col justify-between overflow-hidden rounded-3xl border border-clay-border bg-paper transition-colors hover:border-terracotta"
              >
                <div className="flex flex-col">
                  <div className="relative h-56 sm:h-64">
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      priority={index === 0}
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      className="object-cover"
                    />
                    <span className="absolute bottom-3 left-3 rounded-full border border-clay-border bg-paper px-3 py-1 font-mono text-[11px] font-bold tabular-nums text-umber">
                      {project.dimensions}
                    </span>
                  </div>
                  <div className="flex flex-col gap-3 p-5 sm:p-6">
                    <div>
                      <h2 className="font-display text-2xl font-bold leading-snug text-umber">
                        {project.title}
                      </h2>
                      <p className="mt-1 font-mono text-[12px] text-umber-muted">
                        {project.studio} · {project.date}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      {project.fileSummary.map((summary) => (
                        <span
                          key={summary}
                          className={`rounded-full px-3 py-1 font-mono text-[12px] tabular-nums ${
                            summary.includes("IFC")
                              ? "bg-sage-soft font-bold text-sage"
                              : "bg-sand text-umber"
                          }`}
                        >
                          {summary}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-clay-border px-5 py-4 sm:px-6">
                  <span className="font-mono text-[12px] tabular-nums text-umber-muted">
                    {project.size}
                  </span>
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/projects/${project.id}`}
                      className="rounded-full border border-clay-border px-4 py-2 text-[13px] font-semibold text-umber transition-colors hover:border-terracotta"
                    >
                      Files
                    </Link>
                    <Link
                      href={`/editor/${project.id}`}
                      className="rounded-full bg-terracotta px-4 py-2 text-[13px] font-semibold text-on-terracotta transition-colors hover:bg-terracotta-dark"
                    >
                      2D Editor
                    </Link>
                  </div>
                </footer>
              </article>
            ))}
          </section>
        ) : (
          <section className="rounded-3xl border border-clay-border bg-paper p-8 text-center">
            <h2 className="font-display text-2xl font-bold text-umber">
              No folders found
            </h2>
            <p className="mt-2 text-sm text-umber-muted">
              Try another search or filter.
            </p>
          </section>
        )}
      </div>
    </SitePage>
  );
}
