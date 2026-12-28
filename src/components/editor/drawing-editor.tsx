"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/icon";
import { SitePage } from "@/components/ui/site-page";

const tools = [
  { name: "Select", icon: "arrow_selector_tool" },
  { name: "Wall", icon: "wall_art" },
  { name: "Line", icon: "pen_size_2" },
  { name: "Rectangle", icon: "rectangle" },
  { name: "Door", icon: "door_front" },
  { name: "Window", icon: "window" },
  { name: "Tape Measure", icon: "straighten" },
  { name: "Push / Pull", icon: "deployed_code" },
  { name: "Rotate", icon: "rotate_right" },
  { name: "Erase", icon: "ink_eraser" },
];

export function DrawingEditor() {
  const [mode, setMode] = useState<"2d" | "3d">("2d");
  const [activeTool, setActiveTool] = useState("Select");

  return (
    <SitePage
      header={
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-umber-muted">
              M.Arch Thesis Pavilion · Shared 2D / 3D Model
            </span>
            <h1 className="font-display text-3xl font-semibold italic leading-none tracking-tight text-umber sm:text-[38px]">
              Ground Floor Plan — Rev 3
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1 rounded-full border border-clay-border bg-paper p-1">
              <button
                type="button"
                onClick={() => setMode("2d")}
                className={`rounded-full px-4 py-2 text-[13px] font-semibold ${
                  mode === "2d"
                    ? "bg-umber text-paper"
                    : "text-umber-muted hover:text-umber"
                }`}
              >
                2D Plan
              </button>
              <button
                type="button"
                onClick={() => setMode("3d")}
                className={`rounded-full px-4 py-2 text-[13px] font-semibold ${
                  mode === "3d"
                    ? "bg-umber text-paper"
                    : "text-umber-muted hover:text-umber"
                }`}
              >
                3D Orbit
              </button>
            </div>
            <button
              type="button"
              aria-label="Undo last action"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-clay-border bg-paper px-4 text-[13px] font-semibold text-umber transition-colors hover:border-terracotta"
            >
              <Icon name="undo" className="text-[18px]" />
              <span>Undo</span>
            </button>
            <button
              type="button"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-terracotta px-6 text-[13px] font-semibold text-on-terracotta transition-colors hover:bg-terracotta-dark"
            >
              <Icon name="save" className="text-[18px]" />
              <span>Save Drawing</span>
            </button>
          </div>
        </div>
      }
    >
      <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
        <aside
          aria-label="Drawing tools"
          className="flex flex-wrap items-center justify-center gap-1.5 rounded-3xl border border-clay-border bg-paper p-2 lg:col-span-1 lg:flex-col"
        >
          {tools.map((tool) => (
            <button
              key={tool.name}
              type="button"
              title={tool.name}
              aria-label={tool.name}
              aria-pressed={activeTool === tool.name}
              onClick={() => setActiveTool(tool.name)}
              className={`flex h-10 w-10 items-center justify-center rounded-full transition-colors ${
                activeTool === tool.name
                  ? "bg-terracotta text-on-terracotta"
                  : "text-umber hover:bg-sand"
              }`}
            >
              <Icon name={tool.icon} className="text-[19px]" />
            </button>
          ))}
        </aside>

        <section className="flex flex-col overflow-hidden rounded-3xl border border-clay-border bg-paper lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-clay-border bg-sand px-5 py-3">
            <div className="flex items-center gap-3">
              <span className="rounded-full border border-clay-border bg-paper px-3 py-1 font-mono text-[11px] font-bold text-umber">
                Tool: {activeTool}
              </span>
              <span className="font-mono text-[11px] tabular-nums text-umber-muted">
                Grid: 500 mm · Snap: ON
              </span>
            </div>
            <div className="flex items-center gap-2 font-mono text-[11px] tabular-nums text-umber-muted">
              <span>X 4,500 mm · Y 3,000 mm</span>
              <span className="rounded-full border border-clay-border bg-paper px-2.5 py-1 font-bold text-umber">
                100%
              </span>
            </div>
          </div>

          {mode === "2d" ? (
            <div className="relative flex min-h-[460px] flex-1 items-center justify-center bg-paper p-4 sm:p-6">
              <svg
                viewBox="0 0 760 440"
                className="h-full max-h-[440px] w-full"
                role="img"
                aria-label="2D Architectural Floor Plan in millimetres"
              >
                <defs>
                  <pattern
                    id="grid500"
                    width="20"
                    height="20"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 20 0 L 0 0 0 20"
                      fill="none"
                      stroke="#EFE8DC"
                      strokeWidth="1"
                    />
                  </pattern>
                  <pattern
                    id="grid2000"
                    width="80"
                    height="80"
                    patternUnits="userSpaceOnUse"
                  >
                    <rect width="80" height="80" fill="url(#grid500)" />
                    <path
                      d="M 80 0 L 0 0 0 80"
                      fill="none"
                      stroke="#DFD5C5"
                      strokeWidth="1.2"
                    />
                  </pattern>
                </defs>
                <rect width="760" height="440" fill="url(#grid2000)" rx="16" />
                <line x1="120" y1="54" x2="640" y2="54" stroke="#B84A27" strokeWidth="1.5" />
                <line x1="120" y1="46" x2="120" y2="62" stroke="#B84A27" strokeWidth="1.5" />
                <line x1="640" y1="46" x2="640" y2="62" stroke="#B84A27" strokeWidth="1.5" />
                <rect x="330" y="42" width="100" height="22" rx="11" fill="#FFFDF9" stroke="#DFD5C5" />
                <text x="380" y="57" textAnchor="middle" fill="#B84A27" fontFamily="Space Mono, monospace" fontSize="11" fontWeight="700">
                  24,000 mm
                </text>
                <line x1="82" y1="90" x2="82" y2="360" stroke="#5C4F47" strokeWidth="1.5" />
                <line x1="74" y1="90" x2="90" y2="90" stroke="#5C4F47" strokeWidth="1.5" />
                <line x1="74" y1="360" x2="90" y2="360" stroke="#5C4F47" strokeWidth="1.5" />
                <text x="68" y="225" textAnchor="middle" transform="rotate(-90 68 225)" fill="#5C4F47" fontFamily="Space Mono, monospace" fontSize="11" fontWeight="700">
                  16,500 mm
                </text>
                <rect x="120" y="90" width="520" height="270" fill="#EFE8DC" fillOpacity="0.55" />
                <path d="M 120 90 L 640 90 L 640 360 L 420 360 M 340 360 L 120 360 L 120 90" fill="none" stroke="#241C18" strokeWidth="8" strokeLinejoin="round" />
                <line x1="300" y1="90" x2="300" y2="230" stroke="#241C18" strokeWidth="6" />
                <line x1="460" y1="90" x2="460" y2="230" stroke="#241C18" strokeWidth="6" />
                <line x1="120" y1="230" x2="230" y2="230" stroke="#241C18" strokeWidth="6" />
                <line x1="120" y1="90" x2="460" y2="90" stroke="#B84A27" strokeWidth="8" strokeLinecap="round" />
                <line x1="340" y1="360" x2="340" y2="285" stroke="#2F523B" strokeWidth="2.5" />
                <path d="M 340 285 A 75 75 0 0 1 415 360" fill="none" stroke="#2F523B" strokeWidth="1.5" strokeDasharray="4 4" />
                <rect x="170" y="85" width="80" height="10" fill="#DCE8DF" stroke="#2F523B" strokeWidth="1.5" />
                <rect x="500" y="85" width="90" height="10" fill="#DCE8DF" stroke="#2F523B" strokeWidth="1.5" />
                <rect x="332" y="152" width="16" height="16" rx="2" fill="#B84A27" />
                <rect x="412" y="152" width="16" height="16" rx="2" fill="#B84A27" />
                <rect x="332" y="222" width="16" height="16" rx="2" fill="#B84A27" />
                <rect x="412" y="222" width="16" height="16" rx="2" fill="#B84A27" />
                <text x="210" y="160" textAnchor="middle" fill="#241C18" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13" fontWeight="700">
                  STUDIO GALLERY
                </text>
                <text x="380" y="200" textAnchor="middle" fill="#2F523B" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13" fontWeight="700">
                  CENTRAL ATRIUM
                </text>
                <text x="550" y="160" textAnchor="middle" fill="#241C18" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="13" fontWeight="700">
                  CRIT ROOM
                </text>
              </svg>
            </div>
          ) : (
            <div className="relative flex min-h-[460px] flex-1 items-center justify-center bg-sand p-4 sm:p-6">
              <svg
                viewBox="0 0 760 440"
                className="h-full max-h-[440px] w-full"
                role="img"
                aria-label="3D Orbit Representation"
              >
                <rect width="760" height="440" fill="#EFE8DC" rx="16" />
                <polygon points="380,340 160,240 380,140 600,240" fill="#FFFDF9" stroke="#DFD5C5" strokeWidth="2" />
                <polygon points="160,240 160,150 380,50 380,140" fill="#B84A27" fillOpacity="0.88" stroke="#241C18" strokeWidth="2" />
                <polygon points="380,140 380,50 600,150 600,240" fill="#96391C" fillOpacity="0.92" stroke="#241C18" strokeWidth="2" />
                <polygon points="220,210 220,165 260,147 260,192" fill="#DCE8DF" stroke="#2F523B" strokeWidth="2" />
                <text x="380" y="395" textAnchor="middle" fill="#5C4F47" fontFamily="Space Mono, monospace" fontSize="12">
                  Three.js Orbit View · Synchronized from Shared Model Objects
                </text>
              </svg>
            </div>
          )}
        </section>

        <aside className="flex flex-col justify-between gap-5 rounded-3xl border border-clay-border bg-paper p-5 lg:col-span-3">
          <div className="flex flex-col gap-5">
            <div className="flex items-center justify-between border-b border-clay-border pb-3">
              <h2 className="font-brand text-[15px] font-bold text-umber">
                Properties
              </h2>
              <span className="rounded-full bg-sand px-2.5 py-1 font-mono text-[10px] font-bold text-terracotta-dark">
                WALL_01
              </span>
            </div>
            <div className="flex flex-col gap-3">
              {[
                { id: "prop-length", label: "Length (mm)", value: "12,000" },
                { id: "prop-thickness", label: "Thickness (mm)", value: "225" },
                { id: "prop-height", label: "Height (mm)", value: "3,600" },
              ].map((property) => (
                <div key={property.id} className="flex flex-col gap-1">
                  <label
                    htmlFor={property.id}
                    className="font-mono text-[11px] uppercase text-umber-muted"
                  >
                    {property.label}
                  </label>
                  <input
                    id={property.id}
                    type="text"
                    defaultValue={property.value}
                    className="w-full rounded-full border border-clay-border bg-ground px-4 py-2 font-mono text-[13px] tabular-nums text-umber focus:border-terracotta focus:ring-1 focus:ring-terracotta"
                  />
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-2 border-t border-clay-border pt-2">
              <span className="font-mono text-[11px] uppercase text-umber-muted">
                Layers
              </span>
              {["Walls & Columns", "Doors & Windows", "Dimensions (mm)"].map(
                (layer) => (
                  <div
                    key={layer}
                    className="flex items-center justify-between rounded-2xl bg-sand px-3 py-2 text-[13px] font-semibold"
                  >
                    <span>{layer}</span>
                    <span className="font-mono text-[11px] font-bold text-sage">
                      Visible
                    </span>
                  </div>
                ),
              )}
            </div>
          </div>
          <div className="rounded-2xl bg-sage-soft p-3.5 text-[12px] font-medium text-sage">
            2D &amp; 3D views read from the same JSON model. Changes save directly
            to M.Arch Thesis Pavilion.
          </div>
        </aside>
      </div>
    </SitePage>
  );
}
