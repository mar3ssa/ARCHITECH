"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/icon";
import { SitePage } from "@/components/ui/site-page";

const entities = [
  {
    id: "column",
    label: "IfcColumn (12)",
    name: "IfcColumn · Arch Pier C4",
    material: "Laterite Concrete",
    section: "450 × 450 mm",
    height: "4,200 mm",
    baseLevel: "+0.000 m",
    globalId: "2O2Fr$t4X7Zf8NOew3FLOH",
  },
  {
    id: "wall",
    label: "IfcWallStandardCase (18)",
    name: "IfcWallStandardCase · Laterite Core",
    material: "Laterite Block",
    section: "225 mm",
    height: "3,600 mm",
    baseLevel: "+0.000 m",
    globalId: "3P3Gs$u5Y7Zg9NOew3FMPH",
  },
  {
    id: "slab",
    label: "IfcSlab (3)",
    name: "IfcSlab · Ground Plinth",
    material: "Concrete",
    section: "150 mm",
    height: "150 mm",
    baseLevel: "-0.150 m",
    globalId: "4Q4Ht$v6Z8Ah0NPfx4GNQI",
  },
  {
    id: "window",
    label: "IfcWindow (14)",
    name: "IfcWindow · Clerestory Louver",
    material: "Timber & Glass",
    section: "900 × 1,200 mm",
    height: "1,200 mm",
    baseLevel: "+2.400 m",
    globalId: "5R5Iu$w7A9Bi1OQgy5HOVJ",
  },
];

const viewportModes = ["Orbit", "Pan", "Measure (mm)"];

export function IfcViewer() {
  const [selectedId, setSelectedId] = useState("column");
  const [viewportMode, setViewportMode] = useState("Orbit");
  const selected =
    entities.find((entity) => entity.id === selectedId) ?? entities[0];

  return (
    <SitePage
      header={
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-umber-muted">
              M.Arch Thesis Pavilion · That Open Engine · Schema IFC4
            </span>
            <h1 className="font-display text-3xl font-semibold italic leading-none tracking-tight text-umber sm:text-[38px]">
              Atrium_Structural_Model.ifc
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-clay-border bg-paper px-5 text-[13px] font-semibold text-umber transition-colors hover:border-terracotta"
            >
              <Icon name="center_focus_strong" className="text-[18px]" />
              <span>Reset Camera</span>
            </button>
            <button
              type="button"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-clay-border bg-paper px-5 text-[13px] font-semibold text-umber transition-colors hover:border-terracotta"
            >
              <Icon name="content_cut" className="text-[18px]" />
              <span>Section Cut</span>
            </button>
            <button
              type="button"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-terracotta px-6 text-[13px] font-semibold text-on-terracotta transition-colors hover:bg-terracotta-dark"
            >
              <Icon name="download" className="text-[18px]" />
              <span>Download .IFC</span>
            </button>
          </div>
        </div>
      }
    >
      <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
        <aside className="flex flex-col gap-4 rounded-3xl border border-clay-border bg-paper p-5 lg:col-span-3">
          <div className="flex items-center justify-between border-b border-clay-border pb-3">
            <h2 className="font-brand text-[15px] font-bold text-umber">
              Model Tree
            </h2>
            <span className="rounded-full bg-sage-soft px-2.5 py-1 font-mono text-[10px] font-bold text-sage">
              47 entities
            </span>
          </div>
          <div className="flex flex-col gap-2 text-[13px]">
            <div className="flex items-center justify-between rounded-2xl bg-sand px-3 py-2 font-semibold text-umber">
              <span>IfcBuilding · Pavilion</span>
              <Icon name="expand_more" className="text-[16px] text-umber-muted" />
            </div>
            <div className="flex flex-col gap-1.5 pl-3">
              {entities.map((entity) => (
                <button
                  key={entity.id}
                  type="button"
                  onClick={() => setSelectedId(entity.id)}
                  className={`flex w-full items-center justify-between rounded-2xl px-3 py-2 text-left font-semibold transition-colors ${
                    selectedId === entity.id
                      ? "bg-terracotta text-on-terracotta"
                      : "text-umber hover:bg-sand"
                  }`}
                >
                  <span>{entity.label}</span>
                  <Icon
                    name="visibility"
                    className={`text-[16px] ${
                      selectedId === entity.id ? "" : "text-umber-muted"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
        </aside>

        <section className="flex flex-col overflow-hidden rounded-3xl border border-clay-border bg-paper lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-clay-border bg-sand px-5 py-3">
            <div className="flex flex-wrap items-center gap-2">
              {viewportModes.map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setViewportMode(mode)}
                  className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                    viewportMode === mode
                      ? "bg-umber text-paper"
                      : "border border-clay-border bg-paper text-umber"
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
            <span className="font-mono text-[11px] tabular-nums text-umber-muted">
              14.2 MB · Loaded
            </span>
          </div>
          <div className="relative flex min-h-[440px] flex-1 items-center justify-center bg-ground p-4 sm:p-6">
            <svg
              viewBox="0 0 600 420"
              className="h-full max-h-[420px] w-full"
              role="img"
              aria-label="3D IFC Structural Model"
            >
              <rect width="600" height="420" fill="#F2ECE1" rx="16" />
              <polygon points="300,350 90,255 300,160 510,255" fill="#EFE8DC" stroke="#DFD5C5" strokeWidth="2" />
              <polygon points="90,255 90,272 300,367 300,350" fill="#DFD5C5" stroke="#5C4F47" strokeWidth="1.2" />
              <polygon points="300,350 300,367 510,272 510,255" fill="#DFD5C5" stroke="#5C4F47" strokeWidth="1.2" />
              <rect x="175" y="165" width="18" height="90" fill="#B84A27" stroke="#241C18" strokeWidth="1.5" />
              <rect x="245" y="135" width="18" height="90" fill="#B84A27" stroke="#241C18" strokeWidth="1.5" />
              <rect x="335" y="135" width="18" height="90" fill="#96391C" stroke="#241C18" strokeWidth="1.5" />
              <rect x="405" y="165" width="18" height="90" fill="#96391C" stroke="#241C18" strokeWidth="1.5" />
              <polygon points="300,190 140,120 300,50 460,120" fill="#FFFDF9" stroke="#241C18" strokeWidth="2" />
              <polygon points="140,120 140,136 300,206 300,190" fill="#EFE8DC" stroke="#241C18" strokeWidth="1.5" />
              <polygon points="300,190 300,206 460,136 460,120" fill="#DFD5C5" stroke="#241C18" strokeWidth="1.5" />
              <circle cx="254" cy="180" r="24" fill="none" stroke="#2F523B" strokeWidth="2" strokeDasharray="4 3" />
              <line x1="40" y1="388" x2="160" y2="388" stroke="#241C18" strokeWidth="2" />
              <line x1="40" y1="382" x2="40" y2="394" stroke="#241C18" strokeWidth="2" />
              <line x1="160" y1="382" x2="160" y2="394" stroke="#241C18" strokeWidth="2" />
              <text x="100" y="380" textAnchor="middle" fill="#241C18" fontFamily="Space Mono, monospace" fontSize="11" fontWeight="700">
                5,000 mm
              </text>
            </svg>
          </div>
        </section>

        <aside className="flex flex-col gap-4 rounded-3xl border border-clay-border bg-paper p-5 lg:col-span-3">
          <div className="flex items-center justify-between border-b border-clay-border pb-3">
            <h2 className="font-brand text-[15px] font-bold text-umber">
              IFC Properties
            </h2>
            <span className="rounded-full bg-sand px-2.5 py-1 font-mono text-[10px] font-bold text-terracotta-dark">
              Selected
            </span>
          </div>
          <div className="flex flex-col gap-3">
            <div>
              <span className="font-mono text-[10px] uppercase text-umber-muted">
                Entity
              </span>
              <p className="mt-0.5 text-[14px] font-semibold text-umber">
                {selected.name}
              </p>
            </div>
            <div className="flex flex-col gap-2 rounded-2xl bg-sand p-3">
              {[
                ["Material", selected.material],
                ["Section", selected.section],
                ["Height", selected.height],
                ["Base Level", selected.baseLevel],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between gap-3 text-[12px]">
                  <span className="text-umber-muted">{label}</span>
                  <span className="font-mono font-semibold text-umber tabular-nums">
                    {value}
                  </span>
                </div>
              ))}
            </div>
            <div>
              <span className="font-mono text-[10px] uppercase text-umber-muted">
                GlobalId
              </span>
              <p className="mt-0.5 break-all font-mono text-[11px] text-umber-muted">
                {selected.globalId}
              </p>
            </div>
          </div>
        </aside>
      </div>
    </SitePage>
  );
}
