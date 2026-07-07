import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  Phone,
  Menu,
  X,
  Star,
  Shield,
  Award,
  Clock,
  CheckCircle2,
  ArrowRight,
  Home as HomeIcon,
  Wrench,
  CloudLightning,
  Hammer,
  Layers,
  Building2,
  Square,
  Search,
  Siren,
  FileCheck,
  Droplets,
  Users,
  DollarSign,
  Sparkles,
  Zap,
  HeartHandshake,
  MessageCircle,
  MapPin,
  Mail,
  Facebook,
  Instagram,
  Linkedin,
  ChevronDown,
  Quote,
  Plus,
  Minus,
} from "lucide-react";

import heroImg from "@/assets/hero-roof.jpg";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import g5 from "@/assets/gallery-5.jpg";
import g6 from "@/assets/gallery-6.jpg";
import teamImg from "@/assets/team.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Texas Roofing & Construction — Premium Roofing Contractors in Texas" },
      {
        name: "description",
        content:
          "Licensed & insured Texas roofing experts. Roof replacement, storm damage repair, metal & shingle roofing, insurance claims. 5-star rated. Free estimates.",
      },
      { property: "og:url", content: "/" },
      { property: "og:image", content: "/og-image.jpg" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "RoofingContractor",
          name: "Texas Roofing & Construction",
          image: "/og-image.jpg",
          telephone: "+1-800-555-0199",
          priceRange: "$$",
          address: {
            "@type": "PostalAddress",
            addressRegion: "TX",
            addressCountry: "US",
          },
          areaServed: "Texas",
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "5.0",
            reviewCount: "127",
          },
        }),
      },
    ],
  }),
  component: HomePage,
});

const PHONE = "(800) 555-0199";
const PHONE_HREF = "tel:+18005550199";

const NAV = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

const SERVICES = [
  { icon: HomeIcon, title: "Roof Replacement", desc: "Complete tear-off and premium installation with lifetime materials." },
  { icon: Wrench, title: "Roof Repair", desc: "Fast, precise repairs that extend the life of your existing roof." },
  { icon: CloudLightning, title: "Storm Damage", desc: "Rapid response after hail, wind, or hurricane events — 24/7." },
  { icon: Layers, title: "Metal Roofing", desc: "Standing seam and stone-coated steel built for Texas weather." },
  { icon: Hammer, title: "Shingle Roofing", desc: "Architectural, designer, and impact-rated shingle systems." },
  { icon: Building2, title: "Commercial Roofing", desc: "TPO, EPDM, and modified bitumen for offices and warehouses." },
  { icon: HomeIcon, title: "Residential Roofing", desc: "Custom homes, subdivisions, and estate-quality roofing." },
  { icon: Square, title: "Flat Roofing", desc: "Modern flat systems engineered for drainage and durability." },
  { icon: Search, title: "Roof Inspection", desc: "Comprehensive, no-obligation inspections with photo reports." },
  { icon: Siren, title: "Emergency Service", desc: "Same-day tarping and leak control across Texas." },
  { icon: FileCheck, title: "Insurance Claims", desc: "We work directly with your adjuster from start to finish." },
  { icon: Droplets, title: "Gutters", desc: "Seamless aluminum and copper gutter systems installed to spec." },
];

const WHY = [
  { icon: Users, title: "Experienced Team", desc: "Decades of combined roofing craftsmanship on every job." },
  { icon: Sparkles, title: "Premium Materials", desc: "Owens Corning, GAF, and CertainTeed certified installers." },
  { icon: DollarSign, title: "Transparent Pricing", desc: "Detailed, honest quotes with no hidden fees, ever." },
  { icon: MessageCircle, title: "Clear Communication", desc: "Real updates from a real project manager, not a call center." },
  { icon: Zap, title: "Fast Turnaround", desc: "Most residential roofs completed in a single day." },
  { icon: Shield, title: "Warranty Protection", desc: "Lifetime workmanship warranty backed in writing." },
  { icon: Award, title: "Licensed & Insured", desc: "Fully licensed, bonded, and insured for your peace of mind." },
  { icon: HeartHandshake, title: "Customer First", desc: "5-star service that treats your home like our own." },
];

const STATS = [
  { value: 500, suffix: "+", label: "Projects Completed" },
  { value: 100, suffix: "%", label: "Satisfaction Guarantee" },
  { value: 5, suffix: "★", label: "Average Rating" },
  { value: 24, suffix: "/7", label: "Emergency Response" },
];

const REVIEWS = [
  {
    name: "Jessica M.",
    city: "Austin, TX",
    quote:
      "From the estimate to the final walk-through, everything was flawless. The crew treated our home with such care and finished a full replacement in one day.",
  },
  {
    name: "Marcus D.",
    city: "Houston, TX",
    quote:
      "After a hailstorm, they handled our insurance claim from start to finish. The new roof looks incredible and we didn't have to lift a finger.",
  },
  {
    name: "Priya S.",
    city: "Dallas, TX",
    quote:
      "Truly a premium experience. Communication was constant, the materials were top-tier, and the pricing was more than fair. Highly recommend.",
  },
  {
    name: "Robert K.",
    city: "San Antonio, TX",
    quote:
      "Best contractor experience I've ever had. Professional, on-time, and the metal roof they installed is stunning. Worth every penny.",
  },
];

const CITIES = [
  "Austin", "Houston", "Dallas", "Fort Worth", "San Antonio", "Plano",
  "Arlington", "Frisco", "McKinney", "Round Rock", "Sugar Land", "The Woodlands",
];

const PROCESS = [
  { n: "01", title: "Request Estimate", desc: "Book online or call — free, no-obligation." },
  { n: "02", title: "Inspection", desc: "Full roof assessment with a detailed photo report." },
  { n: "03", title: "Proposal", desc: "Transparent scope, materials, timeline, and price." },
  { n: "04", title: "Installation", desc: "Certified crews install using premium materials." },
  { n: "05", title: "Final Inspection", desc: "Walk-through, cleanup, and lifetime warranty." },
];

const FAQS = [
  { q: "How much does a new roof cost?", a: "Pricing depends on size, pitch, and materials. Most Texas replacements range from $8,000 to $25,000. We provide a detailed, transparent quote after a free inspection." },
  { q: "Do you help with insurance claims?", a: "Yes. We work directly with your adjuster, document damage professionally, and manage the paperwork from start to finish." },
  { q: "What warranty do you offer?", a: "Every installation is backed by a lifetime workmanship warranty plus the full manufacturer material warranty (up to 50 years)." },
  { q: "What materials do you install?", a: "Architectural and designer shingles, standing seam and stone-coated metal, TPO, EPDM, tile, and slate — all from top manufacturers." },
  { q: "How long does an installation take?", a: "Most residential roofs are completed in a single day. Larger or commercial projects range from 2 to 7 days." },
  { q: "Do you offer emergency repairs?", a: "Yes — 24/7 emergency tarping and leak stabilization across the state of Texas." },
  { q: "Are you licensed and insured?", a: "Fully licensed, bonded, and insured with general liability and workers' compensation coverage." },
];

const GALLERY = [
  { src: g1, cat: "Residential", tall: true },
  { src: g2, cat: "Metal Roofing", tall: false },
  { src: g3, cat: "Residential", tall: false },
  { src: g4, cat: "Commercial", tall: false },
  { src: g5, cat: "Storm Damage", tall: false },
  { src: g6, cat: "Residential", tall: true },
];

/* ---------------- Components ---------------- */

function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-navy/95 shadow-lg backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="container-p mx-auto flex max-w-7xl items-center justify-between py-4">
        <a href="#home" className="flex items-center gap-2 text-navy-foreground">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-gold text-gold-foreground shadow-gold">
            <HomeIcon className="h-5 w-5" strokeWidth={2.5} />
          </span>
          <span className="font-display text-lg font-extrabold leading-tight sm:text-xl">
            Texas Roofing
            <span className="block text-[10px] font-medium tracking-[0.25em] text-gold sm:text-xs">
              &amp; CONSTRUCTION
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-sm font-medium text-navy-foreground/85 transition hover:text-gold"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={PHONE_HREF}
            className="flex items-center gap-2 text-sm font-semibold text-navy-foreground transition hover:text-gold"
          >
            <Phone className="h-4 w-4" /> {PHONE}
          </a>
          <a
            href="#contact"
            className="btn-gold inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
          >
            Free Estimate <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="grid h-11 w-11 place-items-center rounded-lg bg-white/10 text-navy-foreground lg:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden bg-navy lg:hidden"
          >
            <div className="container-p mx-auto max-w-7xl space-y-1 py-4">
              {NAV.map((n) => (
                <a
                  key={n.href}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-3 text-base font-medium text-navy-foreground/90 hover:bg-white/5 hover:text-gold"
                >
                  {n.label}
                </a>
              ))}
              <div className="flex gap-2 pt-2">
                <a
                  href={PHONE_HREF}
                  className="flex flex-1 items-center justify-center gap-2 rounded-full border border-white/20 px-4 py-3 text-sm font-semibold text-navy-foreground"
                >
                  <Phone className="h-4 w-4" /> Call Now
                </a>
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="btn-gold flex-1 rounded-full px-4 py-3 text-center text-sm font-semibold"
                >
                  Free Estimate
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.9], [1, 0]);

  return (
    <section id="home" ref={ref} className="relative min-h-[100svh] overflow-hidden bg-navy">
      <motion.div style={{ y }} className="absolute inset-0">
        <img
          src={heroImg}
          alt="Luxury Texas home with premium roof at golden hour"
          className="h-full w-full object-cover"
          width={1920}
          height={1280}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-navy/90 via-navy/70 to-navy/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-transparent" />
      </motion.div>

      <motion.div style={{ opacity }} className="relative z-10 flex min-h-[100svh] items-center">
        <div className="container-p mx-auto grid max-w-7xl gap-10 pt-28 pb-16 lg:pt-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-gold backdrop-blur-sm">
              <Star className="h-3.5 w-3.5 fill-gold" /> Texas' Premier Roofing Contractor
            </div>
            <h1 className="font-display text-4xl font-extrabold leading-[1.05] text-white sm:text-6xl lg:text-7xl">
              Protecting Homes.
              <span className="mt-2 block bg-gradient-to-r from-gold via-amber-200 to-gold bg-clip-text text-transparent">
                Building Trust.
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-white/80 sm:text-xl">
              Premium residential and commercial roofing across Texas. Licensed, insured,
              and backed by a lifetime workmanship warranty on every installation.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="btn-gold inline-flex items-center gap-2 rounded-full px-7 py-4 text-base font-semibold"
              >
                Get Free Estimate <ArrowRight className="h-5 w-5" />
              </a>
              <a
                href={PHONE_HREF}
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 px-7 py-4 text-base font-semibold text-white backdrop-blur-sm transition hover:border-gold hover:text-gold"
              >
                <Phone className="h-5 w-5" /> Call {PHONE}
              </a>
            </div>

            <div className="mt-10 grid max-w-2xl grid-cols-2 gap-4 sm:grid-cols-5">
              {[
                { i: Star, t: "5-Star Rated" },
                { i: Award, t: "Licensed" },
                { i: Shield, t: "Insured" },
                { i: Clock, t: "Fast Response" },
                { i: CheckCircle2, t: "Free Estimates" },
              ].map(({ i: Icon, t }, idx) => (
                <motion.div
                  key={t}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + idx * 0.08 }}
                  className="flex items-center gap-2 text-sm font-medium text-white/90"
                >
                  <Icon className="h-4 w-4 text-gold" /> {t}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-white/70"
      >
        <ChevronDown className="h-6 w-6" />
      </motion.div>
    </section>
  );
}

function TrustBar() {
  const items = [
    { icon: Star, t: "5.0 Google Rating" },
    { icon: Award, t: "Fully Licensed" },
    { icon: Shield, t: "Insured & Bonded" },
    { icon: FileCheck, t: "Lifetime Warranty" },
    { icon: Siren, t: "24/7 Emergency" },
    { icon: DollarSign, t: "Financing Available" },
  ];
  return (
    <section className="border-y border-border bg-secondary">
      <div className="container-p mx-auto max-w-7xl py-6">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {items.map(({ icon: Icon, t }) => (
            <div key={t} className="flex items-center gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-navy text-gold">
                <Icon className="h-5 w-5" />
              </span>
              <span className="text-sm font-semibold text-navy">{t}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SectionHeading({ eyebrow, title, sub, light }: { eyebrow: string; title: string; sub?: string; light?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className="mx-auto max-w-3xl text-center"
    >
      <span className={`text-xs font-bold uppercase tracking-[0.25em] ${light ? "text-gold" : "text-gold"}`}>
        {eyebrow}
      </span>
      <h2 className={`mt-3 font-display text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl ${light ? "text-white" : "text-navy"}`}>
        {title}
      </h2>
      {sub && <p className={`mt-4 text-base sm:text-lg ${light ? "text-white/70" : "text-muted-foreground"}`}>{sub}</p>}
      <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-gold" />
    </motion.div>
  );
}

function Services() {
  return (
    <section id="services" className="bg-background py-24">
      <div className="container-p mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="What We Do"
          title="Complete Roofing Services"
          sub="Full-service residential and commercial roofing — from a single repair to a complete replacement, delivered with craftsmanship you can see."
        />
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-8 transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-premium"
            >
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gold/5 transition-all duration-500 group-hover:scale-150 group-hover:bg-gold/10" />
              <div className="relative">
                <span className="mb-6 inline-grid h-14 w-14 place-items-center rounded-xl bg-navy text-gold transition-transform duration-300 group-hover:scale-110">
                  <s.icon className="h-7 w-7" />
                </span>
                <h3 className="font-display text-xl font-bold text-navy">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                <a
                  href="#contact"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition group-hover:text-gold"
                >
                  Learn more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  return (
    <section className="relative overflow-hidden bg-navy py-24 text-white">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-gold blur-3xl" />
        <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-gold blur-3xl" />
      </div>
      <div className="container-p relative mx-auto max-w-7xl">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold">Why Choose Us</span>
            <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
              Craftsmanship you can see. Trust you can feel.
            </h2>
            <p className="mt-5 text-lg text-white/75">
              We combine premium materials, seasoned craftsmen, and a customer-first process
              to deliver an experience that stands above the rest of the industry.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#contact" className="btn-gold inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold">
                Get Your Free Quote <ArrowRight className="h-4 w-4" />
              </a>
              <a href={PHONE_HREF} className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white hover:border-gold hover:text-gold">
                <Phone className="h-4 w-4" /> {PHONE}
              </a>
            </div>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2">
            {WHY.map((w, i) => (
              <motion.div
                key={w.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="rounded-xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm transition hover:border-gold/50 hover:bg-white/10"
              >
                <w.icon className="h-6 w-6 text-gold" />
                <h3 className="mt-3 font-display text-base font-bold">{w.title}</h3>
                <p className="mt-1 text-sm text-white/70">{w.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="bg-background py-24">
      <div className="container-p mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="overflow-hidden rounded-3xl shadow-premium">
            <img src={teamImg} alt="The Texas Roofing & Construction crew" width={1600} height={1000} loading="lazy" className="h-full w-full object-cover" />
          </div>
          <div className="absolute -bottom-8 -right-4 hidden rounded-2xl border border-border bg-white p-6 shadow-premium sm:block">
            <div className="font-display text-4xl font-extrabold text-navy">15+</div>
            <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Years of trusted service</div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold">About Us</span>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-navy sm:text-4xl lg:text-5xl">
            A Texas roofing company built on integrity.
          </h2>
          <p className="mt-5 text-muted-foreground">
            Texas Roofing &amp; Construction was founded to raise the standard of roofing
            across the state. We combine top-tier materials with seasoned craftsmanship and
            a promise: your project is not complete until it exceeds your expectations.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              { t: "Mission", d: "Protect Texas families with roofing built to last generations." },
              { t: "Vision", d: "To be Texas' most trusted premium roofing company." },
              { t: "Values", d: "Integrity. Craftsmanship. Safety. Customer first." },
              { t: "Promise", d: "Lifetime workmanship warranty on every project." },
            ].map((x) => (
              <div key={x.t} className="rounded-xl border border-border bg-secondary/50 p-5">
                <div className="font-display font-bold text-navy">{x.t}</div>
                <p className="mt-1 text-sm text-muted-foreground">{x.d}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Gallery() {
  const [filter, setFilter] = useState("All");
  const [lightbox, setLightbox] = useState<string | null>(null);
  const cats = ["All", "Residential", "Commercial", "Storm Damage", "Metal Roofing"];
  const items = GALLERY.filter((g) => filter === "All" || g.cat === filter);

  return (
    <section id="gallery" className="bg-secondary py-24">
      <div className="container-p mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Our Work"
          title="Recent Projects"
          sub="A curated look at roofs we've delivered across Texas. Every one built to last."
        />

        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                filter === c
                  ? "bg-navy text-white shadow-md"
                  : "bg-white text-navy hover:bg-navy/5"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {items.map((g, i) => (
            <motion.button
              key={g.src}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              onClick={() => setLightbox(g.src)}
              className={`group relative overflow-hidden rounded-2xl shadow-md ${
                g.tall ? "row-span-2 aspect-[3/5]" : "aspect-square"
              }`}
            >
              <img
                src={g.src}
                alt={`${g.cat} project`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 translate-y-2 p-4 text-left opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <span className="rounded-full bg-gold px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-gold-foreground">
                  {g.cat}
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[100] grid place-items-center bg-navy/95 p-4 backdrop-blur"
          >
            <motion.img
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              src={lightbox}
              alt=""
              className="max-h-[90vh] max-w-full rounded-xl shadow-2xl"
            />
            <button
              onClick={() => setLightbox(null)}
              className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white backdrop-blur hover:bg-white/20"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function useCounter(target: number, run: boolean) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!run) return;
    let raf = 0;
    const start = performance.now();
    const dur = 1800;
    const step = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setV(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, run]);
  return v;
}

function StatItem({ s, run }: { s: (typeof STATS)[number]; run: boolean }) {
  const v = useCounter(s.value, run);
  return (
    <div className="text-center">
      <div className="font-display text-5xl font-extrabold text-gold sm:text-6xl">
        {v}
        <span className="text-white">{s.suffix}</span>
      </div>
      <div className="mt-2 text-sm font-semibold uppercase tracking-widest text-white/70">{s.label}</div>
    </div>
  );
}

function Stats() {
  const [run, setRun] = useState(false);
  return (
    <section className="bg-charcoal py-20 text-white">
      <motion.div
        onViewportEnter={() => setRun(true)}
        viewport={{ once: true }}
        className="container-p mx-auto grid max-w-7xl grid-cols-2 gap-10 lg:grid-cols-4"
      >
        {STATS.map((s) => (
          <StatItem key={s.label} s={s} run={run} />
        ))}
      </motion.div>
    </section>
  );
}

function Reviews() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % REVIEWS.length), 6000);
    return () => clearInterval(t);
  }, []);
  return (
    <section id="reviews" className="bg-background py-24">
      <div className="container-p mx-auto max-w-5xl">
        <SectionHeading eyebrow="Reviews" title="Loved by Texas Homeowners" sub="5-star reviews from real customers across the state." />

        <div className="relative mt-14">
          <Quote className="absolute -top-6 left-1/2 h-16 w-16 -translate-x-1/2 text-gold/20" />
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="rounded-3xl border border-border bg-card p-8 text-center shadow-premium sm:p-12"
            >
              <div className="mx-auto flex justify-center gap-1">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Star key={k} className="h-5 w-5 fill-gold text-gold" />
                ))}
              </div>
              <p className="mt-6 font-display text-xl font-medium leading-relaxed text-navy sm:text-2xl">
                "{REVIEWS[i].quote}"
              </p>
              <div className="mt-6 font-semibold text-navy">{REVIEWS[i].name}</div>
              <div className="text-sm text-muted-foreground">{REVIEWS[i].city}</div>
            </motion.blockquote>
          </AnimatePresence>

          <div className="mt-8 flex justify-center gap-2">
            {REVIEWS.map((_, k) => (
              <button
                key={k}
                onClick={() => setI(k)}
                aria-label={`Review ${k + 1}`}
                className={`h-2 rounded-full transition-all ${i === k ? "w-8 bg-gold" : "w-2 bg-border"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Financing() {
  const items = [
    { icon: DollarSign, t: "Easy Monthly Payments", d: "Flexible plans from $99/month with instant approval." },
    { icon: Shield, t: "Insurance Assistance", d: "We handle your claim from filing to final payout." },
    { icon: FileCheck, t: "Free Estimates", d: "Comprehensive inspection and detailed proposal, no cost." },
    { icon: Zap, t: "Flexible Options", d: "0% APR options and deferred payment plans available." },
  ];
  return (
    <section className="bg-secondary py-24">
      <div className="container-p mx-auto max-w-7xl">
        <SectionHeading eyebrow="Financing" title="Affordable Options, Zero Hassle" sub="A new roof shouldn't wait. Choose a plan that fits your budget." />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((x, i) => (
            <motion.div
              key={x.t}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-2xl border border-border bg-card p-7 text-center transition hover:-translate-y-1 hover:shadow-premium"
            >
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-gold text-gold-foreground">
                <x.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-navy">{x.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{x.d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Areas() {
  return (
    <section className="bg-background py-24">
      <div className="container-p mx-auto max-w-7xl">
        <SectionHeading eyebrow="Service Areas" title="Proudly Serving All of Texas" sub="From the Panhandle to the Gulf Coast — trusted craftsmanship, statewide." />
        <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="relative overflow-hidden rounded-3xl border border-border bg-navy p-10 shadow-premium">
            <svg viewBox="0 0 400 380" className="mx-auto h-72 w-auto text-gold" fill="currentColor">
              <path d="M60 100 L120 60 L210 55 L260 40 L280 65 L340 70 L355 130 L340 180 L330 240 L280 300 L250 340 L200 350 L160 320 L120 300 L100 260 L80 230 L60 200 L45 160 Z" opacity="0.9" />
              <circle cx="180" cy="180" r="6" fill="white" />
              <text x="195" y="185" fontSize="12" fill="white" fontFamily="Inter">Austin</text>
              <circle cx="220" cy="230" r="6" fill="white" />
              <text x="235" y="235" fontSize="12" fill="white" fontFamily="Inter">Houston</text>
              <circle cx="200" cy="120" r="6" fill="white" />
              <text x="215" y="125" fontSize="12" fill="white" fontFamily="Inter">Dallas</text>
              <circle cx="150" cy="230" r="6" fill="white" />
              <text x="80" y="235" fontSize="12" fill="white" fontFamily="Inter">San Antonio</text>
            </svg>
            <p className="mt-6 text-center text-sm text-white/70">Statewide coverage · 24/7 emergency dispatch</p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {CITIES.map((c, i) => (
              <motion.div
                key={c}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.03 }}
                className="flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-3 text-sm font-semibold text-navy transition hover:border-gold hover:shadow-md"
              >
                <MapPin className="h-4 w-4 text-gold" /> {c}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="relative overflow-hidden bg-navy py-24 text-white">
      <div className="container-p mx-auto max-w-7xl">
        <SectionHeading light eyebrow="Our Process" title="Simple. Transparent. Fast." sub="From first call to final walk-through, expect a premium experience at every step." />
        <div className="mt-16 grid gap-4 md:grid-cols-5">
          {PROCESS.map((p, i) => (
            <motion.div
              key={p.n}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
            >
              <div className="font-display text-4xl font-extrabold text-gold/80">{p.n}</div>
              <h3 className="mt-3 font-display text-lg font-bold">{p.title}</h3>
              <p className="mt-1 text-sm text-white/70">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="bg-background py-24">
      <div className="container-p mx-auto max-w-4xl">
        <SectionHeading eyebrow="FAQ" title="Answers, Straight Up" sub="Questions we hear most often. Don't see yours? Just ask." />
        <div className="mt-12 space-y-3">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="overflow-hidden rounded-2xl border border-border bg-card">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-display text-base font-bold text-navy sm:text-lg">{f.q}</span>
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gold text-gold-foreground">
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-muted-foreground">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="relative overflow-hidden bg-secondary py-24">
      <div className="container-p mx-auto max-w-7xl">
        <SectionHeading eyebrow="Contact" title="Get Your Free Estimate" sub="Tell us about your project. We'll respond within one business hour." />

        <div className="mt-14 grid gap-8 lg:grid-cols-5">
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="rounded-3xl border border-border bg-card p-6 shadow-premium sm:p-10 lg:col-span-3"
          >
            {sent ? (
              <div className="grid place-items-center py-16 text-center">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-gold text-gold-foreground">
                  <CheckCircle2 className="h-8 w-8" />
                </span>
                <h3 className="mt-6 font-display text-2xl font-extrabold text-navy">Thank you!</h3>
                <p className="mt-2 max-w-md text-muted-foreground">
                  We received your request. A project manager will reach out within one business hour.
                </p>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Full Name" name="name" required />
                <Field label="Phone" name="phone" type="tel" required />
                <Field label="Email" name="email" type="email" required />
                <Field label="Address" name="address" />
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-sm font-semibold text-navy">Service Needed</label>
                  <select className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-navy outline-none focus:border-gold focus:ring-2 focus:ring-gold/30">
                    <option>Roof Replacement</option>
                    <option>Roof Repair</option>
                    <option>Storm Damage</option>
                    <option>Inspection</option>
                    <option>Commercial</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-sm font-semibold text-navy">Project Details</label>
                  <textarea
                    rows={4}
                    className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-navy outline-none focus:border-gold focus:ring-2 focus:ring-gold/30"
                    placeholder="Tell us about your roof..."
                  />
                </div>
                <button type="submit" className="btn-gold sm:col-span-2 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-base font-semibold">
                  Send My Free Estimate <ArrowRight className="h-5 w-5" />
                </button>
              </div>
            )}
          </motion.form>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4 lg:col-span-2"
          >
            <InfoCard icon={Phone} title="Call Us" primary={PHONE} sub="24/7 emergency line" href={PHONE_HREF} />
            <InfoCard icon={Mail} title="Email" primary="hello@texasroofingtx.com" sub="Replies within 1 hour" href="mailto:hello@texasroofingtx.com" />
            <InfoCard icon={MapPin} title="Headquarters" primary="Serving all of Texas" sub="Mon–Sat · 7am – 7pm" />
            <a
              href={PHONE_HREF}
              className="flex items-center justify-between rounded-2xl bg-destructive p-5 text-white shadow-lg transition hover:brightness-110"
            >
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-white/80">Emergency</div>
                <div className="mt-1 font-display text-lg font-extrabold">24/7 Storm Response</div>
              </div>
              <Siren className="h-8 w-8" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text", required }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-semibold text-navy">
        {label} {required && <span className="text-destructive">*</span>}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-navy outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/30"
      />
    </div>
  );
}

function InfoCard({ icon: Icon, title, primary, sub, href }: { icon: typeof Phone; title: string; primary: string; sub: string; href?: string }) {
  const Wrap: React.ElementType = href ? "a" : "div";
  return (
    <Wrap
      href={href}
      className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 transition hover:border-gold hover:shadow-premium"
    >
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-navy text-gold">
        <Icon className="h-5 w-5" />
      </span>
      <div className="min-w-0">
        <div className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{title}</div>
        <div className="mt-1 truncate font-display text-lg font-bold text-navy">{primary}</div>
        <div className="text-xs text-muted-foreground">{sub}</div>
      </div>
    </Wrap>
  );
}

function EmergencyBanner() {
  return (
    <div className="bg-destructive text-white">
      <div className="container-p mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-3 py-2.5 text-center text-sm font-semibold">
        <Siren className="h-4 w-4 animate-pulse" />
        Storm damage? 24/7 emergency roofing dispatch —
        <a href={PHONE_HREF} className="underline decoration-white/40 underline-offset-4 hover:decoration-white">
          Call {PHONE}
        </a>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-charcoal text-white">
      <div className="container-p mx-auto max-w-7xl py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-gold text-gold-foreground">
                <HomeIcon className="h-5 w-5" strokeWidth={2.5} />
              </span>
              <div className="font-display text-lg font-extrabold leading-tight">
                Texas Roofing
                <span className="block text-[10px] font-medium tracking-[0.25em] text-gold">&amp; CONSTRUCTION</span>
              </div>
            </div>
            <p className="mt-4 text-sm text-white/70">
              Premium residential and commercial roofing across Texas. Licensed, insured, and built on integrity.
            </p>
            <div className="mt-5 flex gap-2">
              {[Facebook, Instagram, Linkedin].map((I, i) => (
                <a key={i} href="#" className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-white hover:bg-gold hover:text-gold-foreground">
                  <I className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <FooterCol title="Quick Links" items={NAV.map((n) => ({ label: n.label, href: n.href }))} />
          <FooterCol title="Services" items={SERVICES.slice(0, 6).map((s) => ({ label: s.title, href: "#services" }))} />
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-widest text-gold">Contact</h4>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-gold" /> {PHONE}</li>
              <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-gold" /> hello@texasroofingtx.com</li>
              <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-gold" /> Serving all of Texas</li>
              <li className="flex items-center gap-2"><Clock className="h-4 w-4 text-gold" /> Mon–Sat · 7am–7pm</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/60 sm:flex-row">
          <div>© {new Date().getFullYear()} Texas Roofing &amp; Construction. All rights reserved.</div>
          <div className="flex gap-5">
            <a href="#" className="hover:text-gold">Privacy Policy</a>
            <a href="#" className="hover:text-gold">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: { label: string; href: string }[] }) {
  return (
    <div>
      <h4 className="font-display text-sm font-bold uppercase tracking-widest text-gold">{title}</h4>
      <ul className="mt-4 space-y-2.5 text-sm">
        {items.map((i) => (
          <li key={i.label}>
            <a href={i.href} className="text-white/80 transition hover:text-gold">{i.label}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function FloatingActions() {
  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3">
      <a
        href="#contact"
        className="btn-gold hidden items-center gap-2 rounded-full px-5 py-3 text-sm font-bold sm:inline-flex"
      >
        <FileCheck className="h-4 w-4" /> Free Estimate
      </a>
      <a
        href={PHONE_HREF}
        aria-label="Call now"
        className="grid h-14 w-14 place-items-center rounded-full bg-navy text-gold shadow-premium ring-4 ring-gold/30 transition hover:scale-105"
      >
        <Phone className="h-6 w-6" />
      </a>
    </div>
  );
}

function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <EmergencyBanner />
      <Nav />
      <main>
        <Hero />
        <TrustBar />
        <Services />
        <WhyUs />
        <About />
        <Gallery />
        <Stats />
        <Reviews />
        <Financing />
        <Areas />
        <Process />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
