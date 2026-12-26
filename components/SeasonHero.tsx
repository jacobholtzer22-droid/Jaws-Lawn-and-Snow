import Link from "next/link";
import { Phone, Star } from "lucide-react";
import { site } from "@/site.config";
import ImagePlaceholder from "./ImagePlaceholder";
import PhoneLink from "./PhoneLink";

/**
 * Hero — a single static hero. (The summer/winter season switch was removed per
 * the client; the year-round story now lives in the "Two seasons" band below.)
 */
export default function SeasonHero() {
  const { hero, business, trust } = site;
  const active = hero.seasons[hero.defaultSeason];
  const heroImage = site.images[active.imageKey];
  const quickLinks = hero.quickLinks.slugs.flatMap((slug) =>
    site.serviceCategories.filter((c) => c.slug === slug),
  );

  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-pine"
    >
      {/* Full-bleed hero photo + legibility scrim (weighted to the bottom-left). */}
      <div className="absolute inset-0 -z-10">
        <ImagePlaceholder image={heroImage} sizes="100vw" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-loam/95 via-loam/45 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-loam/55 via-transparent to-transparent" />
      </div>

      <div className="container-page w-full pb-16 pt-28 sm:pb-24">
        {/* Copy stack enters in a short stagger (CSS load animation, disabled
         * under reduced-motion). The hero photo above is un-animated + priority,
         * so it stays the LCP and first paint is not delayed. */}
        <div className="max-w-2xl">
          <p
            className="eyebrow mb-5 text-birch animate-fade-up"
            style={{ animationDelay: "40ms" }}
          >
            {active.eyebrow}
          </p>

          <h1
            className="h-display text-4xl text-birch animate-fade-up sm:text-6xl lg:text-7xl"
            style={{ animationDelay: "120ms" }}
          >
            {active.headline.split("\n").map((line, i) => (
              <span key={i} className="block">
                {line}
              </span>
            ))}
          </h1>

          <p
            className="mt-6 max-w-xl text-base text-birch/85 animate-fade-up sm:text-lg"
            style={{ animationDelay: "200ms" }}
          >
            {active.sub}
          </p>

          <div
            className="mt-9 flex flex-col gap-3 animate-fade-up sm:flex-row sm:items-center"
            style={{ animationDelay: "280ms" }}
          >
            <Link href={site.cta.href} className="btn-primary px-7 py-4 text-base">
              {active.primaryCta}
            </Link>
            <PhoneLink
              href={business.phoneHref}
              className="btn-ghost px-7 py-4 text-base"
              aria-label={`Call ${business.name} at ${business.phoneDisplay}`}
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {business.phoneDisplay}
            </PhoneLink>
          </div>

          {/* Quick links to the most-asked-for service pages */}
          <nav
            aria-label={hero.quickLinks.label}
            className="mt-8 animate-fade-up"
            style={{ animationDelay: "320ms" }}
          >
            <p className="text-sm font-semibold text-birch/85">
              {hero.quickLinks.label}
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
              {quickLinks.map(({ slug, label, icon: Icon }) => (
                <li key={slug}>
                  <Link
                    href={`/services/${slug}`}
                    className="btn min-h-[44px] w-full border border-birch/30 bg-loam/50 px-3 py-2.5 text-birch hover:border-birch/70 hover:bg-loam/70 sm:px-4"
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Trust strip */}
          <div
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-birch/75 animate-fade-up"
            style={{ animationDelay: "360ms" }}
          >
            {trust.rating != null && (
              /* The rating links straight to the Google listing — people tap a
                 star rating expecting to see the reviews behind it. */
              <a
                href={site.reviews.reviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-birch underline decoration-sap decoration-2 underline-offset-4 transition-colors hover:text-sap"
                aria-label={`${trust.rating.toFixed(1)} out of 5 on ${trust.ratingSource} — read the reviews`}
              >
                <span className="flex" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-marigold text-marigold"
                    />
                  ))}
                </span>
                {trust.rating.toFixed(1)} on {trust.ratingSource}
              </a>
            )}
            {trust.points.map((p) => (
              <span key={p} className="inline-flex items-center gap-2">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-sap"
                  aria-hidden="true"
                />
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
