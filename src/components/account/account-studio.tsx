import { Icon } from "@/components/ui/icon";
import { SitePage } from "@/components/ui/site-page";

export function AccountStudio() {
  return (
    <SitePage
      header={
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="flex flex-col gap-3">
            <h1 className="font-display text-4xl font-semibold italic leading-none tracking-tight text-umber sm:text-[44px]">
              Account &amp; Studio
            </h1>
            <p className="max-w-2xl text-[15px] leading-relaxed text-umber-muted">
              Manage your private ARCHITECH profile, millimetre drafting defaults,
              and Supabase storage quota.
            </p>
          </div>
          <button
            type="button"
            className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full border border-clay-border bg-paper px-6 font-semibold text-umber transition-colors hover:border-terracotta"
          >
            <Icon name="logout" className="text-[19px]" />
            <span>Log out</span>
          </button>
        </div>
      }
    >
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <div className="flex flex-col gap-6 lg:col-span-7">
          <section className="flex flex-col gap-5 rounded-3xl border border-clay-border bg-paper p-5 sm:p-6">
            <div className="flex items-center gap-4 border-b border-clay-border pb-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-umber font-brand text-[18px] font-bold text-paper">
                TA
              </div>
              <div className="flex flex-col">
                <h2 className="font-display text-[22px] font-bold text-umber">
                  Tunde Adeyemi
                </h2>
                <span className="font-mono text-[12px] text-umber-muted">
                  Lagos · Abuja Studio · UNILAG M.Arch
                </span>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                { id: "acc-name", label: "Full Name", value: "Tunde Adeyemi", type: "text" },
                { id: "acc-email", label: "Email Address", value: "tunde@architech.ng", type: "email" },
                { id: "acc-studio", label: "Studio / School", value: "Lagos · Abuja Studio", type: "text" },
                { id: "acc-units", label: "Drawing Units", value: "Millimetres (mm)", type: "text" },
              ].map((field) => (
                <div key={field.id} className="flex flex-col gap-1.5">
                  <label
                    htmlFor={field.id}
                    className="font-mono text-[11px] uppercase text-umber-muted"
                  >
                    {field.label}
                  </label>
                  <input
                    id={field.id}
                    type={field.type}
                    defaultValue={field.value}
                    readOnly={field.id === "acc-units"}
                    className={`w-full rounded-full border border-clay-border px-4 py-2.5 text-[14px] text-umber focus:border-terracotta focus:ring-1 focus:ring-terracotta ${
                      field.id === "acc-units"
                        ? "bg-sand font-mono text-[13px]"
                        : "bg-ground"
                    }`}
                  />
                </div>
              ))}
            </div>
            <div className="flex justify-end pt-2">
              <button
                type="button"
                className="rounded-full bg-terracotta px-6 py-2.5 text-[14px] font-semibold text-on-terracotta transition-colors hover:bg-terracotta-dark"
              >
                Save profile
              </button>
            </div>
          </section>

          <section className="flex flex-col gap-4 rounded-3xl border border-clay-border bg-paper p-5 sm:p-6">
            <div className="flex items-center justify-between border-b border-clay-border pb-3">
              <h2 className="font-display text-[20px] font-bold text-umber">
                Privacy &amp; Security
              </h2>
              <span className="rounded-full bg-sage-soft px-3 py-1 font-mono text-[11px] font-bold text-sage">
                RLS Enabled
              </span>
            </div>
            <div className="flex items-center justify-between gap-3 rounded-2xl bg-sand px-4 py-3">
              <div className="flex flex-col">
                <span className="text-[14px] font-semibold text-umber">
                  Private Project Storage
                </span>
                <span className="text-[12px] text-umber-muted">
                  Only your authenticated account can access uploaded PDF, SKP,
                  RVT, and IFC files.
                </span>
              </div>
              <Icon
                name="verified_user"
                className="shrink-0 text-[20px] text-sage"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-clay-border pt-2">
              <span className="text-[13px] text-umber-muted">
                Password &amp; active sessions
              </span>
              <button
                type="button"
                className="rounded-full border border-clay-border px-4 py-2 text-[13px] font-semibold text-umber transition-colors hover:border-terracotta"
              >
                Change password
              </button>
            </div>
          </section>
        </div>

        <aside className="flex flex-col gap-6 lg:col-span-5">
          <section className="flex flex-col gap-4 rounded-3xl border border-clay-border bg-paper p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-brand text-[16px] font-bold text-umber">
                Storage Quota
              </h2>
              <span className="font-mono text-[12px] font-bold tabular-nums text-terracotta">
                113.4 / 500 MB
              </span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-sand">
              <div className="h-full w-[22.7%] rounded-full bg-terracotta" />
            </div>
            <div className="flex flex-col gap-2 pt-2">
              {[
                ["PDF & Site Images", "42.1 MB"],
                ["SKP & RVT (Download only)", "38.4 MB"],
                ["IFC Building Models", "28.6 MB"],
                ["2D / 3D JSON Drawings", "4.3 MB"],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between gap-3 text-[13px]">
                  <span className="text-umber-muted">{label}</span>
                  <span className="font-mono font-bold tabular-nums text-umber">
                    {value}
                  </span>
                </div>
              ))}
            </div>
            <p className="border-t border-clay-border pt-2 font-mono text-[11px] text-umber-muted">
              Max upload size: 50 MB per file · Free plan
            </p>
          </section>

          <section className="flex flex-col gap-3 rounded-3xl border border-clay-border bg-paper p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-brand text-[16px] font-bold text-umber">
                Mobile Web &amp; PWA
              </h2>
              <span className="rounded-full bg-sage-soft px-2.5 py-1 font-mono text-[10px] font-bold text-sage">
                Touch Ready
              </span>
            </div>
            <p className="text-[13px] leading-relaxed text-umber-muted">
              Install ARCHITECH from your Android phone browser for quick
              site-visit access to project folders and 2D drawings.
            </p>
            <button
              type="button"
              className="mt-1 w-full rounded-full border border-clay-border bg-sand py-2.5 text-[13px] font-semibold text-umber transition-colors hover:border-terracotta"
            >
              Install PWA Shortcut
            </button>
          </section>
        </aside>
      </div>
    </SitePage>
  );
}
