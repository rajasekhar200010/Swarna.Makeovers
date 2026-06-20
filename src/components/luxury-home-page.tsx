"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ChevronDown,
  ChevronRight,
  Instagram,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
  Sparkles,
  Star,
  Sun,
  X
} from "lucide-react";
import { useTheme } from "next-themes";

const sectionReveal = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
  }
};

const staggerParent = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12
    }
  }
};

const cardReveal = {
  hidden: { opacity: 0, y: 24, scale: 0.98 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
  }
};

const navItems = ["About", "Services", "Portfolio", "Testimonials", "Packages", "Booking", "FAQ", "Contact"];

const instagramProfile = "https://www.instagram.com/swarna.makeovers";
const instagramReels = "https://www.instagram.com/swarna.makeovers/reels";

type InstagramMediaItem = {
  id: string;
  media_type: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
  media_url?: string;
  thumbnail_url?: string;
  permalink: string;
  caption?: string;
};

const profileSummary =
  "Dedicated and passionate beautician with over 3 years of hands-on experience in skin care, makeup artistry, saree draping (including pre-pleating), and hair styling. Committed to enhancing clients' appearance and boosting confidence with professional beauty treatments and personal care services.";

const keySkills = [
  "Makeup Artistry (Bridal & Party)",
  "Saree Draping & Pre-Pleating",
  "Skin Care Treatments",
  "Hair Styling (Traditional & Modern)",
  "Client Consultation & Grooming Advice",
  "Hygiene & Salon Safety Practices"
];

const experiences = [
  {
    salon: "Glam Studios Unisex Salon - Madanapalli",
    role: "Beautician",
    tenure: "2.6 years",
    points: [
      "Delivered a range of skin, hair, and makeup services",
      "Specialized in bridal makeup and saree styling",
      "Earned consistent praise from clients"
    ]
  },
  {
    salon: "The Muse Unisex Salon - TC Palya, Bangalore",
    role: "Beautician",
    tenure: "3 months",
    points: [
      "Served an urban clientele with diverse beauty needs",
      "Collaborated with senior artists on bridal and event styling"
    ]
  }
];

const services = [
  {
    title: "Bridal Makeup",
    price: "From Rs 25,000",
    image: "/images/traditional/service-bridal.jpg",
    desc: "Flawless bridal glam with skin prep, draping touchups, and premium lashes."
  },
  {
    title: "Engagement Makeup",
    price: "From Rs 15,000",
    image: "/images/traditional/service-engagement.jpg",
    desc: "Soft radiant elegance curated for daylight ceremonies and portraits."
  },
  {
    title: "Reception Makeup",
    price: "From Rs 18,000",
    image: "/images/traditional/service-reception.jpg",
    desc: "Statement evening glam with sculpted complexion and luxe glow."
  },
  {
    title: "Party Makeup",
    price: "From Rs 8,000",
    image: "/images/traditional/service-party.jpg",
    desc: "Quick camera-ready looks for social events and celebrations."
  }
];

const portfolioItems = [
  "/images/traditional/portfolio-1.jpg",
  "/images/traditional/portfolio-2.jpg",
  "/images/traditional/portfolio-3.jpg",
  "/images/traditional/portfolio-4.jpg",
  "/images/traditional/portfolio-5.jpg",
  "/images/traditional/portfolio-6.jpg"
];

const testimonials = [
  {
    name: "Riya Shah",
    event: "Bridal",
    text: "I felt like the best version of myself and it lasted all day.",
    image: "/images/traditional/testimonial-1.jpg"
  },
  {
    name: "Meera Patel",
    event: "Engagement",
    text: "Elegant, modern, and exactly what I envisioned.",
    image: "/images/traditional/testimonial-2.jpg"
  },
  {
    name: "Aanya Kapoor",
    event: "Reception",
    text: "Super professional team and beautiful skin finish.",
    image: "/images/traditional/testimonial-3.jpg"
  }
];

const faqItems = [
  {
    q: "How far in advance should I book?",
    a: "For wedding dates, booking 2 to 6 months in advance is recommended."
  },
  {
    q: "Do you travel for events?",
    a: "Yes, city and destination travel is available with transparent charges."
  },
  {
    q: "Which makeup brands do you use?",
    a: "Dior, Charlotte Tilbury, Huda Beauty, MAC, and NARS."
  }
];

const packages = [
  {
    name: "Bridal Package",
    price: "Rs 35,000",
    popular: false,
    features: ["HD or Airbrush", "Hairstyling", "Draping", "Lashes"]
  },
  {
    name: "Premium Package",
    price: "Rs 50,000",
    popular: true,
    features: ["Bridal + Reception", "Airbrush base", "Luxury prep", "Assistant support"]
  },
  {
    name: "Party Package",
    price: "Rs 12,000",
    popular: false,
    features: ["HD makeup", "Quick hairdo", "Lashes", "2.5 hour service"]
  }
];

export function LuxuryHomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [lightbox, setLightbox] = useState<string | null>(null);
  const [instagramMedia, setInstagramMedia] = useState<InstagramMediaItem[]>([]);
  const [instagramLive, setInstagramLive] = useState(false);
  const { theme, setTheme } = useTheme();

  const waLink = useMemo(
    () => "https://wa.me/919876543210?text=Hi%2C%20I%20would%20like%20to%20book%20an%20appointment",
    []
  );

  useEffect(() => {
    const loadInstagram = async () => {
      try {
        const response = await fetch("/api/instagram", { method: "GET" });
        const data = (await response.json()) as {
          live: boolean;
          media: InstagramMediaItem[];
        };
        setInstagramLive(Boolean(data.live));
        setInstagramMedia(Array.isArray(data.media) ? data.media : []);
      } catch {
        setInstagramLive(false);
      }
    };

    loadInstagram();
  }, []);

  return (
    <div className="relative overflow-x-clip">
      <header className="sticky top-0 z-[70] border-b border-rosegold/15 bg-ivory/90 backdrop-blur dark:bg-zinc-950/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <a href="#top" className="text-lg font-semibold tracking-wide">Swarna Makeovers</a>
          <nav className="hidden items-center gap-5 text-sm md:flex">
            {navItems.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-rosegold">{item}</a>
            ))}
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="rounded-full border border-rosegold/30 p-2"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </nav>
          <button className="md:hidden" onClick={() => setMenuOpen((p) => !p)} aria-label="Menu">
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main id="top">
        <section className="relative min-h-screen overflow-hidden" id="hero">
          <Image
            src="/images/traditional/portfolio-1.jpg"
            alt="Luxury bridal makeup look"
            fill
            priority
            className="object-cover object-center"
            style={{ objectPosition: "center top" }}
          />
          <div className="hero-veil absolute inset-0" />
          <motion.div
            className="floating-orb absolute left-[8%] top-[14%] h-48 w-48 rounded-full bg-champagne/25 blur-3xl"
            animate={{ y: [0, -24, 0], x: [0, 16, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="floating-orb absolute bottom-[18%] right-[6%] h-64 w-64 rounded-full bg-rosegold/25 blur-3xl"
            animate={{ y: [0, 22, 0], x: [0, -14, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          />
          <div className="section-shell relative z-10 flex min-h-screen items-center">
            <motion.div initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }}>
              <p className="mb-3 inline-flex rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.35em] text-blush backdrop-blur-sm">
                K SWARNA LATHA • MAKE UP ARTIST
              </p>
              <h1 className="max-w-3xl text-4xl font-semibold text-white sm:text-5xl lg:text-7xl">
                Timeless Bridal Beauty with Cinematic Glam
              </h1>
              <p className="mt-5 max-w-xl text-base text-zinc-200 sm:text-lg">
                Premium Indian traditional looks for weddings, engagements, events, and photoshoots.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-rosegold px-6 py-3 text-sm font-semibold text-white shadow-xl shadow-rosegold/30 transition hover:-translate-y-0.5 hover:bg-rosegold/90"
                >
                  Book Your Slot
                  <ChevronRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
                </a>
                <a
                  href="#portfolio"
                  className="inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:-translate-y-0.5 hover:bg-white/20"
                >
                  View Portfolio
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        <motion.section
          id="about"
          className="section-shell"
          variants={sectionReveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.22 }}
        >
          <div className="mb-12 grid gap-6 lg:grid-cols-2">
            <motion.article
              className="relative overflow-hidden rounded-3xl p-8"
              whileHover={{ y: -4 }}
              style={{
                background: "linear-gradient(135deg, rgba(212,163,115,0.15) 0%, rgba(233,196,106,0.08) 100%)",
                border: "1px solid rgba(212, 163, 115, 0.3)"
              }}
            >
              <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-rosegold/5 blur-3xl" />
              <div className="absolute -bottom-12 -left-12 h-40 w-40 rounded-full bg-champagne/5 blur-3xl" />
              <div className="relative z-10">
                <p className="inline-block rounded-full bg-rosegold/20 px-4 py-1 text-xs uppercase tracking-[0.3em] text-rosegold backdrop-blur-sm">
                  Master Artist Profile
                </p>
                <h2 className="mt-4 text-4xl sm:text-5xl font-semibold text-charcoal dark:text-white">
                  K Swarna Latha
                </h2>
                <p className="mt-4 border-l-2 border-rosegold pl-4 text-sm leading-relaxed text-charcoal/80 dark:text-zinc-300">
                  {profileSummary}
                </p>
                <div className="mt-8">
                  <p className="mb-4 text-xs uppercase tracking-[0.25em] text-rosegold/80 font-semibold">Expertise</p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {keySkills.map((skill) => (
                      <motion.div
                        key={skill}
                        className="group flex items-center gap-3 rounded-xl border border-rosegold/25 bg-white/50 px-4 py-3 backdrop-blur-sm dark:bg-zinc-900/50"
                        whileHover={{ scale: 1.05, backgroundColor: "rgba(212, 163, 115, 0.1)" }}
                      >
                        <Sparkles className="h-4 w-4 text-rosegold transition group-hover:scale-125" />
                        <span className="text-xs font-medium text-charcoal dark:text-zinc-200">{skill}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>

            <motion.article
              className="relative overflow-hidden rounded-3xl p-8"
              whileHover={{ y: -4 }}
              style={{
                background: "linear-gradient(135deg, rgba(43, 43, 43, 0.95) 0%, rgba(30, 24, 18, 0.95) 100%)",
                border: "1px solid rgba(212, 163, 115, 0.2)"
              }}
            >
              <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-rosegold/10 blur-3xl" />
              <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-champagne/10 blur-3xl" />
              <div className="relative z-10">
                <p className="inline-block rounded-full bg-rosegold/30 px-4 py-1 text-xs uppercase tracking-[0.3em] text-champagne backdrop-blur-sm">
                  Get In Touch
                </p>
                <h3 className="mt-4 text-3xl sm:text-4xl font-semibold text-white">
                  Book Your Session
                </h3>
                <p className="mt-2 text-sm text-zinc-300">
                  Available across India for weddings & events
                </p>
                <div className="mt-6 space-y-4">
                  <motion.a
                    href="tel:+919618563638"
                    className="group flex items-center gap-3 rounded-xl border border-rosegold/40 bg-white/10 px-4 py-3 backdrop-blur-sm"
                    whileHover={{ scale: 1.05, backgroundColor: "rgba(212, 163, 115, 0.2)" }}
                  >
                    <Phone className="h-5 w-5 text-rosegold" />
                    <div>
                      <p className="text-xs text-zinc-400">Call</p>
                      <p className="font-semibold text-white">9618563638</p>
                    </div>
                  </motion.a>
                  <motion.a
                    href="mailto:swarnabangaru@gmail.com"
                    className="group flex items-center gap-3 rounded-xl border border-rosegold/40 bg-white/10 px-4 py-3 backdrop-blur-sm"
                    whileHover={{ scale: 1.05, backgroundColor: "rgba(212, 163, 115, 0.2)" }}
                  >
                    <Mail className="h-5 w-5 text-rosegold" />
                    <div>
                      <p className="text-xs text-zinc-400">Email</p>
                      <p className="font-semibold text-white truncate">swarnabangaru@gmail.com</p>
                    </div>
                  </motion.a>
                  <motion.a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 rounded-xl border border-rosegold/40 bg-white/10 px-4 py-3 backdrop-blur-sm"
                    whileHover={{ scale: 1.05, backgroundColor: "rgba(212, 163, 115, 0.2)" }}
                  >
                    <ChevronRight className="h-5 w-5 text-rosegold" />
                    <div>
                      <p className="text-xs text-zinc-400">Message</p>
                      <p className="font-semibold text-white">WhatsApp Chat</p>
                    </div>
                  </motion.a>
                </div>
              </div>
            </motion.article>
          </div>
        </motion.section>

        <motion.section
          id="services"
          className="section-shell"
          variants={sectionReveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="mb-8 flex items-end justify-between">
            <h2 className="text-3xl sm:text-4xl">Signature Services</h2>
            <a href={waLink} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-rosegold">
              WhatsApp CTA <ChevronRight className="inline h-4 w-4" />
            </a>
          </div>
          <motion.div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4" variants={staggerParent} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
            {services.map((service) => (
              <motion.article variants={cardReveal} whileHover={{ y: -8, scale: 1.01 }} key={service.title} className="luxe-card group overflow-hidden rounded-2xl">
                <div className="relative h-48 overflow-hidden">
                  <Image src={service.image} alt={service.title} fill className="object-cover transition duration-500 group-hover:scale-110" />
                </div>
                <div className="p-4">
                  <h3 className="text-xl">{service.title}</h3>
                  <p className="mt-2 text-sm text-charcoal/80 dark:text-zinc-300">{service.desc}</p>
                  <p className="mt-3 text-sm font-semibold text-rosegold">{service.price}</p>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </motion.section>

        <motion.section
          id="experience"
          className="section-shell"
          variants={sectionReveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.22 }}
        >
          <h2 className="text-3xl sm:text-4xl">Experience</h2>
          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            {experiences.map((item) => (
              <article key={item.salon} className="luxe-card rounded-2xl p-5">
                <p className="text-xs uppercase tracking-[0.22em] text-rosegold">{item.tenure}</p>
                <h3 className="mt-2 text-xl">{item.salon}</h3>
                <p className="text-sm font-semibold text-charcoal/80 dark:text-zinc-300">{item.role}</p>
                <ul className="mt-3 space-y-2 text-sm text-charcoal/80 dark:text-zinc-300">
                  {item.points.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <Sparkles className="mt-0.5 h-4 w-4 text-champagne" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </motion.section>

        <motion.section
          id="portfolio"
          className="section-shell"
          variants={sectionReveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <h2 className="mb-8 text-3xl sm:text-4xl">Portfolio</h2>
          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
            {portfolioItems.map((src) => (
              <button key={src} onClick={() => setLightbox(src)} className="mb-4 block w-full overflow-hidden rounded-2xl">
                <Image src={src} alt="Portfolio" width={700} height={900} className="h-auto w-full transition duration-500 hover:scale-105" />
              </button>
            ))}
          </div>
        </motion.section>

        <motion.section
          id="instagram"
          className="section-shell"
          variants={sectionReveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-rosegold">Instagram</p>
              <h2 className="mt-2 text-3xl sm:text-4xl">@swarna.makeovers</h2>
              <p className="mt-2 text-sm text-charcoal/80 dark:text-zinc-300">
                {instagramLive
                  ? "Live posts loaded from Instagram API."
                  : "Connect token to enable live auto-sync. Showing curated gallery fallback."}
              </p>
            </div>
            <div className="flex gap-2">
              <a
                href={instagramProfile}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-charcoal px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white"
              >
                Open Profile
              </a>
              <a
                href={instagramReels}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-rosegold/35 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em]"
              >
                Watch Reels
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {(instagramMedia.length > 0
              ? instagramMedia.slice(0, 6).map((item) => ({
                  key: item.id,
                  href: item.permalink,
                  src: item.media_type === "VIDEO" ? item.thumbnail_url || item.media_url || "" : item.media_url || item.thumbnail_url || "",
                  caption: item.caption || "Instagram post"
                }))
              : portfolioItems.slice(0, 6).map((src, idx) => ({
                  key: `fallback-${idx}`,
                  href: instagramProfile,
                  src,
                  caption: `Instagram post ${idx + 1}`
                }))
            ).map((item, idx) => (
              <a
                key={item.key}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden rounded-xl"
              >
                <Image
                  src={item.src}
                  alt={item.caption || `Instagram post ${idx + 1}`}
                  width={400}
                  height={400}
                  className="aspect-square w-full object-cover transition duration-500 group-hover:scale-110"
                />
              </a>
            ))}
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <a
              href={instagramReels}
              target="_blank"
              rel="noopener noreferrer"
              className="luxe-card block rounded-2xl p-4"
            >
              <p className="text-xs uppercase tracking-[0.22em] text-rosegold">Video</p>
              <p className="mt-2 text-lg font-semibold">Bridal Transformation Reels</p>
              <p className="mt-1 text-sm text-charcoal/75 dark:text-zinc-300">Tap to watch latest videos on Instagram.</p>
            </a>
            <a
              href={instagramReels}
              target="_blank"
              rel="noopener noreferrer"
              className="luxe-card block rounded-2xl p-4"
            >
              <p className="text-xs uppercase tracking-[0.22em] text-rosegold">Video</p>
              <p className="mt-2 text-lg font-semibold">Makeup Process & Behind The Scenes</p>
              <p className="mt-1 text-sm text-charcoal/75 dark:text-zinc-300">Open reels for process videos and client looks.</p>
            </a>
          </div>
        </motion.section>

        <motion.section
          id="testimonials"
          className="section-shell"
          variants={sectionReveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.22 }}
        >
          <h2 className="text-3xl sm:text-4xl">Client Love</h2>
          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            {testimonials.map((item) => (
              <motion.article key={item.name} whileHover={{ y: -6 }} className="luxe-card rounded-2xl p-5">
                <div className="flex items-center gap-3">
                  <Image src={item.image} alt={item.name} width={54} height={54} className="h-14 w-14 rounded-full object-cover" />
                  <div>
                    <p className="font-semibold">{item.name}</p>
                    <p className="text-xs text-charcoal/70 dark:text-zinc-300">{item.event}</p>
                  </div>
                </div>
                <p className="mt-4 text-sm text-charcoal/80 dark:text-zinc-300">{item.text}</p>
                <div className="mt-4 flex text-champagne">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={`${item.name}-${i}`} className="h-4 w-4 fill-champagne" />
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </motion.section>

        <motion.section
          id="packages"
          className="section-shell"
          variants={sectionReveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.22 }}
        >
          <h2 className="text-3xl sm:text-4xl">Luxury Packages</h2>
          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            {packages.map((item) => (
              <article key={item.name} className={`relative rounded-2xl border p-6 ${item.popular ? "border-rosegold bg-rosegold/10" : "border-rosegold/25 bg-white/60 dark:bg-zinc-900/60"}`}>
                {item.popular ? <span className="absolute -top-3 rounded-full bg-charcoal px-3 py-1 text-xs font-semibold text-white">Most Popular</span> : null}
                <h3 className="text-2xl">{item.name}</h3>
                <p className="mt-2 text-xl font-semibold text-rosegold">{item.price}</p>
                <ul className="mt-4 space-y-2 text-sm">
                  {item.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-champagne" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </motion.section>

        <motion.section
          id="faq"
          className="section-shell"
          variants={sectionReveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.22 }}
        >
          <h2 className="text-3xl sm:text-4xl">Frequently Asked Questions</h2>
          <div className="mt-6 space-y-3">
            {faqItems.map((item, idx) => {
              const open = activeFaq === idx;
              return (
                <article key={item.q} className="rounded-2xl border border-rosegold/20 bg-white/65 px-4 py-3 dark:bg-zinc-900/60">
                  <button className="flex w-full items-center justify-between text-left" onClick={() => setActiveFaq(open ? null : idx)}>
                    <span className="font-semibold">{item.q}</span>
                    <ChevronDown className={`h-4 w-4 transition ${open ? "rotate-180" : ""}`} />
                  </button>
                  {open ? <p className="mt-2 text-sm text-charcoal/80 dark:text-zinc-300">{item.a}</p> : null}
                </article>
              );
            })}
          </div>
        </motion.section>

        <motion.section
          id="contact"
          className="section-shell"
          variants={sectionReveal}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="rounded-3xl border border-rosegold/25 bg-charcoal p-8 text-white">
            <h2 className="text-3xl sm:text-4xl">Contact</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <a href="tel:+919618563638" className="rounded-2xl border border-white/20 p-4"><Phone className="mb-2 h-4 w-4" />+91 96185 63638</a>
              <a href={waLink} target="_blank" rel="noopener noreferrer" className="rounded-2xl border border-white/20 p-4"><ChevronRight className="mb-2 h-4 w-4" />WhatsApp</a>
              <a href={instagramProfile} target="_blank" rel="noopener noreferrer" className="rounded-2xl border border-white/20 p-4"><Instagram className="mb-2 h-4 w-4" />@swarna.makeovers</a>
              <a href="mailto:swarnabangaru@gmail.com" className="rounded-2xl border border-white/20 p-4"><Mail className="mb-2 h-4 w-4" />swarnabangaru@gmail.com</a>
            </div>
            <p className="mt-4 flex items-center gap-2 text-sm text-zinc-300"><MapPin className="h-4 w-4" />Currently in Bangalore</p>
          </div>
        </motion.section>
      </main>

      {lightbox ? (
        <button onClick={() => setLightbox(null)} className="fixed inset-0 z-[85] grid place-items-center bg-black/80 p-4" aria-label="Close preview">
          <Image src={lightbox} alt="Portfolio preview" width={1200} height={900} className="max-h-[90vh] w-auto rounded-2xl object-contain" />
        </button>
      ) : null}
    </div>
  );
}
