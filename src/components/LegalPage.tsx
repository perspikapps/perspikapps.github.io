import type { ReactNode } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-[var(--text-body)]">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-6 py-16 md:px-12 md:py-24">
        <h1 className="mb-8 text-2xl font-bold text-[var(--text-heading)] md:text-3xl">{title}</h1>
        <div className="prose prose-slate max-w-none space-y-6 text-sm md:text-base [&_h2]:mt-10 [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-[var(--text-heading)] [&_h3]:mt-6 [&_h3]:text-md [&_h3]:font-bold [&_h3]:text-[var(--text-heading)] [&_a]:text-[var(--text-link)] [&_a]:underline">
          {children}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
