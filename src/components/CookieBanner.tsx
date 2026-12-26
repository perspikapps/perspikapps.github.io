import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { CONSENT_STORAGE_KEY, loadAnalytics, unloadAnalytics } from "@/lib/analytics";
import { Button } from "@/components/ui/button";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(CONSENT_STORAGE_KEY);
    } catch {
      /* ignore */
    }
    if (!stored) {
      setVisible(true);
      return;
    }
    try {
      const parsed = JSON.parse(stored) as { value?: string };
      if (parsed.value === "accepted") loadAnalytics();
    } catch {
      /* ignore malformed */
    }
  }, []);

  const decide = (value: "accepted" | "refused") => {
    try {
      localStorage.setItem(
        CONSENT_STORAGE_KEY,
        JSON.stringify({ value, date: new Date().toISOString() }),
      );
    } catch {
      /* ignore */
    }
    if (value === "accepted") loadAnalytics();
    else unloadAnalytics();
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Consentement aux cookies"
      className="fixed inset-x-3 bottom-3 z-50 md:inset-x-auto md:right-6 md:bottom-6 md:max-w-md"
    >
      <div className="rounded-lg border border-[var(--border-subtle)] bg-card p-5 shadow-lg">
        <h2 className="text-sm font-semibold text-[var(--text-heading)]">Cookies</h2>
        <p className="mt-2 text-sm text-[var(--text-body)]">
          Nous utilisons des cookies strictement nécessaires au fonctionnement du site, ainsi
          qu'un service de mesure d'audience <strong>Google Analytics</strong> pour comprendre
          l'usage anonyme du site. Ce dernier n'est activé qu'avec votre accord.{" "}
          <Link to="/politique-cookies" className="underline hover:text-[var(--brand-primary)]">
            En savoir plus
          </Link>
          .
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button type="button" size="sm" onClick={() => decide("accepted")}>
            Tout accepter
          </Button>
          <Button type="button" size="sm" variant="secondary" onClick={() => decide("refused")}>
            Refuser
          </Button>
        </div>
      </div>
    </div>
  );
}
