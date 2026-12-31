import Link from "next/link";
import Image from "next/image";

/**
 * ZoikoSuite site footer.
 * Implemented from Figma "Updated Footer" (node 2091:757).
 *
 * Palette:
 *  - Dark surface:        #081F2F
 *  - Headquarters surface:#11374C
 *  - Top gold rule:       #C4A356
 *  - HQ gold rule:        #9E9774
 *  - Gold accent / CTA:   #CFA855 / #CCA347
 *  - Section divider:     #2E4757
 *  - HQ column divider:   #3B6074
 */

// ---------------------------------------------------------------------------
// Content
// ---------------------------------------------------------------------------

type FooterLink = { label: string; href: string };
type FooterColumn = { title: string; links: FooterLink[] };

const NAV_ROW_ONE: FooterColumn[] = [
  {
    title: "Platform",
    links: [
      { label: "Platform overview", href: "/platform-overview" },
      { label: "How ZoikoSuite works", href: "/how-it-works" },
      {
        label: "Governed business operations",
        href: "/governed-business-operations",
      },
      { label: "Operating intelligence", href: "/operating-intelligence" },
      { label: "Why ZoikoSuite is not an ERP", href: "/not-an-erp" },
      { label: "Platform tour", href: "/platform-tour" },
      { label: "Governance platform", href: "/governance-platform" },
      { label: "Platform foundation", href: "/platform-foundation" },
      { label: "Deployment options", href: "/deployment-options" },
      { label: "Migration & shadow mode", href: "/migration-shadow-mode" },
      { label: "Product roadmap", href: "/product-roadmap" },
      { label: "Integrations & APIs", href: "/platform-foundation" },
    ],
  },
  {
    title: "Products",
    links: [
      { label: "All products & core modules", href: "/core-modules" },
      { label: "Accounting & general ledger", href: "/core-modules" },
      { label: "Accounts payable", href: "/core-modules" },
      { label: "Accounts receivable", href: "/core-modules" },
      { label: "Treasury & cash management", href: "/core-modules" },
      { label: "Tax management", href: "/tax-ladder" },
      { label: "Payroll", href: "/workforce-and-payroll" },
      { label: "Human resources", href: "/workforce-and-payroll" },
      { label: "Contracts & legal operations", href: "/core-modules" },
      {
        label: "Procurement & commercial operations",
        href: "/core-modules",
      },
      { label: "Compliance & obligations", href: "/compliance-ladder" },
      { label: "Evidence & audit", href: "/evidence-architecture" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "All solutions", href: "/solutions" },
      { label: "Leadership teams", href: "/leadership-teams" },
      { label: "CFOs", href: "/cfos" },
      { label: "General counsel", href: "/general-counsel" },
      { label: "Workforce leaders", href: "/chro" },
      { label: "Technology leaders", href: "/cio" },
      {
        label: "Critical business challenges",
        href: "/solve-critical-challenges",
      },
      { label: "Modernize operations", href: "/modernize-operations" },
      { label: "Organization types", href: "/organization-type" },
      { label: "Cross-border expansion", href: "/expansion" },
      { label: "Executive resources", href: "/executive-resources" },
      { label: "Solution brief", href: "/solution-brief" },
    ],
  },
  {
    title: "Industries",
    links: [
      { label: "Financial services", href: "/financial-service" },
      { label: "Banking", href: "/banking" },
      { label: "Insurance", href: "/insurance" },
      { label: "Healthcare", href: "/healthcare" },
      { label: "Telecommunications & MVNOs", href: "/telecom-mvno" },
      { label: "Manufacturing", href: "/manufacturing" },
      { label: "Energy & utilities", href: "/energy-utilities" },
      { label: "Retail & commerce", href: "/retail-commerce" },
      {
        label: "Government & public sector",
        href: "/government-public-sector",
      },
      { label: "All industries", href: "/all-industries" },
      { label: "Industry solutions", href: "/industry-solutions" },
    ],
  },
];

const NAV_ROW_TWO: FooterColumn[] = [
  {
    title: "Trust Center",
    links: [
      { label: "Trust Center", href: "/trust-center" },
      { label: "Security overview", href: "/security-overview" },
      { label: "Compliance overview", href: "/compliance-overview" },
      { label: "Data residency", href: "/data-residency" },
      { label: "Privacy architecture", href: "/privacy-architecture" },
      { label: "Evidence architecture", href: "/evidence-architecture" },
      { label: "Responsible AI", href: "/responsible-ai" },
      { label: "Accessibility", href: "/accessibility" },
      { label: "Certifications & assurance", href: "/certifications" },
      { label: "Policies", href: "/trust/policies" },
      { label: "System status", href: "/trust-system-status" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Resource center", href: "/resources-center" },
      { label: "Executive briefs", href: "/executive-briefs" },
      { label: "Documentation", href: "/documentation" },
      { label: "Knowledge base", href: "/knowledge-base" },
      { label: "Training academy", href: "/training-academy" },
      { label: "Webinars & events", href: "/webinars-events" },
      { label: "Case studies", href: "/case-studies" },
      { label: "Customer stories", href: "/customer-stories" },
      { label: "Blog & insights", href: "/blog-insights" },
      { label: "Templates & tools", href: "/templates-tools" },
    ],
  },
  {
    title: "Company & partners",
    links: [
      { label: "About ZoikoSuite", href: "/about" },
      { label: "Founder\u2019s vision", href: "/founders-vision" },
      { label: "Leadership", href: "/leadership" },
      { label: "Partners", href: "/partners" },
      { label: "Careers", href: "/careers" },
      { label: "Newsroom", href: "/newsroom" },
      { label: "Zoiko Tech", href: "/zoiko-tech" },
      { label: "Zoiko Group", href: "/zoiko-group" },
      { label: "Investor relations", href: "/investor-relations" },
      { label: "Sustainability", href: "/sustainability" },
    ],
  },
  {
    title: "Support & sales",
    links: [
      { label: "Pricing", href: "/pricing" },
      { label: "Book demo", href: "/book-demo" },
      { label: "Sign in", href: "/sign-in" },
      { label: "Support center", href: "/support-center" },
      { label: "Enterprise sales", href: "/enterprise-sales" },
      { label: "Corporate inquiries", href: "/corporate-enquiries" },
      { label: "Media inquiries", href: "/media-enquiries" },
      { label: "Partner inquiries", href: "/partner-enquiries" },
      {
        label: "European enterprise sales",
        href: "/european-enterprise-sales",
      },
      {
        label: "UK & European partnerships",
        href: "/uk-european-partnerships",
      },
      { label: "Regional support", href: "/regional-support" },
      { label: "Privacy & data protection", href: "/privacy-data-protection" },
    ],
  },
];

const SOCIAL_LINKS: (FooterLink & { external?: boolean })[] = [
  { label: "LinkedIn", href: "https://linkedin.com/", external: true },
  { label: "X", href: "https://twitter.com/", external: true },
  { label: "YouTube", href: "https://youtube.com/", external: true },
  { label: "GitHub", href: "https://github.com/", external: true },
  { label: "RSS", href: "/blog-insights" },
];

type Headquarters = {
  title: string;
  lines: string[];
};

const HEADQUARTERS: Headquarters[] = [
  {
    title: "Global Headquarters",
    lines: [
      "1401 21st Street, Suite R",
      "Sacramento, CA 95811",
      "United States",
    ],
  },
  {
    title: "European Headquarters",
    lines: [
      "167\u2013169 Great Portland Street",
      "5th Floor, London W1W 5PF",
      "United Kingdom",
    ],
  },
  {
    title: "Pan-African Headquarters",
    lines: [
      "9th Floor, 5th Street, Sandhurst",
      "Sandton, Johannesburg, Gauteng 2196",
      "South Africa",
    ],
  },
  {
    title: "Pan-Asian Headquarters",
    lines: [
      "17, 2nd Floor, 7th Main Road, II Stage",
      "Hoysala Nagar, Indiranagar, Bengaluru",
      "North",
      "Bengaluru, Karnataka 560038",
      "India",
    ],
  },
];

const TERMS_LINKS_ROW_1: FooterLink[] = [
  { label: "Terms of Service", href: "/terms-of-service" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Cookie Policy", href: "/cookie-policy" },
  { label: "Cookie Preferences", href: "/cookie-preferences" },
];

const TERMS_LINKS_ROW_2: FooterLink[] = [
  { label: "Data Processing Agreement", href: "/dpa" },
  { label: "Subprocessor List", href: "/subprocessor-list" },
  { label: "Acceptable Use Policy", href: "/acceptable-use-policy" },
  { label: "Accessibility Statement", href: "/accessibility-statement" },
];

const GOVERNANCE_LINKS: FooterLink[] = [
  { label: "Responsible AI", href: "/responsible-ai" },
  { label: "Security Disclosure", href: "/security-disclosure" },
  { label: "Legal Notices", href: "/legal-notices" },
  { label: "Trademark Guidelines", href: "/trademark-guidelines" },
  { label: "Licenses", href: "/licenses" },
  { label: "Modern Slavery Statement", href: "/modern-slavery-statement" },
  {
    label: "Whistleblowing & Ethics Reporting",
    href: "/whistleblowing-ethics-reporting",
  },
];

const PRIVACY_LINKS: FooterLink[] = [
  { label: "California Privacy Notice", href: "/california-privacy-notice" },
  { label: "UK Privacy Notice", href: "/uk-privacy-notice" },
  { label: "EU Privacy Notice", href: "/eu-privacy-notice" },
  {
    label: "Do Not Sell or Share My Personal Information",
    href: "/do-not-sell-or-share",
  },
  { label: "Consumer Rights Request", href: "/consumer-rights" },
];

type DisclosureBlock = {
  title: string;
  body: string;
};

const DISCLOSURES: DisclosureBlock[] = [
  {
    title: "Product & group",
    body: "ZoikoSuite is a governed business operations intelligence platform developed and operated by Zoiko Tech, a Zoiko Group company.",
  },
  {
    title: "Trademarks",
    body: "ZoikoSuite, Zoiko Tech, Zoiko Group and their respective logos are trademarks of their respective owners. Other marks belong to their respective owners.",
  },
  {
    title: "Availability",
    body: "Features, deployment options, jurisdictional coverage and integrations vary by plan, configuration and availability. Roadmap content is not a commitment.",
  },
  {
    title: "Standards & assurance",
    body: "References to standards, frameworks and control objectives do not establish certification or attestation. See verified assurance details in the Trust Center.",
  },
  {
    title: "Professional advice",
    body: "ZoikoSuite does not provide legal, tax, accounting, audit, investment or other regulated professional advice.",
  },
  {
    title: "Institutional statement",
    body: "Governed Business Operations Intelligence \u2014 built to support organizations across entities, jurisdictions, functions and regulatory regimes.",
  },
];

// ---------------------------------------------------------------------------
// Icons (exact paths from Figma)
// ---------------------------------------------------------------------------

function ArrowRightWhiteIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 17 17"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M2.83398 8.5H13.459"
        stroke="white"
        strokeWidth="1.41667"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.20898 4.25L13.459 8.5L9.20898 12.75"
        stroke="white"
        strokeWidth="1.41667"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GlobeGoldIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M16.125 9C16.125 12.935 12.935 16.125 9 16.125C5.06497 16.125 1.875 12.935 1.875 9C1.875 5.06497 5.06497 1.875 9 1.875C12.935 1.875 16.125 5.06497 16.125 9Z"
        stroke="#CFA855"
        strokeWidth="1.2"
      />
      <path
        d="M1.875 9H16.125M9 1.875C10.95 3.975 11.925 6.375 11.925 9C11.925 11.625 10.95 14.025 9 16.125C7.05 14.025 6.075 11.625 6.075 9C6.075 6.375 7.05 3.975 9 1.875Z"
        stroke="#CFA855"
        strokeWidth="1.2"
      />
    </svg>
  );
}

function ArrowRightGoldIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 15 15"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M2.5 7.5H11.875"
        stroke="#CFA855"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.125 3.75L11.875 7.5L8.125 11.25"
        stroke="#CFA855"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------

function NavColumn({ column }: { column: FooterColumn }) {
  return (
    <div className="flex flex-col">
      <h3 className="text-[19px] font-semibold leading-[1.2] tracking-[-0.005em] text-[#CFA855]">
        {column.title}
      </h3>
      <ul className="mt-[9px] flex flex-col">
        {column.links.map((link) => (
          <li key={link.label} className="leading-[22.5px]">
            <Link
              href={link.href}
              className="block text-[15px] font-normal leading-[22.5px] tracking-[0.012em] text-[#C9D4DC] transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function LegalInlineList({ links }: { links: FooterLink[] }) {
  return (
    <ul className="flex flex-wrap items-center gap-x-[21.5px] gap-y-1 lg:gap-y-0">
      {links.map((link) => (
        <li key={link.label} className="leading-[22.5px]">
          <Link
            href={link.href}
            className="block text-[13.7px] font-normal leading-[22.5px] tracking-[0.006em] text-[#C5CFD7] transition-colors hover:text-white"
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

// ---------------------------------------------------------------------------
// Footer
// ---------------------------------------------------------------------------

export default function Footer() {
  return (
    <footer className="w-full bg-[#081F2F] font-[family-name:var(--font-inter),Inter,sans-serif] text-white">
      {/* Top white brand & CTA band */}
      <div className="w-full border-t-[2.4px] border-[#C4A356] bg-white">
        <div className="mx-auto flex max-w-[1536px] flex-col items-start gap-6 px-6 py-6 sm:px-10 md:flex-row md:flex-wrap md:items-center md:justify-between lg:min-h-[128px] lg:flex-nowrap lg:px-[78px] lg:py-0">
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-[42px]">
            <Link
              href="/"
              aria-label="ZoikoSuite home"
              className="block shrink-0"
            >
              <Image
                src="/images/footer/zoikosuite-footer-logo.svg"
                alt="ZoikoSuite"
                width={208}
                height={92}
                className="h-[92px] w-[208px] object-contain"
              />
            </Link>

            <div className="flex flex-col lg:max-w-none">
              <h2 className="text-[18.4px] font-bold leading-[1.2] tracking-[-0.005em] text-[#1F313C] lg:whitespace-nowrap">
                Governed Business Operations Intelligence Platform
              </h2>
              <p className="mt-[6px] text-[14.6px] font-normal leading-[1.25] tracking-[0.022em] text-[#6E7B85]">
                A Zoiko Tech platform. A Zoiko Group company.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-[15px] lg:ml-auto lg:shrink-0">
            <Link
              href="/book-demo"
              className="inline-flex h-[48px] w-[152px] items-center justify-center gap-[22px] rounded-[4px] bg-[#CCA347] px-[15px] text-[14.6px] font-semibold leading-none text-white transition-colors hover:bg-[#B8913A]"
            >
              <span>Book demo</span>
              <ArrowRightWhiteIcon />
            </Link>
            <Link
              href="/enterprise-sales"
              className="inline-flex h-[48px] w-[166px] items-center justify-center rounded-[4px] border-[0.8px] border-[#DCE2E6] bg-white text-[14.6px] font-semibold leading-none text-[#1F313C] transition-colors hover:border-[#1F313C]/40 hover:bg-[#F7F9FA]"
            >
              Contact sales
            </Link>
          </div>
        </div>
      </div>

      {/* Main navigation section */}
      <div className="mx-auto max-w-[1536px] px-6 pb-[10px] sm:px-10 lg:px-[78px]">
        {/* Utility bar: Global coverage & social links */}
        <div className="flex min-h-[56px] flex-col items-start justify-between gap-3 border-b-[0.8px] border-[#2E4757] py-3 sm:flex-row sm:items-center sm:py-0">
          <a
            href="#zoiko-group-headquarters"
            className="inline-flex items-center gap-[9px] text-[15.6px] font-semibold leading-none text-[#CFA855] transition-opacity hover:opacity-85"
          >
            <GlobeGoldIcon />
            <span>Global coverage</span>
            <span className="ml-[8px] inline-flex items-center">
              <ArrowRightGoldIcon />
            </span>
          </a>

          <ul
            aria-label="Social links"
            className="flex flex-wrap items-center text-[14.8px] font-normal leading-[18px] tracking-[0.01em] text-[#E3E9ED]"
          >
            {SOCIAL_LINKS.map((item, idx) => (
              <li key={item.label} className="inline-flex items-center">
                {idx > 0 && (
                  <span
                    aria-hidden="true"
                    className="mx-[9px] text-[#9FB0BC]"
                  >
                    ·
                  </span>
                )}
                {item.external ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#CFA855]"
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-[#CFA855]"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Navigation row 1: Platform, Products, Solutions, Industries */}
        <nav
          aria-label="Platform, products, solutions and industries"
          className="grid grid-cols-1 gap-x-8 gap-y-8 pb-[8px] pt-[22px] sm:grid-cols-2 lg:grid-cols-[365fr_365fr_364fr_286fr] lg:gap-x-0 lg:gap-y-0"
        >
          {NAV_ROW_ONE.map((column) => (
            <div key={column.title} className="lg:min-h-[302px] lg:pr-4">
              <NavColumn column={column} />
            </div>
          ))}
        </nav>

        {/* Navigation row 2: Trust Center, Resources, Company & partners, Support & sales */}
        <nav
          aria-label="Trust, resources, company and support"
          className="grid grid-cols-1 gap-x-8 gap-y-8 border-t-[0.8px] border-[#2E4757] pb-[8px] pt-[23px] sm:grid-cols-2 lg:grid-cols-[365fr_365fr_364fr_286fr] lg:gap-x-0 lg:gap-y-0"
        >
          {NAV_ROW_TWO.map((column) => (
            <div key={column.title} className="lg:min-h-[302px] lg:pr-4">
              <NavColumn column={column} />
            </div>
          ))}
        </nav>
      </div>

      {/* Zoiko Group headquarters band */}
      <section
        id="zoiko-group-headquarters"
        aria-labelledby="footer-hq-heading"
        className="w-full scroll-mt-24 border-t-[0.8px] border-[#9E9774] bg-[#11374C] pb-[27px] pt-[22px]"
      >
        <div className="mx-auto max-w-[1536px] px-6 sm:px-10 lg:px-[78px]">
          <h2
            id="footer-hq-heading"
            className="text-[23.5px] font-bold leading-[1.2] tracking-[-0.01em] text-white"
          >
            Zoiko Group headquarters
          </h2>

          <div className="mt-[11px] grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-[347fr_365fr_365fr_303fr] lg:gap-x-0 lg:gap-y-0">
            {HEADQUARTERS.map((hq, idx) => (
              <div
                key={hq.title}
                className={
                  idx === 0
                    ? "lg:min-h-[128px] lg:pr-[20px]"
                    : idx === HEADQUARTERS.length - 1
                      ? "border-[#3B6074] lg:min-h-[128px] lg:border-l-[0.8px] lg:pl-[17px]"
                      : "border-[#3B6074] lg:min-h-[128px] lg:border-l-[0.8px] lg:pl-[17px] lg:pr-[20px]"
                }
              >
                <h3 className="text-[16px] font-semibold leading-[1.25] text-[#CFA855]">
                  {hq.title}
                </h3>
                <address className="mt-[9px] not-italic text-[14.3px] font-normal leading-[20px] tracking-[0.012em] text-[#D3DCE2]">
                  {hq.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Legal links, disclosures & bottom copyright bar */}
      <div className="mx-auto max-w-[1536px] px-6 pb-[26px] pt-[16px] sm:px-10 lg:px-[78px]">
        {/* Legal rows */}
        <div className="grid grid-cols-1 gap-y-[14px] border-b-[0.8px] border-[#2E4757] pb-[16px] lg:grid-cols-[232px_1fr] lg:gap-x-0">
          <h4 className="text-[14px] font-semibold leading-[22.5px] tracking-[0.005em] text-[#CFA855]">
            Terms &amp; policies
          </h4>
          <div className="flex flex-col">
            <LegalInlineList links={TERMS_LINKS_ROW_1} />
            <LegalInlineList links={TERMS_LINKS_ROW_2} />
          </div>

          <h4 className="text-[14px] font-semibold leading-[22.5px] tracking-[0.005em] text-[#CFA855]">
            Governance &amp; disclosures
          </h4>
          <LegalInlineList links={GOVERNANCE_LINKS} />

          <h4 className="text-[14px] font-semibold leading-[22.5px] tracking-[0.005em] text-[#CFA855]">
            Privacy rights
          </h4>
          <LegalInlineList links={PRIVACY_LINKS} />
        </div>

        {/* Disclosure blocks */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-[24px] border-b-[0.8px] border-[#2E4757] pb-[22px] pt-[12px] sm:grid-cols-2 lg:grid-cols-[487fr_486fr_407fr] lg:gap-x-0">
          {DISCLOSURES.map((block) => (
            <div key={block.title} className="lg:pr-[34px]">
              <h4 className="text-[14px] font-semibold leading-[1.25] tracking-[0.01em] text-[#CFA855]">
                {block.title}
              </h4>
              <p className="mt-[4px] text-[13px] font-normal leading-[18px] tracking-[0.004em] text-[#8D9EAB]">
                {block.body}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-start justify-between gap-3 pt-[14px] sm:flex-row sm:items-center">
          <p className="text-[13.4px] font-normal leading-[16px] tracking-[0.01em] text-[#B4C1CB]">
            © 2026 Zoiko Tech Inc. All rights reserved.
          </p>

          <nav
            aria-label="Footer"
            className="inline-flex items-center text-[13.4px] font-normal leading-[16px] tracking-[0.01em] text-[#CFA855]"
          >
            <Link href="/" className="transition-opacity hover:opacity-80">
              ZoikoSuite™
            </Link>
            <span aria-hidden="true" className="mx-[10px]">
              ·
            </span>
            <Link
              href="/platform-overview"
              className="transition-opacity hover:opacity-80"
            >
              Sitemap
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}