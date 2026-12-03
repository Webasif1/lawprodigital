import Link from "next/link";
import { contact, quickLinks, site, socials } from "@/content/site";
import { services, serviceHref, serviceLabels } from "@/content/services";
import { WhatsAppIcon, WhatsAppLink } from "@/components/whatsapp/WhatsAppLink";
import { Logo } from "@/components/brand/Logo";
import { cityHubHref, cityHubs } from "@/content/city-hubs";
import { getPosts, plainText } from "@/lib/blog";

export function Footer() {
  const year = new Date().getFullYear();
  const linkClass = "text-white/75 transition-colors duration-(--dur-fast) hover:text-gold";
  const latestPosts = [...getPosts()].sort((a, b) => b.updated.localeCompare(a.updated) || a.slug.localeCompare(b.slug)).slice(0, 6);

  return (
    <footer className="on-dark bg-navy-deep text-white">
      <div className="container-x pt-20 pb-10">
        <div className="grid gap-12 border-b border-white/10 pb-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" aria-label={`${site.name} — home`}>
              <Logo tone="dark" tagline />
            </Link>
            <p className="mt-8 max-w-md leading-relaxed text-mist">{site.description}</p>
            {contact.email && (
              <a href={`mailto:${contact.email}`} className="mt-6 inline-block font-display text-xl font-bold tracking-tight text-white hover:text-gold">
                {contact.email}
              </a>
            )}
            {contact.phone && (
              <a href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`} className="mt-2 block text-white/80 hover:text-gold">
                {contact.phone}
              </a>
            )}
            <WhatsAppLink services={serviceLabels} className="mt-2 inline-flex items-center gap-2 text-white/80 hover:text-gold">
              <WhatsAppIcon className="size-4" />
              WhatsApp us
            </WhatsAppLink>
            {contact.offices?.map((o) => (
              <address key={o.label} className="mt-4 text-sm not-italic text-white/60">
                {o.lines.join(", ")}
              </address>
            ))}
          </div>

          <nav aria-label="Services" className="lg:col-span-3">
            <h2 className="eyebrow text-gold">Services</h2>
            <ul className="mt-5 grid gap-3">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={serviceHref(s.slug)} className={linkClass}>
                    {s.navLabel}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/ai-solutions/" className={linkClass}>
                  AI Intake Assistant
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Company" className="lg:col-span-2">
            <h2 className="eyebrow text-gold">Company</h2>
            <ul className="mt-5 grid gap-3">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-2">
            <h2 className="eyebrow text-gold">Start here</h2>
            <p className="mt-5 text-sm leading-relaxed text-mist">
              A 5-minute video audit of how your firm shows up on Google, Maps and ChatGPT.
            </p>
            <Link href={site.primaryCta.href} className="mt-4 inline-flex items-center gap-2 font-semibold text-gold hover:text-gold-soft">
              {site.primaryCta.label} →
            </Link>
            {socials.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-3">
                {socials.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-sm text-white/75 underline-offset-4 hover:text-gold hover:underline">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="grid gap-12 border-b border-white/10 py-12 lg:grid-cols-12">
          <nav aria-label="Law firm SEO by city" className="lg:col-span-5">
            <h2 className="eyebrow text-gold">Law firm SEO by city</h2>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
              {cityHubs.map((h) => (
                <li key={h.slug}>
                  <Link href={cityHubHref(h.slug)} className={linkClass}>
                    {h.kind === "state" ? `${h.name} (statewide)` : `${h.name}, ${h.stateCode}`}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="From the blog" className="lg:col-span-7">
            <h2 className="eyebrow text-gold">From the blog</h2>
            <ul className="mt-5 grid gap-3 text-sm sm:grid-cols-2 sm:gap-x-6">
              {latestPosts.map((p) => (
                <li key={p.slug}>
                  <Link href={p.href} className={linkClass}>
                    {plainText(p.h1)}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/blog/" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-gold hover:text-gold-soft">
              All law firm marketing guides →
            </Link>
          </nav>
        </div>

        <div className="flex flex-col gap-3 pt-8 text-sm text-mist sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <li>
              <Link href="/privacy-policy/" className={linkClass}>
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms/" className={linkClass}>
                Terms of Use
              </Link>
            </li>
            <li className="font-display font-semibold text-white/70">{site.tagline}</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
