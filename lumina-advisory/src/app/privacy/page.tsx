import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { SITE } from "@/lib/data";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description:
    "How Lumina Advisory handles information shared when you contact us through our website, email, phone, or WhatsApp.",
  alternates: { canonical: "/privacy/" },
  openGraph: {
    title: "Privacy Notice | Lumina Advisory",
    description:
      "How Lumina Advisory handles information shared when you contact us.",
    url: "https://luminalegacy.co.za/privacy/",
  },
};

const sections = [
  {
    title: "Information you share",
    body: "When you contact us, we may receive your name, email address, phone number, and the details you choose to include in your message. Please avoid sending sensitive personal information unless it is needed for your enquiry.",
  },
  {
    title: "How we use it",
    body: "We use enquiry information to respond to you and discuss the services or support you asked about. We do not publish your message as website content.",
  },
  {
    title: "Services used to communicate",
    body: "Email, phone, and WhatsApp are provided by third-party services. If an online message form is enabled in future, submissions will be handled by its form provider. Those providers process information under their own privacy terms. Links to external websites are also governed by their operators’ policies.",
  },
  {
    title: "Your choices",
    body: "You can choose which contact channel to use and what details to share. To ask about information you have sent to Lumina Advisory, or to request that it be corrected or removed where appropriate, contact us at the address below.",
  },
  {
    title: "Questions about privacy?",
    body: "Email us if you have a question about information you have shared with Lumina Advisory. We may update this notice as the website or its contact services change; the latest version will be available on this page.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        headline="Privacy Notice"
        subheading="A clear note on the information you share when you get in touch with Lumina Advisory."
      />

      <section className="lumina-section">
        <div className="lumina-container">
          <div className="mx-auto max-w-3xl">
            <p className="mb-10 text-base leading-relaxed text-white/75 md:text-lg">
              This notice describes the information Lumina Advisory may receive through this website and our contact channels, and how we use it to respond to enquiries.
            </p>

            <div className="divide-y divide-white/10 border-y border-white/10">
              {sections.map((section, index) => (
                <section key={section.title} className="py-7 md:py-9">
                  <p className="mb-3 font-mono text-xs tabular-nums text-[#C8A24C]">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h2 className="mb-3 text-xl font-bold uppercase tracking-[-0.02em] text-white md:text-2xl">
                    {section.title}
                  </h2>
                  <p className="text-base leading-relaxed text-white/70">
                    {section.body}
                    {section.title === "Questions about privacy?" && (
                      <>
                        {" "}
                        <a
                          href={`mailto:${SITE.email}`}
                          className="text-[#D8B96F] underline decoration-[#D8B96F]/40 underline-offset-4 hover:text-white"
                        >
                          {SITE.email}
                        </a>
                      </>
                    )}
                  </p>
                </section>
              ))}
            </div>

            <Link
              href="/contact"
              className="mt-10 inline-flex min-h-11 items-center rounded-full border border-[#C8A24C]/35 px-5 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#D8B96F] transition-colors hover:border-[#C8A24C]/70 hover:bg-[#C8A24C]/10 hover:text-white"
            >
              Back to Contact
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
