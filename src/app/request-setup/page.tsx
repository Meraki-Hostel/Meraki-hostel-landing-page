import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { getContact } from "@/config/brand";
import { content } from "@/config/site-content";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

export const metadata = pageMetadata({
  title: "Request setup",
  description:
    "Email us a few details about your hostel or PG. We reply within 24 hours with your price and next steps. No payment is taken on this site.",
  path: "/request-setup",
});

/** No form and no payment: an email to the team with the details they need.
 * Old plan-purchase links redirect here (next.config.ts). */
export default function RequestSetupPage() {
  const { email } = getContact();
  const { requestSetup } = content;
  const mailto = `mailto:${email}?subject=${encodeURIComponent(
    requestSetup.emailSubject,
  )}&body=${encodeURIComponent(
    [
      requestSetup.emailIntro,
      "",
      ...requestSetup.details.map((detail) => `${detail}: `),
    ].join("\r\n"),
  )}`;

  return (
    <div className="pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="container-page max-w-4xl mx-auto">
        <h1 className="font-heading text-h1 font-medium tracking-tight text-espresso leading-[1.1]">
          {requestSetup.title}
        </h1>
        <p className="mt-4 max-w-2xl font-body text-lead text-bark leading-relaxed">
          {requestSetup.lead}
        </p>

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-12">
          <section
            aria-labelledby="setup-email-heading"
            className="card bg-cream p-6 shadow-card md:p-8 lg:col-span-7"
          >
            <h2
              id="setup-email-heading"
              className="font-heading text-h3 font-medium text-espresso"
            >
              {requestSetup.detailsTitle}
            </h2>
            <ul className="mt-5 space-y-3 font-body text-body text-bark">
              {requestSetup.details.map((detail) => (
                <li key={detail} className="flex items-start gap-3">
                  <Icon
                    name="check"
                    size={16}
                    className="mt-1 flex-none text-moss"
                  />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>

            <ButtonLink
              href={mailto}
              variant="primary"
              size="lg"
              className="mt-8 w-full justify-center font-medium"
            >
              <Icon name="mail" size={18} />
              <span>{requestSetup.emailButton}</span>
            </ButtonLink>
            <p className="mt-4 font-body text-small text-dust">
              {requestSetup.emailFallback}{" "}
              <a
                href={`mailto:${email}`}
                className="font-medium text-clay-600 underline"
              >
                {email}
              </a>
              . We use what you send only as described in our{" "}
              <Link
                href="/privacy"
                className="font-medium text-clay-600 underline"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </section>

          <section
            aria-labelledby="setup-next-heading"
            className="lg:col-span-5"
          >
            <h2
              id="setup-next-heading"
              className="font-heading text-h3 font-medium text-espresso"
            >
              What happens next
            </h2>
            <ol className="mt-5 space-y-6">
              {requestSetup.steps.map((step, index) => (
                <li key={step.title} className="flex items-start gap-4">
                  <span className="flex size-9 flex-none items-center justify-center rounded-btn bg-clay-100 font-heading text-body font-medium text-clay-600">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-body text-body font-semibold text-espresso">
                      {step.title}
                    </h3>
                    <p className="mt-1 font-body text-small text-bark leading-relaxed">
                      {step.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </div>
  );
}
