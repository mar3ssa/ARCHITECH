import { Suspense, type ReactNode } from "react";
import { SiteHeader } from "./site-header";

type SitePageProps = {
  header: ReactNode;
  children: ReactNode;
};

export function SitePage({ header, children }: SitePageProps) {
  return (
    <div className="flex min-h-screen flex-col bg-sand text-umber">
      <header className="px-4 py-4 sm:px-8 sm:py-6">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-6">
          <Suspense
            fallback={
              <div className="h-16 rounded-3xl border border-clay-border bg-paper sm:rounded-full" />
            }
          >
            <SiteHeader />
          </Suspense>
          {header}
        </div>
      </header>
      <main className="flex-1 rounded-t-3xl border-t border-clay-border bg-ground px-4 py-6 sm:px-8 sm:py-8">
        <div className="mx-auto max-w-[1200px]">{children}</div>
      </main>
    </div>
  );
}
