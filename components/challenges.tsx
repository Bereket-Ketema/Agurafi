import Link from "next/link"
import { Reveal } from "@/components/reveal"
import { ArrowRight, Search, ShieldCheck, Target, Compass, CheckCircle2 } from "lucide-react"

// Harmonious cohesive tones staying close to the emerald & gold brand palette
const challengeCards = [
  {
    category: "Paid Ads & SEO",
    challenge: "Low Online Visibility",
    challengeDetail: "Struggling to reach ready-to-buy customers in crowded digital feeds.",
    solution: "Targeted Search & Ads",
    solutionDetail: "High-intent keyword ranking and precision ad funnels that capture active buyers.",
    icon: Search,
    href: "/services#paid-advertising",
    theme: {
      accentText: "text-accent",
      accentBg: "bg-primary/15",
      accentBorder: "border-primary/30",
      topBannerBg: "from-primary/20 via-[#062621] to-[#021310]",
      badgeColor: "text-accent bg-primary/10 border-primary/25",
    },
  },
  {
    category: "Branding & Identity",
    challenge: "Inconsistent Brand Image",
    challengeDetail: "Outdated graphics and mixed messaging dilute market authority.",
    solution: "Cohesive Visual Suite",
    solutionDetail: "Unified brand manuals, modern typography, and cinematic motion design.",
    icon: ShieldCheck,
    href: "/services#branding-identity",
    theme: {
      accentText: "text-[#f5b731]",
      accentBg: "bg-[#f5b731]/15",
      accentBorder: "border-[#f5b731]/30",
      topBannerBg: "from-[#f5b731]/20 via-[#062621] to-[#021310]",
      badgeColor: "text-[#f5b731] bg-[#f5b731]/10 border-[#f5b731]/25",
    },
  },
  {
    category: "Web & UX Engineering",
    challenge: "Low Visitor Conversion",
    challengeDetail: "Website traffic bounces without inquiring, booking, or purchasing.",
    solution: "Conversion-Engineered UX",
    solutionDetail: "Ultra-fast Next.js pages with streamlined, frictionless action funnels.",
    icon: Target,
    href: "/services#web-mobile-development",
    theme: {
      accentText: "text-emerald-400",
      accentBg: "bg-emerald-500/15",
      accentBorder: "border-emerald-500/30",
      topBannerBg: "from-emerald-500/20 via-[#062621] to-[#021310]",
      badgeColor: "text-emerald-300 bg-emerald-500/10 border-emerald-500/25",
    },
  },
  {
    category: "Growth Strategy",
    challenge: "Scattered Marketing",
    challengeDetail: "Irregular posting without a clear roadmap drains budget and momentum.",
    solution: "Integrated Growth Roadmap",
    solutionDetail: "Synchronized creative production, paid distribution, and concrete KPIs.",
    icon: Compass,
    href: "/services#marketing-strategy-growth",
    theme: {
      accentText: "text-teal-400",
      accentBg: "bg-teal-500/15",
      accentBorder: "border-teal-500/30",
      topBannerBg: "from-teal-500/20 via-[#062621] to-[#021310]",
      badgeColor: "text-teal-300 bg-teal-500/10 border-teal-500/25",
    },
  },
]

export function Challenges() {
  return (
    <section id="challenges" className="relative py-12 sm:py-14 lg:py-16 overflow-hidden">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <Reveal className="mb-8 lg:mb-10 max-w-2xl text-left">
          <h2 className="text-balance font-heading text-2xl sm:text-3xl font-extrabold text-foreground leading-[1.18]">
            Client Challenges &amp; <span className="text-gradient-gold">Strategic Solutions</span>
          </h2>
          <p className="mt-2 text-pretty text-xs sm:text-sm text-muted max-w-xl">
            How we solve common digital hurdles and turn business friction into predictable, compounding growth.
          </p>
        </Reveal>

        {/* 4 Compact, Modern Cards in Unified Emerald-Gold Palette */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-4.5">
          {challengeCards.map((item, index) => {
            const Icon = item.icon
            return (
              <Reveal key={item.challenge} delay={index * 60}>
                <div
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#062621]/90 via-[#031916]/95 to-[#02100d] p-3.5 sm:p-4 shadow-xl backdrop-blur-md transition-all duration-300 hover:border-primary/50 hover:-translate-y-1 hover:shadow-2xl"
                >
                  <div>
                    {/* Top Rounded Banner with Harmonious Brand Color Accent */}
                    <div
                      className={`relative flex items-center justify-between rounded-xl bg-gradient-to-br ${item.theme.topBannerBg} border ${item.theme.accentBorder} p-3 mb-3 shadow-inner`}
                    >
                      <div className="flex items-center gap-2">
                        <div
                          className={`flex size-8 items-center justify-center rounded-lg ${item.theme.accentBg} ${item.theme.accentText} border ${item.theme.accentBorder}`}
                        >
                          <Icon className="size-4" />
                        </div>
                        <span className="text-xs font-bold text-white tracking-wide">
                          {item.category}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono text-white/60 font-semibold">
                        0{index + 1}
                      </span>
                    </div>

                    {/* Challenge Section */}
                    <div className="px-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-muted/90">
                        The Challenge
                      </span>
                      <h3 className="mt-0.5 font-heading text-sm sm:text-[15px] font-bold text-white group-hover:text-accent transition-colors leading-snug">
                        {item.challenge}
                      </h3>
                      <p className="mt-1 text-[11.5px] leading-relaxed text-muted line-clamp-2">
                        {item.challengeDetail}
                      </p>
                    </div>

                    {/* Compact Solution Block */}
                    <div className={`mt-3 rounded-xl border ${item.theme.accentBorder} bg-white/[0.03] p-2.5`}>
                      <div className="flex items-center gap-1.5 mb-1">
                        <CheckCircle2 className={`size-3.5 ${item.theme.accentText}`} />
                        <span className={`text-[10px] font-bold uppercase tracking-wider ${item.theme.accentText}`}>
                          Agurafi Fix
                        </span>
                      </div>
                      <h4 className="text-xs font-bold text-white">
                        {item.solution}
                      </h4>
                      <p className="mt-0.5 text-[11px] leading-relaxed text-white/80 line-clamp-2">
                        {item.solutionDetail}
                      </p>
                    </div>
                  </div>

                  {/* Bottom Bar: Action link with round button inspired by the reference image */}
                  <div className="mt-3.5 pt-2.5 border-t border-white/10 flex items-center justify-between px-1">
                    <span className="text-[10.5px] font-medium text-muted">
                      Explore Service
                    </span>
                    <Link
                      href={item.href}
                      aria-label={`Explore ${item.category}`}
                      className="flex size-7 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground group-hover:scale-105"
                    >
                      <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </Link>
                  </div>

                </div>
              </Reveal>
            )
          })}
        </div>

      </div>
    </section>
  )
}
