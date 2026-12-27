import { content } from "@/config/site-content";
import { ButtonLink } from "@/components/ui/Button";

/** Homepage pricing summary: one plan, no price shown, one CTA to request setup. */
export function PricingTeaser() {
  const { pricing } = content;

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-teaser-heading"
      className="py-16 md:py-24 bg-canvas-sand/30 border-b border-line"
    >
      <div className="container-page">
        <div className="card mx-auto flex max-w-5xl flex-col gap-8 bg-cream p-6 shadow-card md:flex-row md:items-center md:justify-between md:p-10">
          <div className="max-w-xl">
            <h2
              id="pricing-teaser-heading"
              className="font-heading text-h2 font-medium tracking-tight text-espresso"
            >
              {pricing.title}
            </h2>
            <p className="mt-3 font-body text-lead text-bark leading-relaxed">
              {pricing.priceLabel}. {pricing.priceNote}
            </p>
          </div>
          <div className="flex flex-none flex-col gap-3">
            <ButtonLink
              href={pricing.cta.href}
              variant="primary"
              size="lg"
              className="justify-center font-medium"
            >
              {pricing.cta.label}
            </ButtonLink>
            <ButtonLink
              href="/pricing"
              variant="outline"
              size="lg"
              className="justify-center font-medium"
            >
              See what&rsquo;s included
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
