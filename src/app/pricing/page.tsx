import { pageMetadata } from "@/lib/metadata";
import { content } from "@/config/site-content";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

export const metadata = pageMetadata({
  title: "Pricing",
  description:
    "One plan for hostels and PGs across India, with every feature included. Contact us for pricing and we reply within 24 hours.",
  path: "/pricing",
});

export default function PricingPage() {
  const { pricing, features } = content;

  return (
    <div className="pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="container-page">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="font-heading text-h1 font-medium tracking-tight text-espresso leading-[1.1]">
            {pricing.title}
          </h1>
          <p className="mt-4 font-body text-lead text-bark leading-relaxed">
            {pricing.lead}
          </p>
        </div>

        <section
          aria-labelledby="plan-heading"
          className="card mx-auto mt-12 max-w-5xl bg-cream p-6 shadow-card md:p-10"
        >
          <div className="flex flex-col gap-6 border-b border-line pb-8 md:flex-row md:items-center md:justify-between">
            <div>
              <h2
                id="plan-heading"
                className="font-heading text-h2 font-medium text-espresso"
              >
                {pricing.priceLabel}
              </h2>
              <p className="mt-2 font-body text-body text-dust">
                {pricing.priceNote}
              </p>
            </div>
            <div className="flex flex-none flex-col gap-3 sm:flex-row">
              <ButtonLink
                href={pricing.cta.href}
                variant="primary"
                size="lg"
                className="justify-center font-medium"
              >
                {pricing.cta.label}
              </ButtonLink>
              <ButtonLink
                href="/contact"
                variant="outline"
                size="lg"
                className="justify-center font-medium"
              >
                Talk to us
              </ButtonLink>
            </div>
          </div>

          <h3 className="mt-8 font-heading text-h3 font-medium text-espresso">
            {pricing.includedTitle}
          </h3>
          {/* Read from the homepage feature list, so the two can't disagree. */}
          <div className="mt-6 grid gap-8 md:grid-cols-3">
            {features.groups.map((group) => (
              <div key={group.id}>
                <h4 className="font-body text-body font-semibold text-espresso">
                  {group.title}
                </h4>
                <ul className="mt-3 space-y-2.5 font-body text-body text-bark">
                  {group.cards
                    .filter((card) => card.id !== "online-rent")
                    .map((card) => (
                      <li key={card.id} className="flex items-start gap-2.5">
                        <Icon
                          name="check"
                          size={16}
                          className="mt-1 flex-none text-moss"
                        />
                        <span>{card.title}</span>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="mt-8 font-body text-small text-bark">
            {pricing.alsoIncluded}
          </p>
          <p className="mt-6 rounded-btn border border-line bg-sand/40 p-4 font-body text-small text-bark">
            {pricing.onlineRentNote}
          </p>
        </section>

        <p className="mx-auto mt-8 max-w-2xl text-center font-body text-body text-dust">
          {pricing.setupNote}
        </p>
      </div>
    </div>
  );
}
