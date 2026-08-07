"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const slides = [
  {
    image: "/images/slide1.png",
    title: "Make space for prayer, wherever you are",
    subtitle: "Arrange a live Hindu ceremony with trusted priests, clear guidance and the warmth of your own home at the centre of it all.",
    label: "Live online ceremonies",
  },
  {
    image: "/images/slide2.png",
    title: "Be part of a temple ritual from anywhere",
    subtitle: "Send your sankalp to a sacred temple and join the offering live, with updates shared back to your family.",
    label: "Temple offerings",
  },
  {
    image: "/images/slide3.png",
    title: "Read the signs with a calmer mind",
    subtitle: "Explore your birth chart, relationship questions and practical graha remedies through thoughtful Vedic astrology consultations.",
    label: "Vedic astrology",
  },
  {
    image: "/images/slide4.png",
    title: "A quieter beginning through Rudrabhishek",
    subtitle: "Join a Shiva abhishekam led by experienced priests and receive a simple, guided experience for your family.",
    label: "Sacred rituals",
  },
]

export function HomeHero() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setIndex((value) => (value + 1) % slides.length), 6500)
    return () => clearInterval(timer)
  }, [])

  const go = (direction: number) => setIndex((value) => (value + direction + slides.length) % slides.length)
  const slide = slides[index]

  return (
    <section className="relative overflow-hidden bg-primary">
      <div className="mx-auto grid min-h-[620px] max-w-7xl lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative z-10 flex items-center px-6 py-16 text-primary-foreground md:px-12 lg:px-16 lg:py-24">
          <div className="max-w-xl">
            <div className="mb-8 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              <span className="h-px w-10 bg-accent" />
              {slide.label}
            </div>
            <h1 className="text-balance font-serif text-5xl font-semibold leading-[1.02] md:text-6xl lg:text-7xl">
              {slide.title}
            </h1>
            <p className="mt-7 max-w-md text-pretty text-base leading-7 text-primary-foreground/75 md:text-lg">
              {slide.subtitle}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Button size="lg" className="rounded-full bg-accent px-6 text-accent-foreground hover:bg-accent/90">
                <Link href="/booking">Begin your booking</Link>
                <ArrowRight className="ml-2 size-4" />
              </Button>
              <Link href="/pooja-services" className="text-sm font-semibold text-primary-foreground/80 underline decoration-accent/60 underline-offset-4 hover:text-accent">
                Explore services
              </Link>
            </div>
            <div className="mt-14 flex items-center gap-5">
              <div className="flex gap-2">
                {slides.map((item, itemIndex) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => setIndex(itemIndex)}
                    aria-label={`Show ${item.label}`}
                    className={`h-1.5 rounded-full transition-all ${itemIndex === index ? "w-10 bg-accent" : "w-4 bg-primary-foreground/30"}`}
                  />
                ))}
              </div>
              <span className="text-xs text-primary-foreground/60">0{index + 1} / 0{slides.length}</span>
            </div>
          </div>
        </div>

        <div className="relative min-h-[360px] overflow-hidden lg:min-h-full">
          {slides.map((item, itemIndex) => (
            <div key={item.image} className="absolute inset-0 transition-opacity duration-1000" style={{ opacity: itemIndex === index ? 1 : 0 }} aria-hidden={itemIndex !== index}>
              <Image src={item.image} alt={item.title} fill priority={itemIndex === 0} className="object-cover" />
            </div>
          ))}
          <div className="absolute inset-0 bg-linear-to-r from-primary via-transparent to-transparent lg:from-primary/90 lg:via-primary/10" />
          <div className="absolute inset-x-6 bottom-6 flex justify-between lg:inset-x-auto lg:right-8 lg:top-1/2 lg:bottom-auto lg:-translate-y-1/2 lg:flex-col lg:gap-2">
            <button type="button" onClick={() => go(-1)} aria-label="Previous slide" className="flex size-11 items-center justify-center rounded-full border border-primary-foreground/40 bg-primary/20 text-primary-foreground backdrop-blur transition-colors hover:bg-accent hover:text-accent-foreground">
              <ChevronLeft className="size-5" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next slide" className="flex size-11 items-center justify-center rounded-full border border-primary-foreground/40 bg-primary/20 text-primary-foreground backdrop-blur transition-colors hover:bg-accent hover:text-accent-foreground">
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
