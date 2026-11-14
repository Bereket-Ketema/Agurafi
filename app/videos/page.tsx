import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Reveal } from "@/components/reveal"
import { VideoGallery } from "@/components/video-gallery"

export const metadata: Metadata = {
  title: "Videos & Production Showcase | AGURAFI Digital Marketing",
  description:
    "Explore Agurafi's complete collection of cinematic brand commercials, 9:16 high-retention viral reels, 3D motion design, and event coverage.",
}

export default function VideosPage() {
  return (
    <>
      <Header />
      <main className="overflow-hidden pt-24 sm:pt-28 lg:pt-32">
        {/* Videos Page Hero Section with Blurred Showcase Pipeline Background */}
        <section className="relative pb-16 pt-12 lg:pb-24 border-b border-white/5 overflow-hidden">
          {/* Dynamic Showcase Background Image with Subtle Depth & Soft Blur */}
          <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
            <Image
              src="/images/showcase/workflow-pipeline-bg.jpg"
              alt="Agurafi Video Production Showcase Background"
              fill
              priority
              unoptimized
              className="object-cover object-center opacity-20 sm:opacity-25 scale-110 filter blur-[2px]"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#021310] via-[#04201c]/90 to-[#021310]" />
            <div className="absolute inset-0 bg-radial-[circle_at_50%_35%] from-primary/15 via-transparent to-transparent" />

            {/* Deep Ambient Lighting & Glows */}
            <div
              className="pointer-events-none absolute left-10 top-0 size-[600px] rounded-full"
              style={{ background: "radial-gradient(circle, rgba(228,172,35,0.18), transparent 65%)" }}
            />
            <div
              className="pointer-events-none absolute right-12 bottom-0 size-[450px] rounded-full"
              style={{ background: "radial-gradient(circle, rgba(16,185,129,0.14), transparent 70%)" }}
            />

            {/* Subtle Agurafi 3D Logo Watermark in Background */}
            <div className="absolute -right-20 top-1/2 -translate-y-1/2 size-96 opacity-[0.06] pointer-events-none select-none">
              <Image
                src="/images/branding/agurafi-3d-logo.png"
                alt="Agurafi 3D Logo Watermark"
                fill
                unoptimized
                className="object-contain"
              />
            </div>
          </div>

          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
              {/* Left Column: Heading and Clean Editorial Subtitle */}
              <Reveal className="lg:col-span-7 text-left">
                <h1 className="text-balance font-heading text-3xl sm:text-4xl lg:text-[48px] font-extrabold leading-[1.12] text-foreground">
                  Explore Our <span className="text-gradient-gold">Video Collection</span>
                </h1>

                <p className="mt-4 text-pretty text-sm sm:text-base leading-relaxed text-muted/95 max-w-xl">
                  Discover our full spectrum of cinematic brand stories, 9:16 vertical reels, 3D motion graphics,
                  and on-location commercial productions engineered to capture attention and scale modern brands.
                </p>
              </Reveal>

              {/* Right Column: Hero Agurafi 3D Logo Visual */}
              <div className="lg:col-span-5 relative flex items-center justify-center lg:justify-end">
                <Reveal delay={150}>
                  <div className="group relative flex items-center justify-center">
                    {/* Radial Atmospheric Glow */}
                    <div
                      className="pointer-events-none absolute size-64 sm:size-80 rounded-full opacity-35 blur-[70px] transition-opacity duration-700 group-hover:opacity-55"
                      style={{ background: "radial-gradient(circle, #e4ac23 0%, rgba(16,185,129,0.3) 55%, transparent 75%)" }}
                    />

                    {/* 3D Agurafi Brand Visual */}
                    <div className="relative size-56 sm:size-72 lg:size-80 transition-transform duration-700 ease-out group-hover:scale-105">
                      <Image
                        src="/images/branding/agurafi-3d-logo.png"
                        alt="Agurafi 3D Brand Logo"
                        fill
                        priority
                        unoptimized
                        className="object-contain drop-shadow-[0_20px_45px_rgba(228,172,35,0.3)] filter"
                      />
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* Video Gallery Section with Showcase Pipeline Background & Filter Pills */}
        <VideoGallery />

        {/* Final CTA Section with Soft Blurred Background & Agurafi Logo Watermark */}
        <section className="relative py-20 lg:py-28 overflow-hidden border-t border-white/10">
          <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
            <Image
              src="/images/showcase/workflow-pipeline-bg.jpg"
              alt="Agurafi Digital Workflow Pipeline"
              fill
              unoptimized
              className="object-cover object-center opacity-20 sm:opacity-25 scale-110 filter blur-[2px]"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#04201c] via-[#021310]/85 to-[#04201c]" />
            <div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 size-[600px] rounded-full opacity-20 blur-[130px]"
              style={{ background: "radial-gradient(circle, #e4ac23, transparent 70%)" }}
            />
            {/* Subtle Brand Logo Watermark */}
            <div className="absolute -right-20 top-1/2 -translate-y-1/2 size-96 opacity-[0.06] pointer-events-none select-none">
              <Image
                src="/images/branding/agurafi-3d-logo.png"
                alt="Agurafi 3D Logo Watermark"
                fill
                unoptimized
                className="object-contain"
              />
            </div>
          </div>

          <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <Reveal>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-[34px] font-extrabold tracking-tight text-foreground">
                Ready to Bring Your <span className="text-gradient-gold">Brand Story to Life?</span>
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-sm sm:text-base text-muted leading-relaxed">
                Whether you need high-energy short-form social content, broadcast-quality commercials, or 3D product animations, our production team is ready to execute.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-primary to-[#c68c12] px-8 py-3.5 text-sm font-semibold text-primary-foreground shadow-[0_10px_30px_rgba(228,172,35,0.35)] transition-all hover:-translate-y-0.5"
                >
                  Start Your Video Project
                  <ArrowRight className="size-4" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-8 py-3.5 text-sm font-semibold text-foreground backdrop-blur-md transition-all hover:bg-white/12 hover:border-white/40"
                >
                  Explore All Services
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
