"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { workStepsData } from "@/lib/data"
import { Reveal } from "@/components/reveal"
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react"

const stageDetails = [
  {
    step: "01",
    phase: "Discovery & Strategy",
    title: "Market Audit, Positioning & Multi-Channel Strategy",
    description: "We audit your complete digital presence, study competitor dynamics, and engineer a custom growth blueprint across creative production, paid media, and software platforms.",
    deliverables: [
      "Brand & Competitor Market Analysis",
      "Video Content Strategy & Script Frameworks",
      "Paid Ads Funnel Mapping (TikTok, Meta, Google)",
      "Technical Web & Software Architecture Plan",
    ],
  },
  {
    step: "02",
    phase: "Production & Launch",
    title: "Cinematic Video, Graphic Design, Web Apps & Paid Ads",
    description: "Our in-house creative directors, videographers, graphic designers, and full-stack software developers execute your brand vision across all key channels.",
    deliverables: [
      "Cinematic Video Commercials, Reels & TikTok Production",
      "Brand Identity, Logo Systems & High-Impact Graphic Design",
      "High-Performance Next.js Websites & Software Platforms",
      "Multi-Channel Targeted Paid Ad Campaign Launch",
    ],
  },
  {
    step: "03",
    phase: "Management & Scale",
    title: "Social Media Growth, Ad Optimization & Revenue Scaling",
    description: "We handle ongoing social media management, algorithmic ad budget optimization, and continuous asset iteration to build long-term brand equity and customer revenue.",
    deliverables: [
      "Ongoing Social Media Management & Content Publishing",
      "Paid Ad Performance Optimization & Continuous Testing",
      "A/B Split-Testing for Ad Creatives & Conversion Pages",
      "Executive Growth Advisory & Monthly Strategic Reviews",
    ],
  },
]

export function HowWeWork() {
  const [activeStep, setActiveStep] = useState(0)
  const currentStage = stageDetails[activeStep]

  return (
    <section
      id="how-we-work"
      className="relative py-14 lg:py-18 overflow-hidden border-t border-white/10"
    >
      {/* Dynamic Background Image with Depth & Overlay */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <Image
          src="/images/showcase/workflow-pipeline-bg.jpg"
          alt="Agurafi Digital Workflow Pipeline"
          fill
          unoptimized
          className="object-cover object-center opacity-30 scale-105 filter blur-[2px]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#04201c] via-[#021310]/85 to-[#04201c]" />
        <div className="absolute inset-0 bg-radial-[circle_at_50%_40%] from-primary/10 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <Reveal className="mx-auto mb-10 lg:mb-12 max-w-3xl text-center">
          <h2 className="text-balance font-heading text-2xl sm:text-3xl lg:text-[38px] font-extrabold text-foreground leading-[1.18]">
            How We Work With <span className="text-gradient-gold">You</span>
          </h2>
          <p className="mt-2.5 text-pretty text-xs sm:text-sm text-muted max-w-xl mx-auto">
            A clear 3-stage delivery pipeline engineered to turn ambitious brand visions into high-velocity revenue machines.
          </p>
        </Reveal>

        {/* Interactive Theater: 3 Touch-Activated Selectors (Left) + Refined Display (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-stretch">
          
          {/* Left Column: 3 Stage Selector Buttons (Only changes when touched / clicked) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-3 sm:gap-3.5">
            {workStepsData.map((item, index) => {
              const isActive = activeStep === index
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStep(index)}
                  className={`group relative text-left rounded-xl p-3.5 sm:p-4 transition-all duration-200 backdrop-blur-md border cursor-pointer ${
                    isActive
                      ? "border-primary/70 bg-gradient-to-r from-primary/[0.15] to-white/[0.04] shadow-[0_8px_24px_rgba(228,172,35,0.18)] translate-x-1"
                      : "border-white/10 bg-white/[0.02] opacity-75 hover:opacity-100 hover:border-white/20 hover:bg-white/[0.04]"
                  }`}
                >
                  {/* Active Indicator Bar on Left */}
                  <div
                    className={`absolute left-0 top-2.5 bottom-2.5 w-1 rounded-r transition-all duration-200 ${
                      isActive ? "bg-accent shadow-[0_0_10px_#e4ac23]" : "bg-transparent"
                    }`}
                  />

                  <div className="flex items-center justify-between pb-1.5 border-b border-white/10">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-accent">
                      Phase 0{index + 1}
                    </span>
                    <span className="text-[10px] text-muted">
                      Stage {index + 1} of 3
                    </span>
                  </div>

                  <div className="mt-2.5 flex items-start gap-3">
                    <div
                      className={`size-8 shrink-0 rounded-lg flex items-center justify-center font-heading font-black text-xs transition-all duration-200 border ${
                        isActive
                          ? "border-primary bg-primary text-primary-foreground shadow-[0_0_12px_rgba(228,172,35,0.35)]"
                          : "border-white/15 bg-black/40 text-muted"
                      }`}
                    >
                      {item.step}
                    </div>
                    <div>
                      <h3
                        className={`font-heading text-sm sm:text-base font-bold transition-colors ${
                          isActive ? "text-white" : "text-white/85"
                        }`}
                      >
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-muted leading-relaxed line-clamp-2">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Right Column: Clean Live Stage Overview */}
          <div className="lg:col-span-7">
            <div className="relative h-full rounded-2xl border border-primary/30 bg-gradient-to-b from-[#062621]/95 via-[#041d19]/95 to-[#021310]/98 p-5 sm:p-6 shadow-xl backdrop-blur-xl flex flex-col justify-between overflow-hidden">
              
              {/* Header Bar */}
              <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-accent">
                    {currentStage.phase}
                  </span>
                </div>
                <span className="rounded-full border border-primary/25 bg-primary/10 px-2.5 py-0.5 text-[10.5px] font-semibold text-accent">
                  Active Overview
                </span>
              </div>

              {/* Dynamic Content Body */}
              <div
                key={activeStep}
                className="relative z-10 my-4 flex-1 flex flex-col justify-between animate-[fadeIn_0.3s_ease-out]"
              >
                <div>
                  {/* Stage Headline */}
                  <h3 className="font-heading text-lg sm:text-xl lg:text-2xl font-extrabold text-white leading-snug">
                    {currentStage.title}
                  </h3>

                  {/* Stage Narrative */}
                  <p className="mt-2 text-xs sm:text-sm text-muted leading-relaxed">
                    {currentStage.description}
                  </p>

                  {/* Deliverables Checklist Grid */}
                  <div className="mt-4 pt-3.5 border-t border-white/10">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-accent mb-2.5 flex items-center gap-1.5">
                      <ShieldCheck className="size-3.5 text-primary" />
                      Key Deliverables &amp; Outcomes:
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {currentStage.deliverables.map((item) => (
                        <div
                          key={item}
                          className="flex items-start gap-2 rounded-lg border border-white/10 bg-white/[0.025] p-2 text-xs text-foreground/90"
                        >
                          <CheckCircle2 className="size-3.5 shrink-0 text-primary mt-0.5" />
                          <span className="leading-snug text-[11.5px]">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom CTA Row */}
                <div className="mt-5 pt-3.5 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs text-muted">
                    Step {activeStep + 1} of 3 in our client pipeline
                  </span>

                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-4 sm:px-5 py-2 text-xs font-semibold text-primary-foreground shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(228,172,35,0.3)]"
                  >
                    <span>Get Started</span>
                    <ArrowRight className="size-3.5" />
                  </Link>
                </div>

              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  )
}
