import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Clapperboard, Sparkles } from "lucide-react"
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
        {/* Videos Page Hero Section */}
        <section className="relative pb-14 pt-10 lg:pb-20 bg-gradient-to-b from-[#021310] via-[#04201c] to-[#021310] border-b border-white/5">
          {/* Ambient Glows */}
          <div
            className="pointer-events-none absolute left-1/2 top-0 -z-10 size-[650px] -translate-x-1/2 rounded-full"
            style={{ background: "radial-gradient(circle, rgba(228,172,35,0.18), transparent 65%)" }}
          />
          <div
            className="pointer-events-none absolute right-12 bottom-0 -z-10 size-[450px] rounded-full"
            style={{ background: "radial-gradient(circle, rgba(16,185,129,0.12), transparent 70%)" }}
          />

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="mx-auto max-w-3xl text-center">
              {/* Badge */}
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold text-accent">
                <Clapperboard className="size-3.5" />
                <span>Production Portfolio</span>
                <span className="size-1 rounded-full bg-accent" />
                <span>10 Featured Works</span>
              </div>

              <h1 className="text-balance font-heading text-2xl sm:text-3xl lg:text-[42px] font-extrabold leading-tight">
                Explore Our <span className="text-gradient-gold">Video Collection</span>
              </h1>

              <p className="mt-4 text-pretty text-sm sm:text-base leading-relaxed text-muted max-w-2xl mx-auto">
                Discover our full spectrum of cinematic brand stories, 9:16 vertical reels, 3D motion graphics,
                and on-location commercial productions engineered to capture attention and scale modern brands.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Video Gallery Section with Filter Pills and 3-Column Responsive Grid */}
        <VideoGallery />

        {/* Final CTA Section */}
        <section className="relative py-16 lg:py-24 overflow-hidden border-t border-white/10">
          <div className="absolute inset-0 -z-10">
            <Image
              src="/images/about/about-studio-bg.jpg"
              alt="Creative Agency Studio"
              fill
              unoptimized
              className="object-cover object-center opacity-25 filter blur-[1px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/85 to-background" />
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 size-[500px] rounded-full opacity-20 blur-[100px]"
              style={{ background: "radial-gradient(circle, #e4ac23, transparent 70%)" }}
            />
          </div>

          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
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

