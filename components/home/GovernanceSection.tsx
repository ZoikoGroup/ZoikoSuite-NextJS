import Image from "next/image";
import Link from "next/link";
import { Plus_Jakarta_Sans } from "next/font/google";
import { ArrowRight } from "lucide-react";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

/*
 * Desktop sizing: --u equals 1px of the 1090px reference frame.
 * The layout scales proportionally with the section width and stops growing at 1440px.
 */
export default function GovernanceSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className={`${jakarta.className} w-full overflow-hidden bg-[linear-gradient(160deg,#18385d_0%,#153357_50%,#122c4d_100%)] antialiased [container-type:inline-size]`}
    >
      <div className="mx-auto flex max-w-[640px] flex-col gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:max-w-none lg:flex-row lg:items-start lg:justify-between lg:gap-0 lg:py-0 lg:pl-[calc(57*var(--u))] lg:pr-[calc(57*var(--u))] lg:[--u:min(0.091743cqw,1.321101px)] lg:min-h-[calc(508*var(--u))] lg:w-[calc(1090*var(--u))]">
        {/* Content */}
        <div className="min-w-0 lg:w-[calc(500*var(--u))] lg:shrink-0 lg:pt-[calc(45*var(--u))]">
          {/* Eyebrow */}
          <div className="flex items-center gap-3 lg:h-[calc(14*var(--u))] lg:gap-[calc(10*var(--u))]">
            <span
              aria-hidden="true"
              className="h-0.5 w-6 shrink-0 bg-[#f4c233] lg:h-[calc(2*var(--u))] lg:w-[calc(23*var(--u))]"
            />
            <p className="text-[11px] font-bold uppercase leading-[1.3] tracking-[0.11em] text-[#f4c233] lg:whitespace-nowrap lg:text-[length:calc(10.5*var(--u))] lg:leading-[calc(14*var(--u))]">
              Governed Business Operations Intelligence
            </p>
          </div>

          {/* Headline */}
          <h1
            id="hero-heading"
            className="mt-5 text-[34px] font-extrabold leading-[1.08] tracking-[-0.025em] text-white min-[400px]:text-[38px] sm:text-[48px] lg:mt-[calc(19.5*var(--u))] lg:whitespace-nowrap lg:text-[length:calc(43*var(--u))] lg:leading-[calc(45*var(--u))]"
          >
            Run finance, workforce, <br className="hidden lg:block" />
            legal, and compliance <br className="hidden lg:block" />
            under <span className="text-[#f4c233]">one governance</span>{" "}
            <br className="hidden lg:block" />
            <span className="text-[#f4c233]">layer</span>
          </h1>

          {/* Description */}
          <p className="mt-5 text-[15px] leading-[1.6] text-[#e3e9f1] lg:mt-[calc(20.5*var(--u))] lg:whitespace-nowrap lg:text-[length:calc(12.7*var(--u))] lg:leading-[calc(20*var(--u))]">
            ZoikoSuite connects accounting, payroll, HR, tax, contracts,
            compliance, and <br className="hidden lg:block" />
            evidence across entities and jurisdictions — so operations execute
            with policy, <br className="hidden lg:block" />
            authority, and auditability built in.
          </p>

          {/* Highlight note */}
          <div className="mt-5 border-l-2 border-[#d9ae4c] pl-4 lg:mt-[calc(20*var(--u))] lg:border-l-[length:calc(2*var(--u))] lg:py-[calc(1.75*var(--u))] lg:pl-[calc(17*var(--u))]">
            <p className="text-[13px] leading-[1.6] text-[#c9d3e0] lg:whitespace-nowrap lg:text-[length:calc(11.3*var(--u))] lg:leading-[calc(17.5*var(--u))]">
              Built for organizations operating locally, across multiple
              entities, or across <br className="hidden lg:block" />
              borders — especially where financial, workforce, legal, and
              regulatory <br className="hidden lg:block" />
              accountability cannot be fragmented.
            </p>
          </div>

          {/* Actions */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:mt-[calc(26*var(--u))] lg:gap-[calc(13*var(--u))] lg:pb-[calc(31*var(--u))]">
            <Link
              href="/book-demo"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#d1aa57] px-6 text-sm font-bold text-white transition-colors hover:bg-[#ddb765] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:h-[calc(36*var(--u))] lg:w-[calc(170*var(--u))] lg:gap-[calc(7*var(--u))] lg:whitespace-nowrap lg:px-0 lg:text-[length:calc(11.2*var(--u))]"
            >
              Book enterprise demo
              <ArrowRight
                aria-hidden="true"
                strokeWidth={2}
                className="h-4 w-4 lg:h-[calc(10*var(--u))] lg:w-[calc(10*var(--u))]"
              />
            </Link>
            <Link
              href="/platform"
              className="inline-flex h-12 items-center justify-center rounded-full border border-[#4d6e96] px-6 text-sm font-bold text-white transition-colors hover:border-[#7c9bc0] hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:h-[calc(36*var(--u))] lg:w-[calc(147*var(--u))] lg:whitespace-nowrap lg:px-0 lg:text-[length:calc(11.2*var(--u))]"
            >
              Explore the platform
            </Link>
          </div>
        </div>

        {/* Image */}
        <div className="relative aspect-[3/4] w-full shrink-0 overflow-hidden rounded-xl lg:mt-[calc(59*var(--u))] lg:w-[calc(378*var(--u))] lg:rounded-[calc(10*var(--u))]">
          <Image
            src="/home/hero.png"
            alt="Business team around a table reviewing holographic finance, workforce, legal, and compliance dashboards"
            fill
            priority
            sizes="(min-width: 1440px) 500px, (min-width: 1024px) 35vw, (min-width: 640px) 576px, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
