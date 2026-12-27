import Image from "next/image";
import { appScreens } from "@/config/images";
import { content } from "@/config/site-content";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

/**
 * Homepage Hero Section
 * - Confident headline naming real pain (manual rent tracking, zero property visibility) + resolution
 * - Primary CTA "Request setup" -> /request-setup
 * - Secondary link "See how it works" -> #how-it-works
 * - Real app screenshots, captioned as test data
 * - Page-load staggered entrance animation (ease cubic-bezier(0.2, 0.8, 0.2, 1), up to 450ms)
 * - Pure design-system tokens (no raw hex codes, rename-safe via brand.name)
 */
export function Hero() {
  const { hero } = content;

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24 bg-canvas"
    >
      <div className="container-page">
        {/* Content Column */}
        <div className="mx-auto max-w-5xl text-center">
          {/* Eyebrow badge (Stagger 1) */}
          <div className="hero-stagger-1 flex justify-center">
            <span className="inline-flex items-center gap-2 rounded-tag bg-clay-100 px-3.5 py-1.5 font-body text-caption font-semibold uppercase tracking-wider text-clay-600 shadow-xs">
              <span className="size-2 rounded-full bg-clay-600" />
              {hero.badge}
            </span>
          </div>

          {/* Main Headline (Stagger 2) */}
          <h1
            id="hero-heading"
            className="hero-stagger-2 mt-6 font-heading text-h1 font-medium tracking-tight text-espresso leading-[1.15]"
          >
            {hero.headlineProblem}
            <span className="mt-1 block text-clay-600">
              {hero.headlineResolution}
            </span>
          </h1>

          {/* Subhead (Stagger 3) */}
          <p className="hero-stagger-3 mx-auto mt-6 max-w-2xl font-body text-lead text-bark leading-relaxed">
            {hero.lead}
          </p>

          {/* Action CTAs (Stagger 4) */}
          <div className="hero-stagger-4 mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <ButtonLink
              href={hero.primaryCta.href}
              variant="primary"
              size="lg"
              className="w-full sm:w-auto font-medium"
            >
              {hero.primaryCta.label}
            </ButtonLink>
            <ButtonLink
              href={hero.secondaryCta.href}
              variant="outline"
              size="lg"
              className="w-full sm:w-auto font-medium"
            >
              {hero.secondaryCta.label}
            </ButtonLink>
          </div>

          {/* Trust points */}
          <div className="hero-stagger-4 mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-body text-small text-dust">
            <span className="inline-flex items-center gap-1.5">
              <Icon name="check" size={14} className="text-moss" />
              Assisted Team Onboarding
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Icon name="check" size={14} className="text-moss" />
              Tailored for PG & Hostel Owners
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Icon name="check" size={14} className="text-moss" />
              No Self-Serve Confusion
            </span>
          </div>
        </div>

        {/* Real app screens with test data; every resident name is masked (Stagger 5) */}
        <figure className="hero-stagger-5 mx-auto mt-12 max-w-5xl md:mt-16">
          <div className="overflow-hidden rounded-card border border-line bg-canvas shadow-dropdown">
            <Image
              src={appScreens.rooms.src}
              alt={appScreens.rooms.alt}
              sizes="(min-width: 64rem) 64rem, 100vw"
              className="hidden h-auto w-full sm:block"
            />
            <Image
              src={appScreens.roomsPhone.src}
              alt={appScreens.roomsPhone.alt}
              sizes="100vw"
              className="h-auto w-full sm:hidden"
            />
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {[appScreens.payments, appScreens.complaints].map((screen) => (
              <div
                key={screen.alt}
                className="overflow-hidden rounded-card border border-line bg-canvas p-2 shadow-card"
              >
                <Image
                  src={screen.src}
                  alt={screen.alt}
                  sizes="(min-width: 64rem) 31rem, (min-width: 40rem) 50vw, 100vw"
                  className="h-auto w-full"
                />
              </div>
            ))}
          </div>
          <figcaption className="mt-4 text-center font-body text-small text-dust">
            {hero.previewCaption}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
