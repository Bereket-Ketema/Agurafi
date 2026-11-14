"use client"

import { useState, useRef, useEffect } from "react"
import Image from "next/image"
import {
  Play,
  Volume2,
  VolumeX,
  Maximize2,
  X,
  Clapperboard,
  Share2,
  Sparkles,
  Film,
  CheckCircle2,
} from "lucide-react"
import { Reveal } from "@/components/reveal"
import { videos, type Video } from "@/data/videos"

const CATEGORIES = [
  "All Videos",
  "Commercial",
  "Social & Creator",
  "Corporate & Event",
  "Motion & 3D",
  "Promotional",
] as const

type Category = (typeof CATEGORIES)[number]

export interface VideoGalleryModalPayload {
  video: Video
  currentTime: number
  isMuted: boolean
  wasPlaying: boolean
  syncBack: (time: number, isPlaying: boolean) => void
}

export function VideoGallery() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("All Videos")
  const [activeModalPayload, setActiveModalPayload] = useState<VideoGalleryModalPayload | null>(null)
  const modalVideoRef = useRef<HTMLVideoElement>(null)

  // Filter videos based on selected category
  const filteredVideos =
    selectedCategory === "All Videos"
      ? videos
      : videos.filter((video) => video.category === selectedCategory)

  // Lock body scroll when modal is open
  useEffect(() => {
    if (activeModalPayload) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [activeModalPayload])

  // Sync initial currentTime & start playback immediately from the same spot
  useEffect(() => {
    if (activeModalPayload && modalVideoRef.current) {
      const vid = modalVideoRef.current
      vid.currentTime = activeModalPayload.currentTime || 0
      vid.muted = activeModalPayload.isMuted
      vid.play().catch(() => {})
    }
  }, [activeModalPayload])

  // Close modal and sync time back to inline card
  const closeModal = () => {
    if (!activeModalPayload) return
    const modalVid = modalVideoRef.current
    const finalTime = modalVid ? modalVid.currentTime : activeModalPayload.currentTime
    const wasPlaying = modalVid ? !modalVid.paused : false

    if (modalVid) {
      modalVid.pause()
    }

    activeModalPayload.syncBack(finalTime, wasPlaying)
    setActiveModalPayload(null)
  }

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeModal()
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [activeModalPayload])

  const handleModalLoadedMetadata = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    if (activeModalPayload) {
      e.currentTarget.currentTime = activeModalPayload.currentTime || 0
      e.currentTarget.muted = activeModalPayload.isMuted
      e.currentTarget.play().catch(() => {})
    }
  }

  return (
    <section className="relative py-12 lg:py-20 overflow-hidden">
      {/* Dynamic Background Image & Depth Overlay */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <Image
          src="/images/showcase/workflow-pipeline-bg.jpg"
          alt="Agurafi Video Portfolio Background"
          fill
          unoptimized
          className="object-cover object-center opacity-20 sm:opacity-25 scale-110 filter blur-[2px]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#021310] via-[#04201c]/90 to-[#021310]" />
        <div className="absolute inset-0 bg-radial-[circle_at_50%_35%] from-primary/15 via-transparent to-transparent" />
        {/* Subtle Brand Logo Watermarks */}
        <div className="absolute -left-20 top-1/4 size-96 opacity-[0.05] pointer-events-none select-none">
          <Image
            src="/images/branding/agurafi-3d-logo.png"
            alt="Agurafi 3D Logo Watermark"
            fill
            unoptimized
            className="object-contain"
          />
        </div>
        <div className="absolute -right-20 bottom-1/4 size-96 opacity-[0.05] pointer-events-none select-none">
          <Image
            src="/images/branding/agurafi-3d-logo.png"
            alt="Agurafi 3D Logo Watermark"
            fill
            unoptimized
            className="object-contain"
          />
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Category Filter Pills */}
        <div className="mb-10 sm:mb-14 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {CATEGORIES.map((category) => {
            const count =
              category === "All Videos"
                ? videos.length
                : videos.filter((v) => v.category === category).length

            if (category !== "All Videos" && count === 0) return null

            const isSelected = selectedCategory === category

            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`group inline-flex items-center gap-2 rounded-full px-4 sm:px-5 py-2 text-xs sm:text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  isSelected
                    ? "bg-gradient-to-br from-primary to-[#c68c12] text-primary-foreground shadow-[0_6px_20px_rgba(228,172,35,0.35)] scale-105"
                    : "border border-white/10 bg-white/[0.04] text-muted hover:border-primary/40 hover:bg-white/[0.08] hover:text-foreground"
                }`}
              >
                <span>{category}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-mono ${
                    isSelected
                      ? "bg-black/25 text-primary-foreground"
                      : "bg-white/10 text-muted group-hover:text-foreground"
                  }`}
                >
                  {count}
                </span>
              </button>
            )
          })}
        </div>

        {/* 3-Column Responsive Video Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 sm:gap-7 lg:gap-8">
          {filteredVideos.map((video, index) => (
            <Reveal key={video.id} delay={((index % 3) + 1) * 50}>
              <GalleryCard
                video={video}
                onOpenModal={(payload) => setActiveModalPayload(payload)}
              />
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox / Video Modal with Continuous Playback Sync */}
      {activeModalPayload && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeModalPayload.video.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 sm:p-6 backdrop-blur-md animate-in fade-in duration-200"
          onClick={closeModal}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-[#06241f] via-[#041a16] to-[#02100d] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <span className="flex size-7 items-center justify-center rounded-lg bg-primary/20 text-accent">
                  <Film className="size-4" />
                </span>
                <div>
                  <h3 className="font-heading text-sm sm:text-base font-bold text-foreground">
                    {activeModalPayload.video.title}
                  </h3>
                  <p className="text-[11px] text-muted">{activeModalPayload.video.clientContext}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close modal"
                className="flex size-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-muted hover:bg-white/10 hover:text-foreground transition-all"
              >
                <X className="size-4.5" />
              </button>
            </div>

            {/* Modal Video Player with Seamless Continued Playback */}
            <div className="relative flex flex-1 items-center justify-center bg-black/90 p-2 sm:p-4">
              <video
                ref={modalVideoRef}
                src={activeModalPayload.video.url}
                poster={activeModalPayload.video.poster || activeModalPayload.video.url.replace(/\.[^/.]+$/, ".jpg")}
                controls
                playsInline
                preload="metadata"
                onLoadedMetadata={handleModalLoadedMetadata}
                className="max-h-[65vh] w-auto max-w-full aspect-[9/16] rounded-xl object-contain shadow-2xl"
              />
            </div>

            {/* Modal Footer Description */}
            {activeModalPayload.video.description && (
              <div className="border-t border-white/10 bg-white/[0.02] px-5 py-3.5 text-xs text-muted flex items-start gap-2">
                <CheckCircle2 className="size-4 text-primary shrink-0 mt-0.5" />
                <span>{activeModalPayload.video.description}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  )
}

interface GalleryCardProps {
  video: Video
  onOpenModal: (payload: VideoGalleryModalPayload) => void
}

function GalleryCard({ video, onOpenModal }: GalleryCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(true)

  const togglePlay = () => {
    if (!videoRef.current) return
    if (isPlaying) {
      videoRef.current.pause()
      setIsPlaying(false)
    } else {
      videoRef.current.play()
      setIsPlaying(true)
    }
  }

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (!videoRef.current) return
    videoRef.current.muted = !isMuted
    setIsMuted(!isMuted)
  }

  const handleExpand = (e: React.MouseEvent) => {
    e.stopPropagation()
    const currentVideo = videoRef.current
    const currentTime = currentVideo ? currentVideo.currentTime : 0
    const wasPlaying = currentVideo ? !currentVideo.paused : isPlaying

    // Immediately pause inline video so only one video plays
    if (currentVideo) {
      currentVideo.pause()
      setIsPlaying(false)
    }

    onOpenModal({
      video,
      currentTime,
      isMuted,
      wasPlaying,
      syncBack: (finalTime: number, shouldResume: boolean) => {
        if (videoRef.current) {
          videoRef.current.currentTime = finalTime
          if (shouldResume) {
            videoRef.current.play().catch(() => {})
            setIsPlaying(true)
          } else {
            videoRef.current.pause()
            setIsPlaying(false)
          }
        }
      },
    })
  }

  const poster = video.poster || video.url.replace(/\.[^/.]+$/, ".jpg")

  const Icon =
    video.tag?.toLowerCase().includes("creator") || video.tag?.toLowerCase().includes("social")
      ? Share2
      : video.tag?.toLowerCase().includes("creative") || video.tag?.toLowerCase().includes("motion")
        ? Sparkles
        : Clapperboard

  return (
    <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#0a352f]/90 to-[#041d19]/95 p-4 sm:p-5 backdrop-blur-md transition-all duration-300 hover:border-primary/50 hover:shadow-[0_20px_50px_rgba(0,0,0,0.45)] hover:-translate-y-1">
      {/* Top Meta Details */}
      <div className="mb-3.5 flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="flex size-7 items-center justify-center rounded-lg bg-primary/20 text-accent">
            <Icon className="size-3.5" />
          </span>
          <span className="text-xs font-bold text-foreground">
            {video.tag || "Production Showcase"}
          </span>
        </div>

        <button
          type="button"
          onClick={handleExpand}
          aria-label={`Expand ${video.title} into theater modal`}
          className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-muted hover:border-primary/40 hover:bg-primary/10 hover:text-accent transition-all"
        >
          <Maximize2 className="size-3" />
          <span>Expand</span>
        </button>
      </div>

      {/* Video Player Display - 9:16 Vertical Aspect Ratio */}
      <div
        className="relative mx-auto h-[400px] sm:h-[430px] aspect-[9/16] w-full max-w-[340px] cursor-pointer overflow-hidden rounded-xl border border-white/15 bg-black/85 shadow-2xl"
        onClick={togglePlay}
      >
        <video
          ref={videoRef}
          src={video.url}
          poster={poster}
          playsInline
          loop
          muted={isMuted}
          preload="metadata"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        />

        {/* Ambient Dark Gradient Overlays */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/30" />

        {/* Central Play/Pause Watermark Overlay (shows when paused) */}
        {!isPlaying && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/35 backdrop-blur-[1px] transition-all">
            <div className="flex size-14 items-center justify-center rounded-full border-2 border-primary/80 bg-primary/30 text-white shadow-[0_0_25px_rgba(228,172,35,0.45)] transition-transform hover:scale-110 active:scale-95">
              <Play className="ml-1 size-6 fill-white text-white" />
            </div>
          </div>
        )}

        {/* Floating Sound Toggle Control */}
        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? "Unmute video" : "Mute video"}
          className="absolute top-3 right-3 z-20 flex size-9 items-center justify-center rounded-full border border-white/20 bg-black/65 text-white backdrop-blur-md transition-all hover:bg-black/90 hover:scale-105 active:scale-95"
        >
          {isMuted ? <VolumeX className="size-4 text-muted-foreground" /> : <Volume2 className="size-4 text-accent" />}
        </button>

        {/* Playback Badge on Video */}
        <div className="absolute bottom-3 left-3 right-3 z-10 flex items-center justify-between text-white">
          <div className="flex items-center gap-1.5 rounded-md bg-black/60 px-2 py-0.5 backdrop-blur-md border border-white/10 text-[10.5px]">
            <span className="size-1.5 rounded-full bg-primary" />
            <span className="font-medium text-white/90">{isPlaying ? "Playing" : "Click to Play"}</span>
          </div>
          <span className="text-[10px] text-white/70 bg-black/50 px-2 py-0.5 rounded backdrop-blur-md">
            HD 1080p
          </span>
        </div>
      </div>

      {/* Bottom Text Area */}
      <div className="mt-4 pt-3 border-t border-white/5">
        <h3 className="font-heading text-sm sm:text-base font-bold text-foreground group-hover:text-accent transition-colors line-clamp-1">
          {video.title}
        </h3>
        <p className="mt-1 text-xs text-muted line-clamp-2 leading-relaxed">
          {video.description || video.clientContext || "Agurafi Production Showcase"}
        </p>

        {/* Quick Watch Action */}
        <div className="mt-3.5 flex items-center justify-between border-t border-white/5 pt-2.5">
          <span className="text-[11px] font-mono text-accent/80">
            {video.category || "Production"}
          </span>
          <button
            type="button"
            onClick={togglePlay}
            className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:text-accent transition-colors"
          >
            <span>{isPlaying ? "Pause" : "Watch Reel"}</span>
            <Play className={`size-3 ${isPlaying ? "fill-current" : ""}`} />
          </button>
        </div>
      </div>
    </div>
  )
}
