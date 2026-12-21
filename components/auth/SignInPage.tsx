"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";
import {
  ArrowRight,
  ChevronDown,
  Info,
  KeyRound,
  Building2,
  ShieldCheck,
  Users,
  Layers,
} from "lucide-react";

const font = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const highlights = [
  {
    Icon: ShieldCheck,
    title: "Secure by design",
    text: "Enterprise-grade security and access controls.",
  },
  {
    Icon: Users,
    title: "Built for all users",
    text: "Accountants, businesses, agents, bureaus and more.",
  },
  {
    Icon: Layers,
    title: "One identity. Multiple workspaces.",
    text: "Access all the organisations, clients and teams you are authorised to manage.",
  },
] as const;

const userCategories = [
  "Business owner / operator",
  "Accountant / bookkeeper",
  "Tax advisor / bureau",
  "Agent / partner",
  "Team member",
  "Enterprise administrator",
] as const;

const sidebarNav = [
  "Home",
  "Accounting",
  "Invoices",
  "Expenses",
  "Banking",
  "Reporting",
  "Tax",
  "Clients",
  "Workspaces",
  "Settings",
] as const;

const phoneRows = [
  "Dashboard",
  "Accounting",
  "Invoices",
  "Expenses",
  "Banking",
  "Reporting",
  "Tax",
  "Clients",
] as const;

function MicrosoftSvg({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 21 21" className={className} aria-hidden="true">
      <rect x="1" y="1" width="9" height="9" fill="#f25022" />
      <rect x="11" y="1" width="9" height="9" fill="#7fba00" />
      <rect x="1" y="11" width="9" height="9" fill="#00a4ef" />
      <rect x="11" y="11" width="9" height="9" fill="#ffb900" />
    </svg>
  );
}

function GoogleSvg({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.5-1.14 2.77-2.4 3.62v3.01h3.88c2.27-2.09 3.54-5.17 3.54-8.87Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.01c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.26v3.1C3.23 21.3 7.28 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 15.27A7.2 7.2 0 0 1 4.9 12c0-1.13.2-2.23.38-3.27v-3.1H1.26A11.98 11.98 0 0 0 0 12c0 1.94.46 3.77 1.26 5.37l4.02-2.1Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.28 0 3.23 2.7 1.26 6.63l4.02 3.1C6.23 6.86 8.88 4.75 12 4.75Z"
      />
    </svg>
  );
}

function DashboardPreview() {
  const kpis = [
    {
      x: 108,
      title: "Total Revenue",
      value: "$125,430",
      delta: "+12%",
      positive: true,
    },
    {
      x: 186,
      title: "Total Expenses",
      value: "$32,850",
      delta: "+8%",
      positive: false,
    },
    {
      x: 264,
      title: "Net Profit",
      value: "$92,580",
      delta: "+16%",
      positive: true,
    },
  ] as const;

  const bars = [
    { h: 24, gold: false },
    { h: 30, gold: false },
    { h: 22, gold: false },
    { h: 36, gold: false },
    { h: 28, gold: false },
    { h: 34, gold: false },
    { h: 26, gold: false },
    { h: 39, gold: false },
    { h: 31, gold: false },
    { h: 35, gold: true },
    { h: 42, gold: true },
    { h: 38, gold: true },
  ] as const;

  return (
    <svg
      viewBox="36 226 372 204"
      className="block h-auto w-full max-w-[660px]"
      role="group"
      aria-label="ZoikoSuite workspace dashboard preview"
    >
      <defs>
        <linearGradient id="signinArea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1f9d6b" stopOpacity=".18" />
          <stop offset="1" stopColor="#1f9d6b" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Laptop */}
      <rect x="36" y="226" width="318" height="196" rx="10" fill="#10131c" />
      <rect x="42" y="232" width="306" height="182" rx="4" fill="#f7f8fa" />
      <path
        d="M45 232h56v182H45a3 3 0 0 1-3-3V235a3 3 0 0 1 3-3Z"
        fill="#111a33"
      />
      <text x="50" y="247" fontSize="6.8" fontWeight="800" fill="#fff">
        Z&#160; ZoikoSuite
      </text>

      {sidebarNav.map((item, i) => (
        <g key={item}>
          <rect
            x="48"
            y={255 + i * 14.5}
            width="50"
            height="12.5"
            rx="2.5"
            fill={i === 0 ? "#26324f" : "transparent"}
          />
          <rect
            x="53"
            y={258.8 + i * 14.5}
            width="5"
            height="5"
            rx="1"
            fill="none"
            stroke="#c8cede"
            strokeWidth=".7"
          />
          <text x="61.5" y={263.2 + i * 14.5} fontSize="4.9" fill="#dce0ea">
            {item}
          </text>
        </g>
      ))}

      {/* Header */}
      <text x="108" y="247" fontSize="7.4" fontWeight="700" fill="#151b2e">
        Welcome back, Alex
      </text>
      <text x="108" y="254" fontSize="3.6" fill="#80879a">
        Here’s what’s happening across your workspaces today.
      </text>
      <rect
        x="273"
        y="239"
        width="44"
        height="9"
        rx="2"
        fill="#fff"
        stroke="#e2e6ee"
        strokeWidth=".6"
      />
      <text x="277" y="245" fontSize="3.8" fill="#8b92a3">
        Search...
      </text>
      <circle cx="337" cy="243.5" r="4.5" fill="#1d2a4a" />
      <text
        x="337"
        y="245.3"
        fontSize="4"
        fontWeight="700"
        fill="#fff"
        textAnchor="middle"
      >
        AJ
      </text>

      {/* KPI cards */}
      {kpis.map((card) => (
        <g key={card.title}>
          <rect
            x={card.x}
            y="262"
            width="73"
            height="34"
            rx="3.5"
            fill="#fff"
            stroke="#eceef2"
            strokeWidth=".6"
          />
          <text x={card.x + 5} y="271" fontSize="3.8" fill="#80879a">
            {card.title}
          </text>
          <text
            x={card.x + 5}
            y="282"
            fontSize="7.2"
            fontWeight="700"
            fill="#151b2e"
          >
            {card.value}
          </text>
          <text
            x={card.x + 5}
            y="291"
            fontSize="4"
            fontWeight="600"
            fill={card.positive ? "#1f9d6b" : "#d9534f"}
          >
            {card.delta}
          </text>
          <path
            d={
              card.positive
                ? `M${card.x + 47} 288l5-3 4 2 5-5 5 2 4-4`
                : `M${card.x + 47} 282l5 3 4-1 5 4 5-1 4 3`
            }
            fill="none"
            stroke={card.positive ? "#1f9d6b" : "#d9534f"}
            strokeWidth=".9"
          />
        </g>
      ))}

      {/* Cash Flow bar chart */}
      <rect
        x="108"
        y="302"
        width="148"
        height="64"
        rx="3.5"
        fill="#fff"
        stroke="#eceef2"
        strokeWidth=".6"
      />
      <text x="114" y="312" fontSize="4.6" fontWeight="700" fill="#151b2e">
        Cash Flow
      </text>
      <rect
        x="217"
        y="306"
        width="33"
        height="8.5"
        rx="2"
        fill="#f7f8fa"
        stroke="#e5e8ef"
        strokeWidth=".5"
      />
      <text
        x="233.5"
        y="311.8"
        fontSize="3.5"
        fill="#545b6e"
        textAnchor="middle"
      >
        Last 12 months
      </text>
      {bars.map((b, i) => (
        <rect
          key={i}
          x={115 + i * 11.4}
          y={358 - b.h}
          width="7.2"
          height={b.h}
          rx="1.2"
          fill={b.gold ? "#c6973a" : "#2563eb"}
        />
      ))}

      {/* Invoices summary */}
      <rect
        x="262"
        y="302"
        width="75"
        height="64"
        rx="3.5"
        fill="#fff"
        stroke="#eceef2"
        strokeWidth=".6"
      />
      <text x="268" y="312" fontSize="4.6" fontWeight="700" fill="#151b2e">
        Invoices
      </text>
      <text x="271" y="335" fontSize="11" fontWeight="800" fill="#151b2e">
        24
      </text>
      <text x="271" y="342" fontSize="3.8" fill="#80879a">
        Total
      </text>
      <circle cx="305" cy="326" r="2" fill="#2563eb" />
      <text x="310" y="327.5" fontSize="3.8" fill="#3d4458">
        Paid 14
      </text>
      <circle cx="305" cy="334" r="2" fill="#c6973a" />
      <text x="310" y="335.5" fontSize="3.8" fill="#3d4458">
        Pending 6
      </text>
      <circle cx="305" cy="342" r="2" fill="#d9534f" />
      <text x="310" y="343.5" fontSize="3.8" fill="#3d4458">
        Overdue 4
      </text>

      {/* Recent activity */}
      <rect
        x="108"
        y="371"
        width="229"
        height="38"
        rx="3.5"
        fill="#fff"
        stroke="#eceef2"
        strokeWidth=".6"
      />
      <text x="114" y="380" fontSize="4.4" fontWeight="700" fill="#151b2e">
        Recent activity
      </text>
      <text
        x="331"
        y="380"
        fontSize="3.7"
        fontWeight="600"
        fill="#b0811f"
        textAnchor="end"
      >
        View all
      </text>
      {[
        {
          y: 388,
          date: "18 Dec 2026",
          name: "ABC Consulting Ltd",
          amt: "$4,200",
          status: "Paid",
          ok: true,
        },
        {
          y: 396,
          date: "16 Dec 2026",
          name: "Office Equipment",
          amt: "$1,850",
          status: "Pending",
          ok: false,
        },
        {
          y: 404,
          date: "14 Dec 2026",
          name: "Retainer — Client Payment",
          amt: "$7,500",
          status: "Paid",
          ok: true,
        },
      ].map((row) => (
        <g key={row.name} fontSize="3.6">
          <text x="114" y={row.y} fill="#80879a">
            {row.date}
          </text>
          <text x="155" y={row.y} fill="#151b2e">
            {row.name}
          </text>
          <text x="275" y={row.y} fill="#151b2e" textAnchor="end">
            {row.amt}
          </text>
          <rect
            x="297"
            y={row.y - 3.6}
            width="28"
            height="5.4"
            rx="2.7"
            fill={row.ok ? "#e7f6ef" : "#fbf4e4"}
          />
          <text
            x="311"
            y={row.y + 0.3}
            fill={row.ok ? "#1f9d6b" : "#b4851f"}
            textAnchor="middle"
          >
            {row.status}
          </text>
        </g>
      ))}

      {/* Phone */}
      <rect
        x="325"
        y="264"
        width="82"
        height="166"
        rx="14"
        fill="#10131c"
        stroke="#3a3f4c"
        strokeWidth="1"
      />
      <rect x="329" y="268" width="74" height="158" rx="10.5" fill="#fff" />
      <rect x="353" y="271.5" width="26" height="6.8" rx="3.4" fill="#10131c" />
      <text x="334" y="285" fontSize="4.9" fontWeight="800" fill="#151b2e">
        Z ZoikoSuite
      </text>
      <text x="334" y="297" fontSize="4.3" fontWeight="600" fill="#151b2e">
        Cash Flow
      </text>
      <text x="334" y="309" fontSize="7.4" fontWeight="700" fill="#151b2e">
        $62,420
      </text>
      <text x="334" y="316" fontSize="3.8" fill="#1f9d6b">
        +24%
      </text>
      <path
        d="M334 344l8-4 7 2 7-6 7 2 8-5 7 3 8-7 7-3 5-5v23h-66Z"
        fill="url(#signinArea)"
      />
      <path
        d="M334 344l8-4 7 2 7-6 7 2 8-5 7 3 8-7 7-3 5-5"
        fill="none"
        stroke="#1f9d6b"
        strokeWidth="1"
      />
      {phoneRows.map((row, i) => (
        <g key={row}>
          <rect
            x="335"
            y={355 + i * 8.3}
            width="4.5"
            height="4.5"
            rx=".9"
            fill="none"
            stroke="#4b5268"
            strokeWidth=".65"
          />
          <text x="343" y={359 + i * 8.3} fontSize="4.3" fill="#2b3247">
            {row}
          </text>
          <text
            x="396"
            y={359 + i * 8.3}
            fontSize="4.8"
            fill="#a3a9b8"
            textAnchor="end"
          >
            ›
          </text>
        </g>
      ))}
      <rect x="354" y="421" width="24" height="1.6" rx=".8" fill="#10131c" />
    </svg>
  );
}

export default function SignInPage() {
  const [category, setCategory] = useState("");
  const [email, setEmail] = useState("");
  const [rememberDevice, setRememberDevice] = useState(true);
  const [submittedNote, setSubmittedNote] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmittedNote(
      `Continuing as ${category || "member"} for ${email || "your workspace"}.`,
    );
  };

  return (
    <main
      className={`${font.className} min-h-screen overflow-x-hidden bg-[radial-gradient(ellipse_at_0%_48%,#e9eee2_0%,transparent_36%),linear-gradient(105deg,#f7f9f9_0%,#f1f4f5_55%,#f6f6f3_100%)] text-[#0b1020]`}
    >
      <div className="mx-auto max-w-[1440px] px-5 py-8 sm:px-10 xl:px-[72px] xl:py-[42px]">
        <div className="grid items-start gap-10 xl:grid-cols-[minmax(0,660px)_minmax(0,560px)] xl:justify-between xl:gap-8">
          {/* Left Column */}
          <section className="min-w-0 pt-2">
            <p className="flex items-center gap-[11px] text-[12.5px] font-bold uppercase tracking-[0.06em] text-[#b0811f]">
              <span className="h-[2px] w-9 bg-[#b98a2c]" />
              One platform. Every stakeholder.
            </p>

            <h1 className="mt-4 text-[clamp(42px,6vw,68px)] font-extrabold leading-[0.98] tracking-[-0.03em]">
              <span className="block text-[#0b1020]">Sign in to</span>
              <span className="block text-[#b4851f]">ZoikoSuite</span>
            </h1>

            <p className="mt-4 max-w-[540px] text-[17px] leading-[27px] text-[#545b6e]">
              Accounting, finance, billing, reporting and business controls —
              built for accountants, businesses, agents, bureaus and more.
            </p>

            <ul className="mt-6 grid gap-5 sm:grid-cols-3">
              {highlights.map(({ Icon, title, text }) => (
                <li key={title} className="flex items-start gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#f3ead6] text-[#a87a1c]">
                    <Icon className="h-5 w-5" strokeWidth={1.8} />
                  </span>
                  <div>
                    <h2 className="text-[13.5px] font-bold leading-[18px] text-[#151b2e]">
                      {title}
                    </h2>
                    <p className="mt-1 text-[12px] leading-[17px] text-[#545b6e]">
                      {text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-6 drop-shadow-[0_18px_28px_rgba(16,19,28,0.16)]">
              <DashboardPreview />
            </div>
          </section>

          {/* Right Column Sign-in Card */}
          <section className="mx-auto w-full max-w-[548px] rounded-[20px] bg-white px-6 py-9 shadow-[0_18px_50px_rgba(20,28,50,0.09),0_2px_8px_rgba(20,28,50,0.04)] sm:px-10 sm:py-10 xl:mt-1">
            <h2 className="text-[32px] font-extrabold tracking-[-0.025em] text-[#0b1020]">
              Welcome back
            </h2>
            <p className="mt-1.5 text-[15px] text-[#545b6e]">
              Sign in to your ZoikoSuite account.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <div>
                <label
                  htmlFor="category"
                  className="mb-2 block text-[13.5px] font-bold text-[#1d2438]"
                >
                  I am signing in as <span className="text-[#b98a2c]">*</span>
                </label>
                <div className="relative">
                  <Users className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#697086]" />
                  <select
                    id="category"
                    name="category"
                    required
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className={`h-12 w-full appearance-none rounded-[10px] border border-[#e1e4ea] bg-white pl-11 pr-10 text-[14px] outline-none transition focus:border-[#c29336] focus:ring-[3px] focus:ring-[#c29336]/20 ${
                      category ? "text-[#151b2e]" : "text-[#8b92a3]"
                    }`}
                  >
                    <option value="" disabled>
                      Select your user category
                    </option>
                    {userCategories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#3d4458]" />
                </div>
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-[13.5px] font-bold text-[#1d2438]"
                >
                  Work email <span className="text-[#b98a2c]">*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="h-12 w-full rounded-[10px] border border-[#e1e4ea] bg-white px-4 text-[14px] text-[#151b2e] outline-none transition placeholder:text-[#9aa1b2] focus:border-[#c29336] focus:ring-[3px] focus:ring-[#c29336]/20"
                />
              </div>

              <button
                type="submit"
                className="flex h-[52px] w-full items-center justify-center gap-2.5 rounded-[10px] bg-gradient-to-b from-[#c6973a] to-[#ad7d1d] text-[16px] font-bold text-white shadow-[0_8px_18px_rgba(173,125,29,0.25)] transition hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ad7d1d]"
              >
                Continue
                <ArrowRight className="h-4 w-4" />
              </button>

              {submittedNote && (
                <p className="rounded-[8px] bg-[#fbf6ea] px-3.5 py-2.5 text-[13px] font-medium text-[#8f6614]">
                  {submittedNote}
                </p>
              )}

              {/* Divider */}
              <div className="relative flex items-center py-1">
                <span className="h-px flex-1 bg-[#e5e8ef]" />
                <span className="px-3.5 text-[12.5px] text-[#697086]">
                  or continue with
                </span>
                <span className="h-px flex-1 bg-[#e5e8ef]" />
              </div>

              {/* Provider buttons */}
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                <button
                  type="button"
                  onClick={() =>
                    setSubmittedNote("Starting Microsoft sign-in...")
                  }
                  className="flex h-10 items-center justify-center gap-1.5 rounded-[8px] border border-[#e1e4ea] bg-white px-2.5 text-[12.5px] font-semibold text-[#1d2438] transition hover:bg-[#f7f8fa]"
                >
                  <MicrosoftSvg className="h-3.5 w-3.5 shrink-0" />
                  <span>Microsoft</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSubmittedNote("Starting Google sign-in...")}
                  className="flex h-10 items-center justify-center gap-1.5 rounded-[8px] border border-[#e1e4ea] bg-white px-2.5 text-[12.5px] font-semibold text-[#1d2438] transition hover:bg-[#f7f8fa]"
                >
                  <GoogleSvg className="h-3.5 w-3.5 shrink-0" />
                  <span>Google</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSubmittedNote("Prompting for passkey...")}
                  className="flex h-10 items-center justify-center gap-1.5 rounded-[8px] border border-[#e1e4ea] bg-white px-2.5 text-[12.5px] font-semibold text-[#1d2438] transition hover:bg-[#f7f8fa]"
                >
                  <KeyRound className="h-3.5 w-3.5 shrink-0 text-[#3d4458]" />
                  <span className="truncate">Sign in with passkey</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSubmittedNote("Opening Enterprise SSO...")}
                  className="flex h-10 items-center justify-center gap-1.5 rounded-[8px] border border-[#e1e4ea] bg-white px-2.5 text-[12.5px] font-semibold text-[#1d2438] transition hover:bg-[#f7f8fa]"
                >
                  <Building2 className="h-3.5 w-3.5 shrink-0 text-[#3d4458]" />
                  <span className="truncate">Enterprise SSO</span>
                </button>
              </div>

              {/* Remember device + Help link */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-[13px]">
                <label className="flex cursor-pointer items-center gap-2 text-[#3d4458]">
                  <input
                    type="checkbox"
                    checked={rememberDevice}
                    onChange={(e) => setRememberDevice(e.target.checked)}
                    className="h-4 w-4 rounded border-[#cbd5e1] accent-[#2563eb]"
                  />
                  <span>Remember me on this device</span>
                  <Info
                    className="h-3.5 w-3.5 text-[#8b92a3]"
                    aria-label="Keeps your workspace selection remembered on this browser"
                  />
                </label>

                <Link
                  href="/support-center"
                  className="font-semibold text-[#2563eb] hover:underline"
                >
                  Forgot email or need help?
                </Link>
              </div>

              {/* Footer CTA */}
              <p className="pt-3 text-center text-[13.5px] text-[#545b6e]">
                New to ZoikoSuite?{" "}
                <Link
                  href="/sign-up"
                  className="inline-flex items-center gap-1 font-bold text-[#2563eb] hover:underline"
                >
                  Create account
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </p>
            </form>
          </section>
        </div>
      </div>
    </main>
  );
}
