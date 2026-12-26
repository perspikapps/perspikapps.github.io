import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tag } from "@/components/ui/tag";
import heroIllustration from "@/assets/undraw-mobile-user.svg";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    links: [{ rel: "canonical", href: "https://perspikapps.fr/" }],
    meta: [
      { property: "og:url", content: "https://perspikapps.fr/" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Perspikapps",
          url: "https://perspikapps.fr/",
          logo: "https://perspikapps.fr/favicon.svg",
          description:
            "Software development studio building Taskadabra, Deskale and SynoPkgHub, and open-sourcing the deployment tooling behind them.",
          parentOrganization: { "@type": "Organization", name: "Alaudida", url: "https://alaudida.fr" },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Perspikapps",
          url: "https://perspikapps.fr/",
          description:
            "Pragmatic solutions for platforms that ship — Taskadabra, Deskale, SynoPkgHub.",
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: [
            {
              "@type": "SoftwareApplication",
              name: "Taskadabra",
              applicationCategory: "BusinessApplication",
              description: "Human-first, pragmatic workflow management — stop reinventing the wheel.",
              operatingSystem: "Web",
            },
            {
              "@type": "SoftwareApplication",
              name: "Deskale",
              applicationCategory: "DeveloperApplication",
              description: "Sovereign edge-to-private-cloud platform for operational autonomy.",
              operatingSystem: "Linux",
            },
            {
              "@type": "SoftwareApplication",
              name: "SynoPkgHub",
              applicationCategory: "DeveloperApplication",
              description: "GitHub-to-Synology package repository, built with CI/CD in mind.",
              operatingSystem: "Synology DSM",
            },
          ].map((item, i) => ({ "@type": "ListItem", position: i + 1, item })),
        }),
      },
    ],
  }),
});

type Tone = "success" | "info" | "warning";

const platforms: { name: string; desc: string; status: string; tone: Tone }[] = [
  { name: "Taskadabra", desc: "Human-first, pragmatic workflow management — stop reinventing the wheel.", status: "Live", tone: "success" },
  { name: "Deskale", desc: "Sovereign edge-to-private-cloud platform for operational autonomy.", status: "Live", tone: "success" },
  { name: "SynoPkgHub", desc: "GitHub-to-Synology package repository, built with CI/CD in mind.", status: "Beta", tone: "info" },
];

const repos: { name: string; desc: string; tags: string[]; href?: string; source?: string }[] = [
  {
    name: "deKrypt",
    desc: "Encrypt and decrypt SOPS and age secrets in your browser. Nothing is sent, nothing is stored.",
    tags: ["security", "sops", "age"],
    href: "https://perspikapps.github.io/dekrypt/",
    source: "https://github.com/perspikapps/dekrypt",
  },
  { name: "klick-deploy", desc: "One-click deployment CLI for PHP apps.", tags: ["php", "cli"] },
  { name: "laravel-envribbon", desc: "Visible environment ribbon for Laravel apps.", tags: ["laravel", "php"] },
  { name: "php-easy-deployer", desc: "Lightweight zero-downtime PHP deploy scripts.", tags: ["php", "devops"] },
];

function Hero() {
  return (
    <section className="mx-auto flex max-w-[1280px] flex-col-reverse items-center gap-12 px-6 py-20 md:flex-row md:gap-16 md:px-12 md:py-24">
      <div className="flex-1">
        <div className="mb-5">
          <Badge variant="info">Software development studio</Badge>
        </div>
        <h1 className="mb-6 font-display text-2xl leading-tight tracking-tight text-[var(--text-heading)] md:text-4xl">
          Pragmatic solutions for platforms that ship.
        </h1>
        <p className="mb-8 max-w-[480px] text-md text-[var(--text-body)]">
          Perspikapps designs, builds and operates Taskadabra, Deskale and SynoPkgHub — and
          open-sources the deployment tooling that keeps them running.
        </p>
        <div className="flex flex-wrap gap-3.5">
          <Button asChild size="lg">
            <a href="#contact">Talk to us</a>
          </Button>
          <Button asChild variant="secondary" size="lg">
            <a href="#platforms">View platforms</a>
          </Button>
        </div>
      </div>
      <img src={heroIllustration} alt="" className="w-full max-w-[420px] flex-1" />
    </section>
  );
}

function Platforms() {
  return (
    <section id="platforms" className="bg-card">
      <div className="mx-auto max-w-[1280px] px-6 py-16 md:px-12">
        <h2 className="mb-3 font-display text-2xl text-[var(--text-heading)]">Platforms we run</h2>
        <p className="mb-8 max-w-[560px] text-[var(--text-muted)]">
          Three products, one operations discipline. Each one runs on the same deployment
          pipeline we open-source below.
        </p>
        <div className="grid gap-5 md:grid-cols-3">
          {platforms.map((p) => (
            <Card key={p.name} role="article" interactive className="p-6">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="font-display text-lg text-[var(--text-heading)]">{p.name}</h3>
                <Badge variant={p.tone}>{p.status}</Badge>
              </div>
              <p className="text-sm text-[var(--text-muted)]">{p.desc}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function OpenSource() {
  return (
    <section id="open-source">
      <div className="mx-auto max-w-[1280px] px-6 py-16 md:px-12">
        <h2 className="mb-2 font-display text-2xl text-[var(--text-heading)]">Open source</h2>
        <p className="mb-8 max-w-[560px] text-[var(--text-muted)]">
          We publish the internal tools we build to keep our own platforms deploying smoothly.
        </p>
        <div className="grid gap-5 md:grid-cols-2">
          {repos.map((r) => (
            <Card key={r.name} role="article" className="p-6">
              <h3 className="mb-2 font-mono text-md font-semibold text-[var(--text-heading)]">
                {r.name}
              </h3>
              <p className="mb-4 text-sm text-[var(--text-muted)]">{r.desc}</p>
              <div className="flex flex-wrap gap-2">
                {r.tags.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
              {r.href && (
                <div className="mt-4 flex gap-5 text-sm font-semibold text-[var(--text-link)]">
                  <a href={r.href} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                    Open {r.name}
                  </a>
                  <a href={r.source} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                    Source code
                  </a>
                </div>
              )}
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="bg-card">
      <div className="mx-auto max-w-[760px] px-6 py-16 text-center">
        <h2 className="mb-4 font-display text-2xl text-[var(--text-heading)]">About the studio</h2>
        <p className="text-md text-[var(--text-body)]">
          We're a small software studio, part of{" "}
          <a
            href="https://alaudida.fr"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[var(--text-link)] underline-offset-4 hover:underline"
          >
            alaudida.fr
          </a>
          . We build and operate our own platforms, and we ship the deployment tooling that
          keeps them running as open source. No hype, no vaporware — just engineering that
          respects your time.
        </p>
      </div>
    </section>
  );
}

function Contact() {
  const [email, setEmail] = useState("");
  return (
    <section id="contact" className="bg-[var(--navy-800)]">
      <div className="mx-auto max-w-[608px] px-6 py-20 text-center">
        <h2 className="mb-3 font-display text-2xl text-[var(--text-on-brand)]">
          Let's build something.
        </h2>
        <p className="mb-8 text-white/70">
          Tell us about your platform and we'll get back within a day.
        </p>
        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex flex-col gap-3 rounded-lg bg-card p-4 shadow-md sm:flex-row"
        >
          <label htmlFor="contact-email" className="sr-only">
            Email address
          </label>
          <Input
            id="contact-email"
            type="email"
            required
            aria-label="Email address"
            placeholder="you@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Button type="submit">Get in touch</Button>
        </form>
      </div>
    </section>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <Hero />
        <Platforms />
        <OpenSource />
        <About />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}
