import { Link } from "react-router-dom";
import { openPrivacyChoices } from "@/lib/privacyConsent";

import { sections } from "@/data/sections";
import { Wordmark } from "./Header";

const linkGroups = [
  {
    title: "Read CAF",
    links: [
      ...sections.map(({ id, label }) => ({ to: `/sections/${id}`, label })),
      { to: "/articles", label: "Article archive" },
      { to: "/newsletter", label: "Newsletter" },
    ],
  },
  {
    title: "Guides & tools",
    links: [
      { to: "/tools/medicare-medicaid-eligibility-check", label: "Medicare & Medicaid screening" },
      { to: "/start-here", label: "Start Here" },
      { to: "/tools", label: "All Free Tools" },
      { to: "/insurance/medical-bill-review-toolkit", label: "Medical Bill Review" },
      { to: "/medical-bills/financial-assistance", label: "Hospital Financial Assistance" },
      { to: "/products/healthcare-worker-benefits-decision-system", label: "Benefits Decision System" },
      { to: "/open-enrollment", label: "Open Enrollment" },
      { to: "/guides", label: "Quick Guides" },
      { to: "/glossary", label: "Glossary" },
    ],
  },
  {
    title: "Trust",
    links: [
      { to: "/about", label: "About" },
      { to: "/contact", label: "Contact" },
      { to: "/methodology", label: "Sources & Methodology" },
      { to: "/editorial-policy", label: "Editorial Policy" },
      { to: "/disclosures", label: "Disclosures" },
      { to: "/privacy-policy", label: "Privacy Policy" },
      { to: "/terms-of-use", label: "Terms of Use" },
      { to: "/accessibility", label: "Accessibility" },
    ],
  },
];

export const Footer = () => {
  return (
    <footer className="mt-16 border-t-4 border-[#102939] bg-white">
      <div className="container grid gap-10 py-14 md:grid-cols-12">
        <div className="space-y-3 md:col-span-5">
          <Link to="/" className="flex min-w-0 items-center gap-2.5 font-display text-lg font-semibold text-foreground">
            <Wordmark />
          </Link>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Independent, RN-led coverage of the business, money and economics of American healthcare.
          </p>
          <p className="text-xs text-muted-foreground">Written by Andrew Ciccarelli, RN, BSN.</p>
        </div>

        <div className="grid gap-8 sm:grid-cols-3 md:col-span-7">
          {linkGroups.map((group) => (
            <div key={group.title}>
              <h4 className="mb-3 text-sm font-semibold text-foreground">{group.title}</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {group.links.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="transition-smooth hover:text-primary">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container space-y-3 py-6 text-xs text-muted-foreground">
          <p>
            <strong className="text-foreground">Educational only.</strong>{" "}
            CAF provides general information and decision organization, not individualized financial, medical, legal, tax, insurance, billing, employment, or benefits advice.{" "}
            <Link to="/disclosures" className="font-semibold text-primary underline-offset-4 hover:underline">
              Review disclosures and limitations
            </Link>
            .
          </p>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} Community Acquired Finance. All rights reserved.</p>
            <button
              type="button"
              onClick={openPrivacyChoices}
              className="w-fit font-semibold text-primary underline-offset-4 hover:underline"
            >
              Privacy choices
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
