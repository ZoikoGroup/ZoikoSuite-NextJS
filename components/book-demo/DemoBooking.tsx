"use client";

import {
  useState,
  useRef,
  useEffect,
  type FormEvent,
  type ComponentType,
} from "react";
import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Lock,
  Mail,
  Phone,
  Search,
  Video,
} from "lucide-react";
import {
  LuCalendarCheck,
  LuMonitorPlay,
  LuSettings,
  LuShieldCheck,
  LuUsersRound,
  LuChartNoAxesColumn,
  LuLock,
  LuFileText,
  LuReceipt,
  LuLandmark,
  LuWallet,
  LuUserRound,
  LuShield,
  LuBookOpen,
} from "react-icons/lu";

const font = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const features = [
  {
    Icon: LuCalendarCheck,
    title: "Personalized walkthrough",
    text: "Focused on your business needs",
  },
  {
    Icon: LuMonitorPlay,
    title: "Live with a product specialist",
    text: "Get your questions answered",
  },
  {
    Icon: LuSettings,
    title: "No commitment",
    text: "No account, no trial, no payment details",
  },
] as const;

const trust = [
  {
    Icon: LuShieldCheck,
    title: "Trusted globally",
    text: "Businesses in 211 countries",
    pos: "xl:left-0",
    href: "/trust",
  },
  {
    Icon: LuUsersRound,
    title: "For all business sizes",
    text: "Startups to enterprise",
    pos: "xl:left-[258px]",
    href: "/organization-type",
  },
  {
    Icon: LuChartNoAxesColumn,
    title: "Industry-specific demos",
    text: "Tailored to your sector",
    pos: "xl:left-[494px]",
    href: "/industries",
  },
  {
    Icon: LuLock,
    title: "Your information is secure",
    text: "We respect your privacy",
    pos: "xl:left-[760px]",
    href: "/security-overview",
  },
] as const;

const steps = ["You & your business", "Your priorities", "Schedule"] as const;

const roleGroups = [
  {
    group: "Leadership",
    options: [
      "Chief Executive Officer (CEO)",
      "Chief Financial Officer (CFO)",
      "Chief Operating Officer (COO)",
      "Owner / Founder",
      "Board Member",
      "President / Managing Director",
    ],
  },
  {
    group: "Finance & Accounting",
    options: [
      "Finance Director",
      "Head of Finance",
      "Controller",
      "Accounting Manager",
      "Accountant",
      "Bookkeeper",
      "Tax Manager / Tax Professional",
    ],
  },
] as const;

const companySizes = [
  "1–10",
  "11–50",
  "51–200",
  "201–1,000",
  "1,000+",
] as const;

const industries = [
  "Professional services",
  "Technology & SaaS",
  "Retail & e-commerce",
  "Manufacturing",
  "Healthcare",
  "Construction & real estate",
  "Hospitality",
  "Non-profit",
] as const;

function PieChartIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M21.21 15.89A10 10 0 1 1 8 2.83" />
      <path d="M22 12A10 10 0 0 0 12 2v10z" />
    </svg>
  );
}

const priorityOptions: ReadonlyArray<{
  id: string;
  label: string;
  short: string;
  Icon: ComponentType<{ className?: string }>;
}> = [
  {
    id: "accounting",
    label: "Accounting & ledger",
    short: "Accounting",
    Icon: LuBookOpen,
  },
  {
    id: "invoicing",
    label: "Invoicing & billing",
    short: "Invoicing",
    Icon: LuReceipt,
  },
  { id: "tax", label: "Tax & compliance", short: "Tax", Icon: LuFileText },
  {
    id: "reporting",
    label: "Reporting & analytics",
    short: "Reporting",
    Icon: PieChartIcon,
  },
  {
    id: "banking",
    label: "Banking & reconciliation",
    short: "Banking",
    Icon: LuLandmark,
  },
  {
    id: "expenses",
    label: "Expenses & spend",
    short: "Expenses",
    Icon: LuWallet,
  },
  { id: "payroll", label: "Payroll", short: "Payroll", Icon: LuUserRound },
  {
    id: "controls",
    label: "Business controls",
    short: "Controls",
    Icon: LuShield,
  },
];

const timelines = [
  "Immediately",
  "1–3 months",
  "3–6 months",
  "Just exploring",
] as const;

const timeSlots = [
  { time: "09:00", disabled: false },
  { time: "09:30", disabled: false },
  { time: "10:00", disabled: false },
  { time: "10:30", disabled: false },
  { time: "11:30", disabled: false },
  { time: "13:00", disabled: true },
  { time: "14:00", disabled: false },
  { time: "14:30", disabled: false },
  { time: "15:30", disabled: false },
  { time: "16:00", disabled: false },
] as const;

const timeZones = [
  { value: "(GMT+5:30) India", abbr: "IST" },
  { value: "(GMT+0:00) London", abbr: "GMT" },
  { value: "(GMT-5:00) New York", abbr: "EST" },
  { value: "(GMT-8:00) San Francisco", abbr: "PST" },
  { value: "(GMT+10:00) Sydney", abbr: "AEST" },
] as const;

const nav = [
  { label: "Home", href: "/" },
  { label: "Accounting", href: "/core-modules" },
  { label: "Invoices", href: "/core-modules" },
  { label: "Expenses", href: "/core-modules" },
  { label: "Banking", href: "/banking" },
  { label: "Reporting", href: "/operating-intelligence" },
  { label: "Tax", href: "/tax-ladder" },
  { label: "Compliance", href: "/compliance-overview" },
  { label: "Settings", href: "/platform" },
] as const;
const phoneNav = [
  { label: "Invoices", href: "/core-modules" },
  { label: "Expenses", href: "/core-modules" },
  { label: "Banking", href: "/banking" },
  { label: "Reporting", href: "/operating-intelligence" },
  { label: "Tax", href: "/tax-ladder" },
] as const;

const field =
  "h-11 w-full rounded-[10px] border border-[#e1e4ea] bg-white px-[17px] text-[14px] text-[#151b2e] outline-none transition placeholder:text-[#8b92a3] focus:border-[#c29336] focus:ring-[3px] focus:ring-[#c29336]/20";
const label =
  "mb-[7px] block text-[14px] font-semibold leading-5 text-[#1d2438]";
const star = <span className="text-[#b98a2c]"> *</span>;
const chevron =
  "pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 text-[#151b2e]";

function formatTimeRange(time: string, abbr: string) {
  const [hStr, mStr] = time.split(":");
  const h = Number(hStr);
  const m = Number(mStr);
  const startTotal = h * 60 + m;
  const endTotal = startTotal + 30;
  const fmt = (total: number) => {
    const hrs = Math.floor(total / 60);
    const mins = total % 60;
    const period = hrs >= 12 ? "PM" : "AM";
    const h12 = hrs % 12 === 0 ? 12 : hrs % 12;
    return `${h12}:${String(mins).padStart(2, "0")} ${period}`;
  };
  return `${fmt(startTotal)} – ${fmt(endTotal)} (${abbr}) · 30 min`;
}

function getDec2026DayLabel(day: number) {
  const d = new Date(2026, 11, day);
  return d.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}

function getDec2026FullDate(day: number) {
  const d = new Date(2026, 11, day);
  const weekday = d.toLocaleDateString("en-GB", { weekday: "long" });
  const rest = d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  return `${weekday}, ${rest}`;
}

function Dashboard() {
  const cards = [
    {
      x: 103,
      title: "Total Income",
      value: "$125,430",
      note: "+12%",
      color: "#1f9d6b",
    },
    {
      x: 177,
      title: "Total Expenses",
      value: "$32,850",
      note: "+8%",
      color: "#d9534f",
    },
    {
      x: 251,
      title: "Profit",
      value: "$92,580",
      note: "+16%",
      color: "#1f9d6b",
    },
  ] as const;

  return (
    <svg
      viewBox="35 243 365 196"
      className="block h-auto w-full max-w-[668px] xl:-ml-[6px] xl:w-[668px]"
      role="group"
      aria-label="ZoikoSuite dashboard preview"
    >
      <defs>
        <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1f9d6b" stopOpacity=".16" />
          <stop offset="1" stopColor="#1f9d6b" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Laptop */}
      <rect x="35" y="243" width="300" height="188" rx="9" fill="#10131c" />
      <rect x="40" y="249" width="290" height="175" rx="3" fill="#f7f8fa" />
      <path
        d="M43 249h54v175H43a3 3 0 0 1-3-3V252a3 3 0 0 1 3-3Z"
        fill="#111a33"
      />
      <text x="47" y="263" fontSize="6.5" fontWeight="800" fill="#fff">
        Z&#160; ZoikoSuite
      </text>
      {nav.map(({ label, href }, i) => (
        <a key={label} href={href} aria-label={label}>
          <rect
            x="43"
            y={271 + i * 13.4}
            width="50"
            height="12"
            rx="2"
            fill={i === 0 ? "#26324f" : "transparent"}
          />
          <rect
            x="48"
            y={274.5 + i * 13.4}
            width="5"
            height="5"
            rx="1"
            fill="none"
            stroke="#c8cede"
            strokeWidth=".7"
          />
          <text x="56" y={279 + i * 13.4} fontSize="4.8" fill="#dce0ea">
            {label}
          </text>
        </a>
      ))}

      <text x="103" y="263" fontSize="7" fontWeight="700" fill="#151b2e">
        Welcome back, Alex
      </text>
      <text x="103" y="270" fontSize="3.6" fill="#80879a">
        Here’s what’s happening with your business today.
      </text>
      {[286, 295, 304].map((x) => (
        <rect
          key={x}
          x={x}
          y="257"
          width="4.5"
          height="4.5"
          rx=".8"
          fill="none"
          stroke="#4b5268"
          strokeWidth=".7"
        />
      ))}
      <circle cx="317.5" cy="259.5" r="4" fill="#1d2a4a" />

      {cards.map((c) => (
        <g key={c.title}>
          <rect
            x={c.x}
            y="276"
            width="70"
            height="33"
            rx="3"
            fill="#fff"
            stroke="#eceef2"
            strokeWidth=".6"
          />
          <text x={c.x + 5} y="285" fontSize="3.8" fill="#80879a">
            {c.title}
          </text>
          <text
            x={c.x + 5}
            y="295"
            fontSize="7"
            fontWeight="700"
            fill="#151b2e"
          >
            {c.value}
          </text>
          <text
            x={c.x + 5}
            y="303.5"
            fontSize="4"
            fontWeight="600"
            fill={c.color}
          >
            {c.note}
          </text>
        </g>
      ))}
      <path
        d="M148 301l5-2 3 1 4-3 3 1 6-4"
        fill="none"
        stroke="#1f9d6b"
        strokeWidth=".8"
      />

      <rect
        x="103"
        y="313"
        width="218"
        height="65"
        rx="3"
        fill="#fff"
        stroke="#eceef2"
        strokeWidth=".6"
      />
      <text x="108" y="322" fontSize="4.4" fontWeight="700" fill="#151b2e">
        Cash Flow
      </text>
      <text x="316" y="322" fontSize="3.6" fill="#697086" textAnchor="end">
        Last 6 months ⌄
      </text>
      <path
        d="M108 359C125 358 135 355 150 356s20 2 32-1 20 0 30-2 17-5 28-3 18 2 30-2 18 3 28 0l10-5v27H108Z"
        fill="url(#area)"
      />
      <path
        d="M108 359C125 358 135 355 150 356s20 2 32-1 20 0 30-2 17-5 28-3 18 2 30-2 18 3 28 0l10-5"
        fill="none"
        stroke="#1f9d6b"
        strokeWidth="1"
      />
      <path d="M212 340v30" stroke="#c5c9d3" strokeWidth=".6" />
      <circle cx="212" cy="353" r="1.8" fill="#10131c" />
      <rect x="201" y="327" width="22" height="13" rx="2" fill="#111a33" />
      <text
        x="212"
        y="333"
        fontSize="4"
        fontWeight="700"
        fill="#fff"
        textAnchor="middle"
      >
        $62,420
      </text>
      <text x="212" y="337.5" fontSize="3" fill="#b9c0d4" textAnchor="middle">
        May 2024
      </text>
      {["Jan", "Feb", "Mar", "Apr", "May", "Jun"].map((m, i) => (
        <text key={m} x={112 + i * 39.6} y="373" fontSize="3.4" fill="#9aa0b0">
          {m}
        </text>
      ))}

      {[103, 177, 251].map((x) => (
        <rect
          key={x}
          x={x}
          y="382"
          width="70"
          height="31"
          rx="3"
          fill="#fff"
          stroke="#eceef2"
          strokeWidth=".6"
        />
      ))}
      <g fontSize="3.8" fill="#80879a">
        <text x="108" y="391">
          Invoices
        </text>
        <text x="182" y="391">
          Expenses
        </text>
        <text x="256" y="391">
          Tax
        </text>
        <text x="108" y="409" fill="#d9534f">
          12 overdue
        </text>
        <text x="182" y="409" fill="#c58a2b">
          3 pending
        </text>
        <text x="256" y="409">
          Next due 31 Oct 2024
        </text>
      </g>
      <g fontSize="7" fontWeight="700" fill="#151b2e">
        <text x="108" y="401">
          24
        </text>
        <text x="182" y="401">
          16
        </text>
        <text x="263" y="401">
          On track
        </text>
      </g>
      <circle cx="258.5" cy="398.5" r="2.5" fill="#1f9d6b" />

      {/* Phone */}
      <rect
        x="322"
        y="278"
        width="77"
        height="161"
        rx="14"
        fill="#10131c"
        stroke="#3a3f4c"
        strokeWidth="1"
      />
      <rect x="326" y="282" width="69" height="153" rx="10" fill="#fff" />
      <rect x="348" y="285" width="26" height="7" rx="3.5" fill="#10131c" />
      <text x="330" y="297" fontSize="4.8" fontWeight="800" fill="#151b2e">
        Z ZoikoSuite
      </text>
      <text x="390" y="297" fontSize="5" fill="#151b2e" textAnchor="end">
        +
      </text>
      <text x="331" y="307" fontSize="4.2" fontWeight="600" fill="#151b2e">
        Cash Flow
      </text>
      <text x="331" y="318" fontSize="7" fontWeight="700" fill="#151b2e">
        $62,420
      </text>
      <text x="331" y="325" fontSize="3.8" fill="#1f9d6b">
        +24%
      </text>
      <path
        d="M331 352l7-3 7 2 6-5 7 1 7-4 7 2 7-6 6-2 5-6v22h-59Z"
        fill="url(#area)"
      />
      <path
        d="M331 352l7-3 7 2 6-5 7 1 7-4 7 2 7-6 6-2 5-6"
        fill="none"
        stroke="#1f9d6b"
        strokeWidth=".9"
      />
      {phoneNav.map(({ label, href }, i) => (
        <a key={label} href={href} aria-label={label}>
          <rect
            x="328"
            y={362 + i * 12.3}
            width="65"
            height="12"
            fill="transparent"
          />
          <rect
            x="331"
            y={365.5 + i * 12.3}
            width="5"
            height="5"
            rx="1"
            fill="none"
            stroke="#4b5268"
            strokeWidth=".7"
          />
          <text x="340" y={369.7 + i * 12.3} fontSize="4.4" fill="#2b3247">
            {label}
          </text>
          <text x="389" y={369.7 + i * 12.3} fontSize="5" fill="#a3a9b8">
            ›
          </text>
          <path
            d={`M330 ${374 + i * 12.3}h61`}
            stroke="#eceef2"
            strokeWidth=".5"
          />
        </a>
      ))}
      <rect x="349" y="431" width="24" height="1.6" rx=".8" fill="#10131c" />
    </svg>
  );
}

function RoleDropdown({
  value,
  onChange,
}: {
  value: string;
  onChange: (val: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filtered = roleGroups
    .map((g) => ({
      ...g,
      options: g.options.filter((o) =>
        o.toLowerCase().includes(query.toLowerCase()),
      ),
    }))
    .filter((g) => g.options.length > 0);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`${field} flex items-center justify-between text-left ${
          open || !value ? "!border-[#cfae68] ring-[3px] ring-[#c29336]/20" : ""
        } ${value ? "text-[#151b2e]" : "text-[#8b92a3]"}`}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className="truncate">{value || "Select your role"}</span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[#151b2e] transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div className="absolute left-0 right-0 top-[calc(100%+6px)] z-30 rounded-[12px] border border-[#e1e4ea] bg-white p-2 shadow-[0_12px_32px_rgba(20,28,50,0.14)]">
          <div className="relative mb-2">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#8b92a3]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search roles..."
              autoFocus
              className="h-9 w-full rounded-[8px] border border-[#e1e4ea] bg-white pl-8 pr-3 text-[13px] text-[#151b2e] outline-none placeholder:text-[#8b92a3] focus:border-[#c29336]"
            />
          </div>

          <div className="max-h-[260px] overflow-y-auto pr-1">
            {filtered.length === 0 ? (
              <p className="px-3 py-2 text-[13px] text-[#8b92a3]">
                No matching roles
              </p>
            ) : (
              filtered.map((group, idx) => (
                <div
                  key={group.group}
                  className={
                    idx > 0 ? "mt-2 border-t border-[#f0f2f5] pt-2" : ""
                  }
                >
                  <p className="px-2 pb-1 text-[12px] font-bold text-[#1d2438]">
                    {group.group}
                  </p>
                  {group.options.map((opt) => {
                    const selected = opt === value;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          onChange(opt);
                          setOpen(false);
                          setQuery("");
                        }}
                        className={`flex w-full items-center justify-between rounded-[6px] px-3 py-1.5 text-left text-[13px] transition ${
                          selected
                            ? "bg-[#fbf6ea] font-semibold text-[#a87a1c]"
                            : "text-[#3d4458] hover:bg-[#f6f7f9]"
                        }`}
                      >
                        <span>{opt}</span>
                        {selected && (
                          <Check className="h-3.5 w-3.5 text-[#a87a1c]" />
                        )}
                      </button>
                    );
                  })}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function DemoBooking() {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  const [form, setForm] = useState({
    first: "Jimmy",
    last: "Jostar",
    email: "jimmy@company.com",
    company: "Xyz Ltd",
    role: "",
    country: "",
    code: "+1",
    phone: "",
    companySize: "11–50",
    industry: "Professional services",
    currentSoftware: "Xero",
    priorities: ["accounting", "invoicing", "reporting"] as string[],
    timeline: "1–3 months",
    notes: "Multi-entity consolidation and month-end close.",
    selectedDay: 22,
    selectedTime: "09:00",
    timeZone: "(GMT+5:30) India",
    meetingFormat: "video" as "video" | "phone",
    consent: true,
  });

  const bind = (
    key:
      | "first"
      | "last"
      | "email"
      | "company"
      | "country"
      | "code"
      | "phone"
      | "industry"
      | "currentSoftware"
      | "timeZone",
  ) => ({
    id: key,
    name: key,
    value: form[key],
    onChange: (e: { target: { value: string } }) =>
      setForm((f) => ({ ...f, [key]: e.target.value })),
  });

  const togglePriority = (id: string) => {
    setForm((f) => ({
      ...f,
      priorities: f.priorities.includes(id)
        ? f.priorities.filter((item) => item !== id)
        : [...f.priorities, id],
    }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (step < 4) setStep((s) => (s + 1) as 1 | 2 | 3 | 4);
  };

  const activeTz =
    timeZones.find((t) => t.value === form.timeZone) ?? timeZones[0];
  const selectedPriorityShorts = priorityOptions
    .filter((p) => form.priorities.includes(p.id))
    .map((p) => p.short)
    .join(", ");

  const availableDays = [22, 23, 24, 25, 28, 29, 30, 31];
  const calendarDays = Array.from({ length: 31 }, (_, i) => i + 1);

  return (
    <main
      className={`${font.className} min-h-screen overflow-x-hidden bg-[radial-gradient(ellipse_at_0%_55%,#eef0e6_0%,transparent_35%),linear-gradient(100deg,#f8f8f6_0%,#f4f3ef_55%,#f7f6f2_100%)] text-[#0b1020]`}
    >
      <div className="mx-auto max-w-[1440px] px-5 pb-8 sm:px-10 xl:pb-[33px] xl:pl-[70px] xl:pr-[29px]">
        <div className="grid items-start gap-10 xl:grid-cols-[minmax(0,682px)_minmax(0,658px)] xl:gap-0">
          {/* Left Column */}
          <section className="min-w-0 pt-10 xl:pt-[41px]">
            <p className="flex items-center gap-[11px] text-[13px] font-bold leading-5 text-[#b0811f]">
              <span className="h-0.5 w-12 bg-[#b98a2c]" />
              SEE ZOIKOSUITE IN ACTION
            </p>
            <h1 className="mt-[21px] text-[clamp(32px,8.6vw,66px)] font-extrabold leading-[0.955] tracking-[-0.025em] xl:text-[clamp(52px,4.6vw,66px)]">
              <span className="block">A demo built</span>
              <span className="block sm:whitespace-nowrap">
                around your business
              </span>
            </h1>
            <p className="mt-[15px] max-w-[600px] text-[18px] leading-[29px] text-[#545b6e]">
              See how ZoikoSuite simplifies accounting, tax, billing, reporting{" "}
              <br className="hidden xl:block" />
              and compliance — tailored to your goals, industry and team.
            </p>

            <ul className="mt-[23px] grid gap-5 sm:grid-cols-[362px_1fr] sm:gap-x-0">
              {features.map(({ Icon, title, text }) => (
                <li key={title} className="flex items-center gap-[15px]">
                  <span className="grid h-[50px] w-[50px] shrink-0 place-items-center rounded-full bg-[#f3ead6] text-[#a87a1c]">
                    <Icon className="h-6 w-6" strokeWidth={1.7} />
                  </span>
                  <div>
                    <h2 className="text-[15px] font-bold leading-[22px]">
                      {title}
                    </h2>
                    <p className="text-[14px] leading-[22px] text-[#545b6e]">
                      {text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-[21px] drop-shadow-[0_18px_24px_rgba(16,19,28,0.16)]">
              <Dashboard />
            </div>
          </section>

          {/* Right Column Card */}
          <section className="mx-auto w-full max-w-[658px] rounded-[20px] bg-white px-5 pb-[30px] pt-[18px] shadow-[0_18px_50px_rgba(20,28,50,0.09),0_2px_8px_rgba(20,28,50,0.04)] sm:px-[30px] xl:mt-[35px]">
            {step !== 4 && (
              <>
                {/* Stepper */}
                <ol className="flex h-[33px] items-center">
                  {steps.map((labelText, i) => {
                    const num = i + 1;
                    const isActive = step === num;
                    const isCompleted = step > num;
                    return (
                      <li
                        key={labelText}
                        className={`flex items-center ${
                          i === 0
                            ? "flex-[1.02]"
                            : i === 1
                              ? "flex-1"
                              : "flex-[0.92]"
                        }`}
                      >
                        <span
                          className={`grid shrink-0 place-items-center rounded-full text-[14px] font-bold text-white transition ${
                            isActive
                              ? "h-[33px] w-[33px] bg-[#b4851f] ring-4 ring-[#f3ead6]"
                              : isCompleted
                                ? "h-[30px] w-[30px] bg-[#b4851f]"
                                : "h-[30px] w-[30px] bg-[#a9aebc]"
                          }`}
                        >
                          {isCompleted ? (
                            <Check className="h-4 w-4 stroke-[2.8]" />
                          ) : (
                            num
                          )}
                        </span>
                        <span className="relative ml-[13px] flex-1 self-stretch">
                          <span
                            className={`absolute left-[-9px] right-2 top-[5px] h-0.5 transition-colors ${
                              isActive || isCompleted
                                ? "bg-[#b98a2c]"
                                : "bg-[#e1e4ea]"
                            }`}
                          />
                          <span
                            className={`relative top-[14px] block whitespace-nowrap text-[11px] leading-5 sm:text-[14px] ${
                              isActive
                                ? "font-bold text-[#0b1020]"
                                : "font-medium text-[#3d4458]"
                            }`}
                          >
                            {labelText}
                          </span>
                        </span>
                      </li>
                    );
                  })}
                </ol>

                {/* Step Sub-header & Progress Bar */}
                <div className="mt-[18px] flex items-center justify-between gap-4">
                  <p className="text-[13px] leading-5 text-[#4b5268]">
                    Step <b className="text-[#a87a1c]">{step}</b> of 3 ·{" "}
                    {steps[step - 1]}
                  </p>
                  <div
                    role="progressbar"
                    aria-valuenow={step}
                    aria-valuemin={0}
                    aria-valuemax={3}
                    className="h-[5px] w-[150px] shrink overflow-hidden rounded-full bg-[#e9ebef]"
                  >
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#a87a1c] to-[#cda14a] transition-all duration-300"
                      style={{ width: `${(step / 3) * 100}%` }}
                    />
                  </div>
                </div>
              </>
            )}

            {/* STEP 1: You & your business */}
            {step === 1 && (
              <form
                onSubmit={handleSubmit}
                className="mt-[22px] space-y-[19px]"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="first" className={label}>
                      First name{star}
                    </label>
                    <input {...bind("first")} required className={field} />
                  </div>
                  <div>
                    <label htmlFor="last" className={label}>
                      Last name{star}
                    </label>
                    <input {...bind("last")} required className={field} />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className={label}>
                    Work email{star}
                  </label>
                  <input
                    {...bind("email")}
                    type="email"
                    required
                    className={field}
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="company" className={label}>
                      Company or organization{star}
                    </label>
                    <input {...bind("company")} required className={field} />
                  </div>
                  <div>
                    <label className={label}>Your role{star}</label>
                    <RoleDropdown
                      value={form.role}
                      onChange={(role) => setForm((f) => ({ ...f, role }))}
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 sm:gap-5">
                  <div>
                    <label htmlFor="country" className={label}>
                      Country or primary operating market{star}
                    </label>
                    <div className="relative">
                      <select
                        {...bind("country")}
                        required
                        className={`${field} appearance-none !pl-[40px] ${
                          form.country ? "" : "!text-[#8b92a3]"
                        }`}
                      >
                        <option value="" disabled>
                          Select a country
                        </option>
                        <option>United States</option>
                        <option>United Kingdom</option>
                        <option>India</option>
                        <option>Canada</option>
                        <option>Australia</option>
                      </select>
                      <ChevronDown className={`${chevron} left-[12px]`} />
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="phone" className={label}>
                    Phone (optional)
                  </label>
                  <div className="flex gap-[13px]">
                    <div className="relative w-[106px] shrink-0">
                      <select
                        {...bind("code")}
                        aria-label="Country calling code"
                        className={`${field} appearance-none !pl-[38px] !pr-2`}
                      >
                        <option>+1</option>
                        <option>+44</option>
                        <option>+61</option>
                        <option>+91</option>
                      </select>
                      <ChevronDown className={`${chevron} left-[12px]`} />
                    </div>
                    <input
                      {...bind("phone")}
                      type="tel"
                      placeholder="Phone number"
                      className={`${field} min-w-0`}
                    />
                  </div>
                </div>

                <div className="pt-[10px]">
                  <button
                    type="submit"
                    className="flex h-[56px] w-full items-center gap-3 rounded-[10px] bg-gradient-to-b from-[#c6973a] to-[#ad7d1d] px-[34px] text-[17px] font-bold text-white shadow-[0_8px_18px_rgba(173,125,29,0.25)] transition hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ad7d1d]"
                  >
                    Continue
                    <ArrowRight className="h-5 w-5" />
                  </button>
                  <p className="mt-[18px] flex items-center gap-[11px] text-[13px] leading-5 text-[#3d4458]">
                    <Lock className="h-4 w-4 shrink-0" />
                    Booking a demo never creates an account, starts a trial or
                    asks for payment details.
                  </p>
                </div>
              </form>
            )}

            {/* STEP 2: Your priorities */}
            {step === 2 && (
              <form onSubmit={handleSubmit} className="mt-[18px]">
                <h2 className="text-[22px] font-extrabold tracking-[-0.02em] text-[#0b1020]">
                  Your priorities
                </h2>
                <p className="mt-1 text-[13.5px] text-[#545b6e]">
                  Tell us what matters most so your specialist can focus the
                  demo on your goals.
                </p>

                <div className="mt-4 space-y-4">
                  {/* Company size */}
                  <div>
                    <span className={label}>Company size{star}</span>
                    <div className="flex flex-wrap gap-2">
                      {companySizes.map((size) => {
                        const active = form.companySize === size;
                        return (
                          <button
                            key={size}
                            type="button"
                            onClick={() =>
                              setForm((f) => ({ ...f, companySize: size }))
                            }
                            className={`h-9 rounded-[10px] border px-4 text-[13px] font-semibold transition ${
                              active
                                ? "border-[#cfae68] bg-[#fbf6ea] text-[#a87a1c]"
                                : "border-[#e1e4ea] bg-white text-[#1d2438] hover:border-[#cfae68]/60"
                            }`}
                          >
                            {size}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Industry & Current software */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="industry" className={label}>
                        Industry{star}
                      </label>
                      <div className="relative">
                        <select
                          {...bind("industry")}
                          required
                          className={`${field} appearance-none !pl-[36px] pr-4`}
                        >
                          {industries.map((ind) => (
                            <option key={ind}>{ind}</option>
                          ))}
                        </select>
                        <ChevronDown className={`${chevron} left-[12px]`} />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="currentSoftware" className={label}>
                        Current software (optional)
                      </label>
                      <input {...bind("currentSoftware")} className={field} />
                    </div>
                  </div>

                  {/* What would you like to see? */}
                  <div>
                    <p className="mb-2 text-[14px] font-semibold text-[#1d2438]">
                      What would you like to see?{star}{" "}
                      <span className="text-[12px] font-normal text-[#8b92a3]">
                        Select all that apply
                      </span>
                    </p>
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      {priorityOptions.map(({ id, label: optLabel, Icon }) => {
                        const checked = form.priorities.includes(id);
                        return (
                          <button
                            key={id}
                            type="button"
                            onClick={() => togglePriority(id)}
                            className={`flex h-11 items-center justify-between rounded-[10px] border px-3 text-left transition ${
                              checked
                                ? "border-[#cfae68] bg-[#fbf6ea]"
                                : "border-[#e1e4ea] bg-white hover:border-[#cfae68]/60"
                            }`}
                          >
                            <span className="flex items-center gap-2.5">
                              <Icon
                                className={`h-4 w-4 shrink-0 ${
                                  checked ? "text-[#a87a1c]" : "text-[#545b6e]"
                                }`}
                              />
                              <span
                                className={`text-[13px] ${
                                  checked
                                    ? "font-semibold text-[#151b2e]"
                                    : "text-[#1d2438]"
                                }`}
                              >
                                {optLabel}
                              </span>
                            </span>
                            <span
                              className={`grid h-4 w-4 shrink-0 place-items-center rounded-[4px] border transition ${
                                checked
                                  ? "border-[#b4851f] bg-[#b4851f] text-white"
                                  : "border-[#d1d5db] bg-white"
                              }`}
                            >
                              {checked && (
                                <Check className="h-3 w-3 stroke-[3]" />
                              )}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* When are you looking to get started? */}
                  <div>
                    <span className={label}>
                      When are you looking to get started?{star}
                    </span>
                    <div className="flex flex-wrap gap-2.5">
                      {timelines.map((tl) => {
                        const active = form.timeline === tl;
                        return (
                          <button
                            key={tl}
                            type="button"
                            onClick={() =>
                              setForm((f) => ({ ...f, timeline: tl }))
                            }
                            className={`flex h-9 items-center gap-2 rounded-full border px-3.5 text-[13px] font-medium transition ${
                              active
                                ? "border-[#cfae68] bg-[#fbf6ea] font-semibold text-[#a87a1c]"
                                : "border-[#e1e4ea] bg-white text-[#1d2438] hover:border-[#cfae68]/60"
                            }`}
                          >
                            <span
                              className={`grid h-3.5 w-3.5 place-items-center rounded-full border ${
                                active ? "border-[#b4851f]" : "border-[#cbd5e1]"
                              }`}
                            >
                              {active && (
                                <span className="h-2 w-2 rounded-full bg-[#b4851f]" />
                              )}
                            </span>
                            {tl}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Notes */}
                  <div>
                    <label htmlFor="notes" className={label}>
                      Anything specific you&apos;d like us to cover? (optional)
                    </label>
                    <div className="relative">
                      <textarea
                        id="notes"
                        rows={3}
                        maxLength={500}
                        value={form.notes}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, notes: e.target.value }))
                        }
                        className="w-full resize-none rounded-[10px] border border-[#e1e4ea] bg-white px-4 py-3 text-[13.5px] text-[#151b2e] outline-none transition placeholder:text-[#8b92a3] focus:border-[#c29336] focus:ring-[3px] focus:ring-[#c29336]/20"
                      />
                      <span className="pointer-events-none absolute bottom-2.5 right-3.5 text-[11.5px] text-[#8b92a3]">
                        {form.notes.length} / 500
                      </span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-5 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="flex h-[54px] shrink-0 items-center gap-2 rounded-[10px] border border-[#e1e4ea] bg-white px-6 text-[15px] font-bold text-[#151b2e] transition hover:bg-[#f7f8fa]"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Back
                  </button>
                  <button
                    type="submit"
                    className="flex h-[54px] flex-1 items-center gap-3 rounded-[10px] bg-gradient-to-b from-[#c6973a] to-[#ad7d1d] px-7 text-[16px] font-bold text-white shadow-[0_8px_18px_rgba(173,125,29,0.25)] transition hover:brightness-105"
                  >
                    Continue
                    <ArrowRight className="h-5 w-5" />
                  </button>
                </div>

                <p className="mt-4 flex items-center gap-[10px] text-[12.5px] leading-5 text-[#3d4458]">
                  <Lock className="h-3.5 w-3.5 shrink-0" />
                  Booking a demo never creates an account, starts a trial or
                  asks for payment details.
                </p>
              </form>
            )}

            {/* STEP 3: Schedule */}
            {step === 3 && (
              <form onSubmit={handleSubmit} className="mt-[18px]">
                <h2 className="text-[22px] font-extrabold tracking-[-0.02em] text-[#0b1020]">
                  Schedule your demo
                </h2>
                <p className="mt-1 text-[13.5px] text-[#545b6e]">
                  Pick a date and time that suits you. Demos last about 30
                  minutes.
                </p>

                {/* Calendar + Time Slots */}
                <div className="mt-4 grid gap-4 sm:grid-cols-[1.15fr_1fr]">
                  {/* Calendar Card */}
                  <div className="rounded-[12px] border border-[#e8eaf0] bg-white p-3.5">
                    <div className="mb-3 flex items-center justify-between">
                      <button
                        type="button"
                        aria-label="Previous month"
                        className="grid h-7 w-7 place-items-center rounded-[7px] border border-[#e8eaf0] text-[#8b92a3]"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <span className="text-[13.5px] font-bold text-[#151b2e]">
                        December 2026
                      </span>
                      <button
                        type="button"
                        aria-label="Next month"
                        className="grid h-7 w-7 place-items-center rounded-[7px] border border-[#e8eaf0] text-[#151b2e]"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-7 gap-y-1 text-center text-[11px] font-semibold text-[#697086]">
                      {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => (
                        <span key={d} className="py-1">
                          {d}
                        </span>
                      ))}
                      {/* Dec 1, 2026 is Tuesday -> 1 leading empty cell */}
                      <span />
                      {calendarDays.map((day) => {
                        const isAvailable = availableDays.includes(day);
                        const isSelected = form.selectedDay === day;
                        return (
                          <button
                            key={day}
                            type="button"
                            disabled={!isAvailable}
                            onClick={() =>
                              setForm((f) => ({ ...f, selectedDay: day }))
                            }
                            className={`mx-auto grid h-8 w-8 place-items-center rounded-[7px] text-[12.5px] transition ${
                              isSelected
                                ? "bg-[#b4851f] font-bold text-white shadow-sm"
                                : isAvailable
                                  ? "bg-[#fbf6ea] font-semibold text-[#151b2e] hover:bg-[#f3ead6]"
                                  : "cursor-not-allowed text-[#c2c7d4]"
                            }`}
                          >
                            {day}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Time Slots */}
                  <div>
                    <p className="mb-2.5 text-[13px] font-bold text-[#151b2e]">
                      {getDec2026DayLabel(form.selectedDay)}
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {timeSlots.map(({ time, disabled }) => {
                        const active = form.selectedTime === time && !disabled;
                        return (
                          <button
                            key={time}
                            type="button"
                            disabled={disabled}
                            onClick={() =>
                              setForm((f) => ({ ...f, selectedTime: time }))
                            }
                            className={`h-10 rounded-[9px] border text-[13px] font-semibold transition ${
                              disabled
                                ? "cursor-not-allowed border-[#eceef2] bg-[#f4f5f7] text-[#b4bac8] line-through"
                                : active
                                  ? "border-[#cfae68] bg-[#fbf6ea] text-[#a87a1c]"
                                  : "border-[#e1e4ea] bg-white text-[#151b2e] hover:border-[#cfae68]/60"
                            }`}
                          >
                            {time}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Time zone & Meeting format */}
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="timeZone" className={label}>
                      Time zone{star}
                    </label>
                    <div className="relative">
                      <select
                        {...bind("timeZone")}
                        className={`${field} appearance-none !pl-[36px] pr-3`}
                      >
                        {timeZones.map((tz) => (
                          <option key={tz.value} value={tz.value}>
                            {tz.value}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className={`${chevron} left-[12px]`} />
                    </div>
                  </div>

                  <div>
                    <span className={label}>Meeting format{star}</span>
                    <div className="grid h-11 grid-cols-2 rounded-[10px] border border-[#e1e4ea] bg-white p-1">
                      <button
                        type="button"
                        onClick={() =>
                          setForm((f) => ({ ...f, meetingFormat: "video" }))
                        }
                        className={`flex items-center justify-center gap-1.5 rounded-[7px] text-[13px] font-semibold transition ${
                          form.meetingFormat === "video"
                            ? "bg-[#fbf6ea] text-[#a87a1c]"
                            : "text-[#3d4458] hover:text-[#151b2e]"
                        }`}
                      >
                        <Video className="h-3.5 w-3.5" />
                        Video call
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setForm((f) => ({ ...f, meetingFormat: "phone" }))
                        }
                        className={`flex items-center justify-center gap-1.5 rounded-[7px] text-[13px] font-semibold transition ${
                          form.meetingFormat === "phone"
                            ? "bg-[#fbf6ea] text-[#a87a1c]"
                            : "text-[#3d4458] hover:text-[#151b2e]"
                        }`}
                      >
                        <Phone className="h-3.5 w-3.5" />
                        Phone
                      </button>
                    </div>
                  </div>
                </div>

                {/* YOUR DEMO summary box */}
                <div className="mt-4 rounded-[12px] bg-[#f8f5ee] p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#a87a1c]">
                    Your Demo
                  </p>
                  <ul className="mt-2 space-y-1.5 text-[13px] text-[#2b3247]">
                    <li className="flex items-center gap-2.5">
                      <Calendar className="h-4 w-4 text-[#a87a1c]" />
                      <span>{getDec2026FullDate(form.selectedDay)}</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Clock className="h-4 w-4 text-[#a87a1c]" />
                      <span>
                        {formatTimeRange(form.selectedTime, activeTz.abbr)}
                      </span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      {form.meetingFormat === "video" ? (
                        <Video className="h-4 w-4 text-[#a87a1c]" />
                      ) : (
                        <Phone className="h-4 w-4 text-[#a87a1c]" />
                      )}
                      <span>
                        {form.meetingFormat === "video"
                          ? "Video call"
                          : "Phone call"}{" "}
                        with a ZoikoSuite product specialist
                      </span>
                    </li>
                  </ul>
                </div>

                {/* Consent checkbox */}
                <label className="mt-4 flex cursor-pointer items-center gap-2.5 text-[12.5px] text-[#3d4458]">
                  <input
                    type="checkbox"
                    required
                    checked={form.consent}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, consent: e.target.checked }))
                    }
                    className="h-4 w-4 rounded border-[#cbd5e1] accent-[#b4851f]"
                  />
                  <span>
                    I agree to be contacted about this demo, as described in the{" "}
                    <Link
                      href="/privacy-policy"
                      className="font-semibold text-[#151b2e] underline"
                    >
                      Privacy Notice
                    </Link>
                    .
                  </span>
                </label>

                {/* Actions */}
                <div className="mt-4 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="flex h-[54px] shrink-0 items-center gap-2 rounded-[10px] border border-[#e1e4ea] bg-white px-6 text-[15px] font-bold text-[#151b2e] transition hover:bg-[#f7f8fa]"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Back
                  </button>
                  <button
                    type="submit"
                    className="flex h-[54px] flex-1 items-center gap-3 rounded-[10px] bg-gradient-to-b from-[#c6973a] to-[#ad7d1d] px-7 text-[16px] font-bold text-white shadow-[0_8px_18px_rgba(173,125,29,0.25)] transition hover:brightness-105"
                  >
                    Confirm booking
                    <ArrowRight className="h-5 w-5" />
                  </button>
                </div>

                <p className="mt-4 flex items-center gap-[10px] text-[12.5px] leading-5 text-[#3d4458]">
                  <Lock className="h-3.5 w-3.5 shrink-0" />
                  Booking a demo never creates an account, starts a trial or
                  asks for payment details.
                </p>
              </form>
            )}

            {/* STEP 4: Confirmation */}
            {step === 4 && (
              <div className="py-6">
                <div className="mx-auto grid h-[76px] w-[76px] place-items-center rounded-full bg-[#b4851f] text-white ring-[10px] ring-[#f3ead6]">
                  <Check className="h-9 w-9 stroke-[2.8]" />
                </div>

                <h2 className="mt-6 text-center text-[26px] font-extrabold tracking-[-0.02em] text-[#0b1020]">
                  You&apos;re booked, {form.first || "there"}!
                </h2>
                <p className="mt-1.5 text-center text-[14px] text-[#545b6e]">
                  We&apos;ve sent a calendar invite and confirmation to{" "}
                  <strong className="font-semibold text-[#151b2e]">
                    {form.email}
                  </strong>
                  .
                </p>
                <p className="mt-2.5 text-center text-[12.5px] text-[#545b6e]">
                  Booking reference{" "}
                  <strong className="font-bold text-[#151b2e]">
                    ZS-G8HKFH
                  </strong>
                </p>

                {/* Demo details */}
                <div className="mt-5 rounded-[12px] border border-[#f0e9da] bg-[#f8f5ee] p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#a87a1c]">
                    Demo Details
                  </p>
                  <ul className="mt-2.5 space-y-2 text-[13.5px] text-[#2b3247]">
                    <li className="flex items-center gap-2.5">
                      <Calendar className="h-4 w-4 text-[#a87a1c]" />
                      <span>{getDec2026FullDate(form.selectedDay)}</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Clock className="h-4 w-4 text-[#a87a1c]" />
                      <span>
                        {formatTimeRange(form.selectedTime, activeTz.abbr)}
                      </span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      {form.meetingFormat === "video" ? (
                        <Video className="h-4 w-4 text-[#a87a1c]" />
                      ) : (
                        <Phone className="h-4 w-4 text-[#a87a1c]" />
                      )}
                      <span>
                        {form.meetingFormat === "video"
                          ? "Video call · link in your invite"
                          : "Phone call · we will call your number"}
                      </span>
                    </li>
                    {selectedPriorityShorts && (
                      <li className="flex items-center gap-2.5">
                        <Mail className="h-4 w-4 text-[#a87a1c]" />
                        <span>Focus: {selectedPriorityShorts}</span>
                      </li>
                    )}
                  </ul>
                </div>

                {/* What happens next */}
                <div className="mt-6">
                  <h3 className="text-[14px] font-bold text-[#151b2e]">
                    What happens next
                  </h3>
                  <ol className="mt-3 space-y-2.5 text-[13.5px] text-[#3d4458]">
                    {[
                      "Your specialist reviews your priorities before the call.",
                      "You get a reminder 24 hours and 15 minutes before.",
                      "See a live walkthrough tailored to your business.",
                    ].map((item, idx) => (
                      <li key={item} className="flex items-center gap-3">
                        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#f3ead6] text-[12px] font-bold text-[#a87a1c]">
                          {idx + 1}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Action buttons */}
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    className="flex h-[52px] items-center justify-center gap-2 rounded-[10px] border border-[#e1e4ea] bg-white px-5 text-[15px] font-bold text-[#151b2e] transition hover:bg-[#f7f8fa]"
                  >
                    <Calendar className="h-4 w-4" />
                    Add to calendar
                  </button>
                  <Link
                    href="/"
                    className="flex h-[52px] items-center justify-center gap-2 rounded-[10px] bg-gradient-to-b from-[#c6973a] to-[#ad7d1d] px-5 text-[15px] font-bold text-white shadow-[0_8px_18px_rgba(173,125,29,0.25)] transition hover:brightness-105"
                  >
                    Back to website
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>

                <p className="mt-4 text-center">
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="text-[13px] font-semibold text-[#a87a1c] underline underline-offset-2 hover:text-[#8f6614]"
                  >
                    Need to reschedule? Manage booking
                  </button>
                </p>
              </div>
            )}
          </section>
        </div>

        {/* Bottom Trust Strip */}
        <ul className="relative mt-8 grid gap-5 sm:grid-cols-2 xl:mt-[31px] xl:block xl:h-[50px]">
          {trust.map(({ Icon, title, text, pos, href }) => (
            <li
              key={title}
              className={`ml-[3px] flex items-center gap-[18px] xl:absolute xl:top-0 ${pos}`}
            >
              <Icon
                className="h-[34px] w-[34px] shrink-0 text-[#a87a1c]"
                strokeWidth={1.6}
              />
              <Link href={href} className="group block">
                <span className="block text-[15px] font-bold leading-[24px] group-hover:underline">
                  {title}
                </span>
                <span className="block text-[14px] leading-[24px] text-[#545b6e]">
                  {text}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
