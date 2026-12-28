"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "./icon";

const links = [
  { label: "Projects", href: "/dashboard", match: ["/dashboard", "/projects"] },
  {
    label: "2D / 3D Editor",
    href: "/editor/ground-floor-plan-rev-3",
    match: ["/editor"],
  },
  {
    label: "IFC Viewer",
    href: "/viewer/atrium-structural-model",
    match: ["/viewer"],
  },
  { label: "Account", href: "/account", match: ["/account"] },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-clay-border bg-paper px-4 py-3 sm:rounded-full sm:px-6">
      <Link href="/dashboard" className="flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-terracotta text-on-terracotta">
          <svg viewBox="0 0 28 28" className="h-5 w-5" fill="none" aria-hidden="true">
            <path
              d="M6 22V13C6 8.58172 9.58172 5 14 5C18.4183 5 22 8.58172 22 13V22"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M14 5V22"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeDasharray="2.5 2.5"
            />
            <circle cx="14" cy="13" r="2.2" fill="currentColor" />
          </svg>
        </span>
        <span className="flex flex-col">
          <span className="font-brand text-[18px] font-extrabold leading-tight tracking-tight text-umber">
            ARCHITECH
          </span>
          <span className="font-mono text-[11px] uppercase tracking-wider text-umber-muted">
            Lagos · Abuja Studio
          </span>
        </span>
      </Link>

      <nav
        aria-label="Main navigation"
        className="order-3 flex w-full items-center gap-1 overflow-x-auto rounded-full bg-sand p-1 sm:order-none sm:w-auto"
      >
        {links.map((link) => {
          const active =
            link.match.some((match) => pathname.startsWith(match)) ||
            (link.href === "/dashboard" && pathname === "/");
          return (
            <Link
              key={link.label}
              href={link.href}
              aria-current={active ? "page" : undefined}
              className={`whitespace-nowrap rounded-full px-4 py-2 text-[13px] font-semibold transition-colors sm:px-5 sm:text-[14px] ${
                active
                  ? "bg-terracotta text-on-terracotta"
                  : "text-umber-muted hover:text-umber"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>

      <div className="ml-auto flex items-center gap-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-sage-soft px-3 py-1.5 font-mono text-[12px] font-bold text-sage">
          <Icon name="lock" className="text-[15px]" />
          <span>Private</span>
        </span>
        <Link
          href="/account"
          aria-label="Open account"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-umber font-brand text-[14px] font-bold text-paper"
        >
          TA
        </Link>
      </div>
    </div>
  );
}
