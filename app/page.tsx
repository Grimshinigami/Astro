"use client";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { HomeHero } from "@/components/home/home-hero";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { poojaServices, storeCategories, grahaRemedies } from "@/lib/content";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

const poojaCategories = [
  {
    title: "Wellbeing & Renewal",
    subtitle: "Prayerful support for a healthier rhythm",
    image: "/images/health-heal.webp",
    link: "/health-healing",
  },
  {
    title: "Prosperity & New Beginnings",
    subtitle: "Invite steadiness, opportunity and growth",
    image: "/images/wealth.png",
    link: "/wealth-prosperity",
  },
  {
    title: "Learning & Purpose",
    subtitle: "Clarity for study, work and ambition",
    image: "/images/career.png",
    link: "/career-education-success",
  },
  {
    title: "Love & Family Harmony",
    subtitle: "Nurture trust, connection and togetherness",
    image: "/images/love.webp",
    link: "/love-marriage-relationships",
  },
  {
    title: "Protection & Peace",
    subtitle: "A grounded ritual for courage and calm",
    image: "/images/protection.jpg",
    link: "/protection-from-negativity",
  },
  {
    title: "Festivals & Milestones",
    subtitle: "Mark the moments your family remembers",
    image: "/images/festival.webp",
    link: "/health-healing",
  },
  {
    title: "Stillness & Devotion",
    subtitle: "Create a little more room for prayer",
    image: "/images/peace.webp",
    link: "/health-healing",
  },
];

const poojaServicesCategories = [
  {
    title: "Deity Ceremonies",
    description:
      "Offer focused prayers to Shiva, Ganesha, Lakshmi, Durga, Hanuman, Saraswati and the deities closest to your family.",
    image: "/images/categories/god&goddesspooja.jpg",
    href: "/pooja-services/god-goddess-poojas",
  },
  {
    title: "Festival Worship",
    description:
      "Keep Diwali, Navratri, Ganesh Chaturthi, Janmashtami and other festive days close through a guided Vedic observance.",
    image: "/images/categories/festivalpooja.jpg",
    href: "/pooja-services/festival-poojas",
  },
  {
    title: "Life Chapter Ceremonies",
    description:
      "Welcome a new home, name a child, celebrate a birthday or honour a marriage with rituals shaped around your occasion.",
    image: "/images/categories/occassionpooja.jpg",
    href: "/pooja-services/special-occasion-poojas",
  },
  {
    title: "Shiva Abhishekam",
    description:
      "Join a reverent Rudrabhishek or Maha Mrityunjaya jaap for a moment of clarity, surrender and renewed strength.",
    image: "/images/categories/rudrabhishek.jpg",
    href: "/pooja-services/rudrabhishek-poojas",
  },
  {
    title: "Sacred Temple Traditions",
    description:
      "Request revered deity and temple rituals such as Baglamukhi, Kamakhya Devi, Mahakal, Jagannath and Maa Vaishno Devi worship.",
    image: "/images/categories/sacred-pooja.jpg",
    href: "/pooja-services/special-sacred-poojas",
  },
  {
    title: "Temple Offerings",
    description:
      "Send your sankalp for an Abhishekam, Archana, Homam or special seva performed by experienced temple priests.",
    image: "/images/categories/temple.jpg",
    href: "/temple-poojas",
  },
  {
    title: "Vedic Astrology Guidance",
    description:
      "Explore your birth chart, timing and practical remedies through a calm, personal conversation with an experienced astrologer.",
    image: "/images/categories/astrology.jpg",
    href: "/astrology",
  },
];

export default function HomePage() {
  const router = useRouter();

  return (
    <>
      <HomeHero />

      {/* Highlights */}
<section className="border-b border-primary/15 bg-background py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Find your starting point</p>
              <h2 className="mt-3 font-serif text-3xl text-primary md:text-4xl">Start with what matters to you</h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-muted-foreground">A simple way to find the kind of support, ceremony or guidance your family is looking for.</p>
          </div>

          <div className="flex snap-x gap-4 overflow-x-auto pb-4 lg:grid lg:grid-cols-7 lg:overflow-visible">
            {poojaCategories.map((item) => (
              <Link
                key={item.title}
                href={item.link}
                className="group min-w-[190px] snap-start overflow-hidden rounded-[24px] border border-border bg-card p-2 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg lg:min-w-0"
              >
                <div className="overflow-hidden rounded-xl">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="aspect-square w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                </div>

                <div className="pt-2 text-center">
                  <h3 className="mt-3 font-serif text-base font-semibold leading-tight text-primary">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {item.subtitle}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto mt-10 mb-5 max-w-7xl px-4 sm:mt-16 sm:px-6">
        <div className="relative overflow-hidden border-2 border-primary/20">
          {/* Video */}
          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 h-full w-full object-cover"
          >
            <source src="/images/rudrabhishek.mp4" type="video/mp4" />
          </video>

          {/* Background Image */}
          {/* <Image
            src="/images/bg-banner1.png" // Your image path
            alt="Sacred Temple Ritual"
            fill
            priority
            className="object-cover"
          /> */}

          {/* Overlay */}
          <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/40 to-black/20" />

          <div className="relative flex min-h-80 items-center px-8 py-10 md:px-14">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-background px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                <Image
                  src="/images/om.png"
                  alt="Om"
                  width={16}
                  height={16}
                  className="object-contain"
                />
                Shravan Month Special
              </span>

              <h2 className="mt-5 font-serif text-3xl font-semibold leading-tight text-white md:text-4xl">
                Book your
                <span className="block text-accent">
                  Sacred Rudrabhishek
                </span>
              </h2>

              <p className="mt-4 text-base leading-7 text-white/80">
                Celebrate the holy month of Shravan with an authentic
                Rudrabhishek performed by experienced Vedic priests. Receive
                personalized sankalp prashad and divine blessings.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  onClick={() => router.push("/booking")}
                  className="rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-foreground transition hover:opacity-90"
                >
                  Book your Rudrabhishek
                </button>

                <button
                  onClick={() => router.push("/pooja-services")}
                  className="rounded-full border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-medium text-white backdrop-blur hover:bg-white/20"
                >
                  View Services
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* pooja services */}
      <section className="relative overflow-hidden border-b border-primary/15 py-16 sm:py-24">
        {/* Background Decoration */}
        <div className="absolute inset-0 -z-10 bg-linear-to-b from-secondary/30 via-background to-background" />

        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Explore Categories"
            title="Choose a ceremony that feels personal"
            description="Explore rituals for milestones, wellbeing, devotion and new beginnings — each arranged with practical details and priest-led care."
          />

          <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-12">
            {poojaServicesCategories.map((category) => (
              <Link
                key={category.title}
                href={category.href}
                className="group overflow-hidden rounded-[28px] border border-border bg-card shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl xl:col-span-4 first:xl:col-span-8 first:xl:row-span-2"
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden first:xl:h-full">
                  <Image
                    src={category.image}
                    alt={category.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-linear-to-t from-black/80 via-primary/25 to-transparent" />

                  {/* Title on Image */}
                  <div className="absolute bottom-6 left-6 right-6">
                    <h3 className="font-serif text-3xl font-semibold text-white">
                      {category.title}
                    </h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-7">
                  <p className="text-sm leading-7 text-muted-foreground">
                    {category.description}
                  </p>

                  <div className="mt-6 flex items-center gap-2 font-semibold text-primary transition-all group-hover:gap-3">
                    Explore Category
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Astrology */}
      <section className="border-y-2 border-primary/15 bg-secondary">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2">
          <div className="relative aspect-square w-full max-w-xl">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 30,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-0"
            >
              <Image
                src="/images/chakra2.png"
                alt="Vedic astrology zodiac wheel"
                fill
                className="object-contain drop-shadow-xl"
              />
            </motion.div>
          </div>
          <div>
            <SectionHeading
              eyebrow="Astrology"
              title="Let your chart add perspective"
              align="left"
              description="A birth chart can offer a thoughtful lens on timing, relationships and personal direction. Our consultations turn ancient frameworks into clear, grounded conversations."
            />
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {grahaRemedies.map((g) => (
                <div
                  key={g.planet}
                  className="rounded-lg border border-border bg-card px-4 py-3"
                >
                  <p className="font-medium text-primary">{g.planet}</p>
                  <p className="text-xs text-muted-foreground">{g.theme}</p>
                </div>
              ))}
            </div>
            <Button
              render={<Link href="/astrology" />}
              size="lg"
              className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90"
            >
              Explore Astrology
              <ArrowRight className="ml-2 size-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Foundation + Exports split */}
      <section className="mx-auto grid max-w-7xl gap-8 px-6 py-20 lg:grid-cols-2">
        <div className="relative overflow-hidden rounded-2xl bg-primary text-primary-foreground">
          <Image
            src="/images/foundation-meditation.png"
            alt="Meditation at sunrise"
            width={640}
            height={420}
            className="h-56 w-full object-cover opacity-80"
          />
          <div className="p-8">
            <h3 className="font-serif text-2xl font-bold">The Foundation</h3>
            <p className="mt-3 text-sm leading-relaxed text-primary-foreground/80">
              Meditation, yoga, Vedic studies and Bhagavad Gita classes to
              nurture the mind, body and spirit for seekers of all ages.
            </p>
            <Button
              variant="outline"
              render={<Link href="/foundation" />}
              className="mt-6 border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground"
            >
              Read More <ArrowRight className="ml-2 size-4" />
            </Button>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-border bg-card">
          <Image
            src="/images/exports-pooja-items.png"
            alt="Brass pooja items"
            width={640}
            height={420}
            className="h-56 w-full object-cover"
          />
          <div className="p-8">
            <h3 className="font-serif text-2xl font-bold text-primary">
              The Store
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Deity idols, pooja essentials, sacred jewellery and fresh flowers
              — sourced with care and shipped worldwide for your rituals.
            </p>
            <Button
              render={<Link href="/store" />}
              className="mt-6 bg-accent text-accent-foreground hover:text-primary-foreground hover:bg-accent/90"
            >
              Visit Store <ArrowRight className="ml-2 size-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Store categories strip */}
      <section className="border-y border-border bg-secondary/30">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <SectionHeading eyebrow="Store" title="Curated for Your Worship" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {storeCategories.map((c) => (
              <Link
                key={c.title}
                href="/store"
                className="group overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-lg"
              >
                <div className="relative h-44 w-full overflow-hidden">
                  <Image
                    src={c.image || "/placeholder.svg"}
                    alt={c.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-lg font-semibold text-primary">
                    {c.title}
                  </h3>
                  <p className="text-xs font-medium uppercase tracking-wide text-accent">
                    {c.count}
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {c.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div
          className="relative overflow-hidden border-2 border-accent/40 bg-cover bg-center bg-no-repeat px-5 py-12 text-center text-white sm:px-8 sm:py-14"
          style={{
            backgroundImage: "url('/images/home-cta-banner.jpg')",
          }}
        >
          {/* Optional dark overlay */}
          <div className="absolute inset-0 bg-primary/65"></div>

          <div className="relative z-10">
            <h2 className="text-balance font-serif text-3xl font-bold sm:text-4xl">
              Make your next moment meaningful
            </h2>

            <p className="mx-auto mt-4 max-w-xl leading-relaxed text-white/90">
              Whether you seek a pooja, an astrological reading or spiritual
              guidance, our priests are here to help you every step of the way.
            </p>

            <Button
              size="lg"
              className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90"
            >
              <Link href="/contact">Get in Touch</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
