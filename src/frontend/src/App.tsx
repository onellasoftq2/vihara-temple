import {
  ChevronRight,
  Clock,
  Facebook,
  Heart,
  Mail,
  MapPin,
  Menu,
  Phone,
  Twitter,
  X,
  Youtube,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { LANG_LABELS, type Lang, t } from "./i18n";

// ─── Component ────────────────────────────────────────────────────────────────

export default function App() {
  const [lang, setLang] = useState<Lang>("en");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [quoteVisible, setQuoteVisible] = useState(true);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const quoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const QUOTES = [
    { text: t(lang, "q1"), author: "Buddha" },
    { text: t(lang, "q2"), author: "Buddha" },
    { text: t(lang, "q3"), author: "Buddha" },
    { text: t(lang, "q4"), author: "Buddha" },
  ];

  const NAV_LINKS = [
    { label: t(lang, "nav_home"), href: "#home" },
    { label: t(lang, "nav_about"), href: "#about" },
    { label: t(lang, "nav_programs"), href: "#programs" },
    { label: t(lang, "nav_events"), href: "#events" },
    { label: t(lang, "nav_teachings"), href: "#teachings" },
    { label: t(lang, "nav_donate"), href: "#donate" },
    { label: t(lang, "nav_contact"), href: "#contact" },
  ];

  const PROGRAMS = [
    {
      image: "/assets/generated/meditation-hall.dim_600x400.jpg",
      tag: t(lang, "prog1_tag"),
      title: t(lang, "prog1_title"),
      description: t(lang, "prog1_desc"),
    },
    {
      image: "/assets/generated/yoga-session.dim_600x400.jpg",
      tag: t(lang, "prog2_tag"),
      title: t(lang, "prog2_title"),
      description: t(lang, "prog2_desc"),
    },
    {
      image: "/assets/generated/dharma-teaching.dim_600x400.jpg",
      tag: t(lang, "prog3_tag"),
      title: t(lang, "prog3_title"),
      description: t(lang, "prog3_desc"),
    },
  ];

  const TEACHINGS = [
    {
      image: "/assets/generated/dharma-teaching.dim_600x400.jpg",
      title: t(lang, "t1_title"),
      date: "March 12, 2026",
      category: t(lang, "t1_cat"),
    },
    {
      image: "/assets/generated/meditation-hall.dim_600x400.jpg",
      title: t(lang, "t2_title"),
      date: "February 28, 2026",
      category: t(lang, "t2_cat"),
    },
    {
      image: "/assets/generated/yoga-session.dim_600x400.jpg",
      title: t(lang, "t3_title"),
      date: "February 14, 2026",
      category: t(lang, "t3_cat"),
    },
  ];

  const EVENTS = [
    {
      image: "/assets/generated/yoga-session.dim_600x400.jpg",
      day: "24",
      month: "NOV",
      title: t(lang, "ev1_title"),
      time: "10:00 am – 5:00 pm",
    },
    {
      image: "/assets/generated/puja-ceremony.dim_600x400.jpg",
      day: "23",
      month: "DEC",
      title: t(lang, "ev2_title"),
      time: "12:00 am – 11:59 pm",
    },
    {
      image: "/assets/generated/ashram-retreat.dim_600x400.jpg",
      day: "23",
      month: "DEC",
      title: t(lang, "ev3_title"),
      time: "9:00 am – 4:30 pm",
    },
    {
      image: "/assets/generated/meditation-hall.dim_600x400.jpg",
      day: "24",
      month: "NOV",
      title: t(lang, "ev4_title"),
      time: "9:30 am – 7:00 pm",
    },
  ];

  const SCHEDULE = [
    {
      title: t(lang, "schedule_morning"),
      items: [
        { time: "5:30 AM", activity: t(lang, "s_bells") },
        { time: "6:00 AM", activity: t(lang, "s_yoga") },
        { time: "7:00 AM", activity: t(lang, "s_gmed") },
        { time: "8:00 AM", activity: t(lang, "s_dharma") },
      ],
    },
    {
      title: t(lang, "schedule_afternoon"),
      items: [
        { time: "10:00 AM", activity: t(lang, "s_satsang") },
        { time: "12:00 PM", activity: t(lang, "s_lunch") },
        { time: "2:00 PM", activity: t(lang, "s_seva") },
        { time: "4:00 PM", activity: t(lang, "s_prana") },
      ],
    },
    {
      title: t(lang, "schedule_evening"),
      items: [
        { time: "6:00 PM", activity: t(lang, "s_puja") },
        { time: "7:00 PM", activity: t(lang, "s_emed") },
        { time: "8:00 PM", activity: t(lang, "s_dtalk") },
        { time: "9:00 PM", activity: t(lang, "s_silence") },
      ],
    },
  ];

  // Sticky header
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Quote rotation
  // biome-ignore lint/correctness/useExhaustiveDependencies: quoteIndex intentionally triggers re-schedule
  useEffect(() => {
    quoteTimer.current = setTimeout(() => {
      setQuoteVisible(false);
      setTimeout(() => {
        setQuoteIndex((i) => (i + 1) % QUOTES.length);
        setQuoteVisible(true);
      }, 500);
    }, 4500);
    return () => {
      if (quoteTimer.current) clearTimeout(quoteTimer.current);
    };
  }, [quoteIndex]);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email) {
      setSubmitted(true);
      setName("");
      setEmail("");
    }
  };

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const LANGS: Lang[] = ["en", "hi", "mr"];

  return (
    <div className="min-h-screen page-outer-gradient font-sans">
      {/* ── HEADER ─────────────────────────────────────────────────────── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-temple-parchment shadow-header"
            : "bg-temple-parchment/95"
        }`}
        style={{ borderBottom: "1px solid oklch(0.87 0.03 85)" }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between py-3 sm:py-4">
            {/* Logo */}
            <a
              href="#home"
              className="flex items-center gap-3"
              data-ocid="nav.link"
            >
              <img
                src="/assets/generated/temple-logo-transparent.dim_200x200.png"
                alt="Vihara Temple Logo"
                className="w-12 h-12 object-contain"
              />
              <div>
                <div className="font-serif text-xl font-bold leading-tight text-temple-maroon">
                  {t(lang, "hero_name")}
                </div>
                <div className="text-xs text-temple-brown-muted tracking-widest uppercase">
                  {t(lang, "footer_tagline")}
                </div>
              </div>
            </a>

            {/* Desktop Nav + Language Switcher */}
            <div className="hidden lg:flex items-center gap-6">
              <nav
                className="flex items-center gap-6"
                aria-label="Main navigation"
              >
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.href);
                    }}
                    className="text-sm font-sans text-temple-brown hover:text-temple-gold transition-colors tracking-wide"
                    data-ocid="nav.link"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
              {/* Language switcher */}
              <div className="flex items-center gap-1 border border-temple-border rounded px-1 py-0.5">
                {LANGS.map((l, idx) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => setLang(l)}
                    className={`text-xs px-2 py-1 rounded transition-colors font-sans ${
                      lang === l
                        ? "bg-temple-gold text-temple-brown font-semibold"
                        : "text-temple-brown hover:text-temple-gold"
                    } ${idx < LANGS.length - 1 ? "border-r border-temple-border" : ""}`}
                  >
                    {LANG_LABELS[l]}
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile menu btn */}
            <button
              type="button"
              className="lg:hidden p-2 text-temple-brown"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              data-ocid="nav.toggle"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden overflow-hidden bg-temple-parchment border-t border-temple-border"
            >
              <nav className="flex flex-col px-6 py-4 gap-3">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.href);
                    }}
                    className="text-sm font-sans text-temple-brown hover:text-temple-gold py-2 border-b border-temple-border last:border-0"
                    data-ocid="nav.link"
                  >
                    {link.label}
                  </a>
                ))}
                {/* Mobile language switcher */}
                <div className="flex items-center gap-2 pt-2">
                  {LANGS.map((l) => (
                    <button
                      key={l}
                      type="button"
                      onClick={() => {
                        setLang(l);
                        setMobileOpen(false);
                      }}
                      className={`text-xs px-3 py-1.5 rounded border transition-colors font-sans ${
                        lang === l
                          ? "bg-temple-gold text-temple-brown border-temple-gold font-semibold"
                          : "border-temple-border text-temple-brown hover:border-temple-gold hover:text-temple-gold"
                      }`}
                    >
                      {LANG_LABELS[l]}
                    </button>
                  ))}
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ── HERO ───────────────────────────────────────────────────────── */}
      <section id="home" className="relative pt-[72px]">
        <div
          className="relative h-[480px] bg-cover bg-center"
          style={{
            backgroundImage:
              "url('/assets/generated/temple-hero.dim_1400x600.jpg')",
          }}
        >
          <div className="hero-overlay absolute inset-0" />
          <div className="relative z-10 h-full flex items-center">
            <div className="max-w-6xl mx-auto px-6 sm:px-10 w-full">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="max-w-lg"
              >
                <p
                  className="font-serif text-temple-gold tracking-[0.25em] uppercase text-lg mb-2"
                  style={{ textShadow: "0 1px 4px rgba(0,0,0,0.5)" }}
                >
                  {t(lang, "hero_welcome")}
                </p>
                <h1
                  className="font-serif text-5xl sm:text-6xl font-bold uppercase text-temple-gold leading-tight mb-4"
                  style={{ textShadow: "0 2px 12px rgba(0,0,0,0.6)" }}
                >
                  {t(lang, "hero_name")}
                </h1>
                <p className="text-[oklch(0.95_0.02_88)] text-base sm:text-lg mb-8">
                  {t(lang, "hero_subtitle")}
                </p>

                {/* Rotating Quote */}
                <div className="min-h-[80px] mb-8">
                  <AnimatePresence mode="wait">
                    {quoteVisible && (
                      <motion.div
                        key={`${quoteIndex}-${lang}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.5 }}
                      >
                        <p className="font-serif italic text-[oklch(0.92_0.03_88)] text-sm sm:text-base leading-relaxed">
                          &ldquo;{QUOTES[quoteIndex].text}&rdquo;
                        </p>
                        <p className="text-temple-gold text-xs mt-2 tracking-widest uppercase">
                          — {QUOTES[quoteIndex].author}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <button
                  type="button"
                  onClick={() => scrollTo("#programs")}
                  className="inline-flex items-center gap-2 bg-temple-gold hover:bg-temple-gold-dark text-temple-brown font-sans font-semibold text-sm px-7 py-3 rounded transition-colors tracking-wide uppercase"
                  data-ocid="hero.primary_button"
                >
                  {t(lang, "hero_cta")}
                  <ChevronRight size={16} />
                </button>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ── WELCOME ────────────────────────────────────────────────────── */}
      <section id="about" className="bg-temple-parchment">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <div className="text-center mb-12">
            <p className="font-sans text-temple-gold uppercase tracking-[0.2em] text-sm mb-2">
              {t(lang, "about_label")}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-temple-maroon">
              {t(lang, "about_heading")}
            </h2>
            <div className="w-16 h-0.5 bg-temple-gold mx-auto mt-4 mb-6" />
            <p className="text-temple-brown-muted max-w-2xl mx-auto leading-relaxed">
              {t(lang, "about_desc")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                image: "/assets/generated/ashram-retreat.dim_600x400.jpg",
                title: t(lang, "card_ashram_title"),
                desc: t(lang, "card_ashram_desc"),
                href: "#about",
              },
              {
                image: "/assets/generated/yoga-session.dim_600x400.jpg",
                title: t(lang, "card_involve_title"),
                desc: t(lang, "card_involve_desc"),
                href: "#programs",
              },
              {
                image: "/assets/generated/puja-ceremony.dim_600x400.jpg",
                title: t(lang, "card_donation_title"),
                desc: t(lang, "card_donation_desc"),
                href: "#donate",
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.5 }}
                className="bg-temple-card rounded overflow-hidden card-shadow group"
                data-ocid={`about.card.${i + 1}`}
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-lg font-bold text-temple-maroon mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-temple-brown-muted leading-relaxed mb-4">
                    {item.desc}
                  </p>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(item.href);
                    }}
                    className="text-xs font-sans font-semibold text-temple-gold hover:text-temple-gold-dark uppercase tracking-widest flex items-center gap-1"
                  >
                    {t(lang, "learn_more")} <ChevronRight size={12} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROGRAMS ───────────────────────────────────────────────────── */}
      <section id="programs" className="bg-temple-cream">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <div className="text-center mb-12">
            <p className="font-sans text-temple-gold uppercase tracking-[0.2em] text-sm mb-2">
              {t(lang, "programs_label")}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-temple-maroon">
              {t(lang, "programs_heading")}
            </h2>
            <div className="w-16 h-0.5 bg-temple-gold mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PROGRAMS.map((prog, i) => (
              <motion.div
                key={prog.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.5 }}
                className="bg-temple-card rounded overflow-hidden card-shadow flex flex-col"
                data-ocid={`programs.item.${i + 1}`}
              >
                <div className="h-52 overflow-hidden">
                  <img
                    src={prog.image}
                    alt={prog.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <span className="inline-block text-[10px] font-sans font-semibold text-temple-gold uppercase tracking-widest mb-2">
                    {prog.tag}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-temple-maroon mb-3">
                    {prog.title}
                  </h3>
                  <p className="text-sm text-temple-brown-muted leading-relaxed flex-1">
                    {prog.description}
                  </p>
                  <a
                    href="#programs"
                    className="mt-4 text-xs font-sans font-semibold text-temple-gold hover:text-temple-gold-dark uppercase tracking-widest flex items-center gap-1"
                    data-ocid={`programs.link.${i + 1}`}
                  >
                    {t(lang, "learn_more")} <ChevronRight size={12} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DAILY SCHEDULE ─────────────────────────────────────────────── */}
      <section className="bg-temple-parchment">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <div className="text-center mb-12">
            <p className="font-sans text-temple-gold uppercase tracking-[0.2em] text-sm mb-2">
              {t(lang, "schedule_label")}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-temple-maroon">
              {t(lang, "schedule_heading")}
            </h2>
            <div className="w-16 h-0.5 bg-temple-gold mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SCHEDULE.map((block, i) => (
              <motion.div
                key={block.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-temple-card rounded p-6 card-shadow"
                data-ocid={`schedule.panel.${i + 1}`}
              >
                <h3 className="font-serif text-lg font-bold text-temple-maroon mb-4 pb-3 border-b border-temple-border">
                  {block.title}
                </h3>
                <ul className="space-y-3">
                  {block.items.map((item) => (
                    <li key={item.activity} className="flex items-start gap-3">
                      <span className="flex items-center gap-1 text-temple-gold text-xs font-semibold min-w-[72px] pt-0.5">
                        <Clock size={11} />
                        {item.time}
                      </span>
                      <span className="text-sm text-temple-brown leading-relaxed">
                        {item.activity}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DHARMA / TEACHINGS ─────────────────────────────────────────── */}
      <section id="teachings" className="bg-temple-cream">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <div className="text-center mb-12">
            <p className="font-sans text-temple-gold uppercase tracking-[0.2em] text-sm mb-2">
              {t(lang, "teachings_label")}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-temple-maroon">
              {t(lang, "teachings_heading")}
            </h2>
            <div className="w-16 h-0.5 bg-temple-gold mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TEACHINGS.map((teaching, i) => (
              <motion.div
                key={teaching.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.5 }}
                className="bg-temple-card rounded overflow-hidden card-shadow group cursor-pointer"
                data-ocid={`teachings.item.${i + 1}`}
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={teaching.image}
                    alt={teaching.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-[10px] font-sans font-semibold text-temple-gold uppercase tracking-widest">
                      {teaching.category}
                    </span>
                    <span className="text-[10px] text-temple-brown-muted">
                      {teaching.date}
                    </span>
                  </div>
                  <h3 className="font-serif text-base font-bold text-temple-maroon mb-3 leading-snug">
                    {teaching.title}
                  </h3>
                  <a
                    href="#teachings"
                    className="text-xs font-sans font-semibold text-temple-gold hover:text-temple-gold-dark uppercase tracking-widest flex items-center gap-1"
                  >
                    {t(lang, "read_more")} <ChevronRight size={12} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EVENTS ─────────────────────────────────────────────────────── */}
      <section id="events" className="bg-temple-parchment">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <div className="text-center mb-12">
            <p className="font-sans text-temple-gold uppercase tracking-[0.2em] text-sm mb-2">
              {t(lang, "events_label")}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-temple-maroon">
              {t(lang, "events_heading")}
            </h2>
            <div className="w-16 h-0.5 bg-temple-gold mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {EVENTS.map((ev, i) => (
              <motion.div
                key={ev.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-temple-card rounded overflow-hidden card-shadow flex flex-col sm:flex-row"
                data-ocid={`events.item.${i + 1}`}
              >
                <div className="relative sm:w-40 h-48 sm:h-auto flex-shrink-0">
                  <img
                    src={ev.image}
                    alt={ev.title}
                    className="w-full h-full object-cover"
                  />
                  <div
                    className="absolute top-3 left-3 rounded px-2 py-1 text-center"
                    style={{ background: "oklch(0.22 0.08 10 / 90%)" }}
                  >
                    <div className="text-xl font-serif font-bold text-temple-gold leading-none">
                      {ev.day}
                    </div>
                    <div className="text-[9px] font-sans font-semibold text-[oklch(0.85_0.02_88)] uppercase tracking-wider">
                      {ev.month}
                    </div>
                  </div>
                </div>
                <div className="p-5 flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-base font-bold text-temple-maroon leading-snug mb-2">
                      {ev.title}
                    </h3>
                    <p className="text-xs text-temple-brown-muted flex items-center gap-1">
                      <Clock size={11} className="text-temple-gold" />
                      {ev.time}
                    </p>
                  </div>
                  <button
                    type="button"
                    className="mt-4 self-start text-xs font-sans font-semibold text-temple-gold border border-temple-gold hover:bg-temple-gold hover:text-temple-brown px-4 py-1.5 rounded transition-colors uppercase tracking-widest"
                    data-ocid={`events.button.${i + 1}`}
                  >
                    {t(lang, "info")}
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DONATION BANNER ────────────────────────────────────────────── */}
      <section id="donate" className="bg-temple-cream">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-xl overflow-hidden temple-maroon-gradient"
            style={{
              boxShadow: "0 8px 40px rgba(40, 20, 10, 0.35)",
              border: "1px solid oklch(0.72 0.12 75 / 25%)",
            }}
          >
            <div
              className="h-px"
              style={{ background: "oklch(0.72 0.12 75 / 40%)" }}
            />
            <div className="flex flex-col md:flex-row">
              <div className="md:w-80 flex-shrink-0">
                <img
                  src="/assets/generated/puja-ceremony.dim_600x400.jpg"
                  alt="Puja Ceremony"
                  className="w-full h-60 md:h-full object-cover opacity-80"
                />
              </div>
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <p className="font-sans text-temple-gold uppercase tracking-[0.2em] text-xs mb-3">
                  {t(lang, "donate_label")}
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl text-[oklch(0.95_0.02_88)] mb-5 leading-snug">
                  {t(lang, "donate_heading")}
                </h2>
                <p className="text-sm text-[oklch(0.78_0.02_88)] leading-relaxed mb-6">
                  {t(lang, "donate_desc")}
                </p>
                <button
                  type="button"
                  className="self-start inline-flex items-center gap-2 bg-temple-gold hover:bg-temple-gold-dark text-temple-brown font-sans font-semibold text-sm px-8 py-3 rounded transition-colors uppercase tracking-wide"
                  data-ocid="donate.primary_button"
                >
                  <Heart size={15} />
                  {t(lang, "donate_btn")}
                </button>
              </div>
            </div>
            <div
              className="h-px"
              style={{ background: "oklch(0.72 0.12 75 / 40%)" }}
            />
          </motion.div>
        </div>
      </section>

      {/* ── NEWSLETTER / JOIN ──────────────────────────────────────────── */}
      <section className="bg-temple-parchment">
        <div className="max-w-6xl mx-auto px-6 py-16">
          <div className="max-w-2xl mx-auto text-center">
            <p className="font-sans text-temple-gold uppercase tracking-[0.2em] text-sm mb-2">
              {t(lang, "newsletter_label")}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-temple-maroon mb-4">
              {t(lang, "newsletter_heading")}
            </h2>
            <div className="w-16 h-0.5 bg-temple-gold mx-auto mb-6" />
            <p className="text-temple-brown-muted leading-relaxed mb-8">
              {t(lang, "newsletter_desc")}
            </p>

            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-temple-card rounded-lg p-8 card-shadow"
                  data-ocid="newsletter.success_state"
                >
                  <div className="text-4xl mb-3">🙏</div>
                  <h3 className="font-serif text-xl text-temple-maroon mb-2">
                    {t(lang, "newsletter_success_title")}
                  </h3>
                  <p className="text-sm text-temple-brown-muted">
                    {t(lang, "newsletter_success_msg")}
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleNewsletterSubmit}
                  className="flex flex-col sm:flex-row gap-3"
                  data-ocid="newsletter.panel"
                >
                  <input
                    type="text"
                    placeholder={t(lang, "newsletter_name")}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="flex-1 px-4 py-3 rounded border border-temple-border bg-temple-card text-sm text-temple-brown placeholder:text-temple-brown-muted focus:outline-none focus:ring-2 focus:ring-temple-gold"
                    data-ocid="newsletter.input"
                  />
                  <input
                    type="email"
                    placeholder={t(lang, "newsletter_email")}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="flex-1 px-4 py-3 rounded border border-temple-border bg-temple-card text-sm text-temple-brown placeholder:text-temple-brown-muted focus:outline-none focus:ring-2 focus:ring-temple-gold"
                    data-ocid="newsletter.input"
                  />
                  <button
                    type="submit"
                    className="bg-temple-gold hover:bg-temple-gold-dark text-temple-brown font-sans font-semibold text-sm px-8 py-3 rounded transition-colors uppercase tracking-wide whitespace-nowrap"
                    data-ocid="newsletter.submit_button"
                  >
                    {t(lang, "newsletter_btn")}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ── FOOTER ─────────────────────────────────────────────────────── */}
      <footer id="contact" className="temple-maroon-gradient">
        <div
          className="h-px"
          style={{ background: "oklch(0.72 0.12 75 / 30%)" }}
        />
        <div className="max-w-6xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Column 1: Brand */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img
                  src="/assets/generated/temple-logo-transparent.dim_200x200.png"
                  alt="Vihara Temple"
                  className="w-12 h-12 object-contain opacity-90"
                />
                <div>
                  <div className="font-serif text-xl font-bold text-temple-gold leading-tight">
                    {t(lang, "hero_name")}
                  </div>
                  <div className="text-[10px] text-[oklch(0.65_0.02_88)] tracking-widest uppercase">
                    {t(lang, "footer_tagline")}
                  </div>
                </div>
              </div>
              <p className="text-sm text-[oklch(0.72_0.02_88)] leading-relaxed mb-6">
                {t(lang, "footer_about")}
              </p>
              <div className="flex items-center gap-3">
                {[
                  { Icon: Facebook, label: "Facebook" },
                  { Icon: Twitter, label: "Twitter" },
                  { Icon: Youtube, label: "YouTube" },
                ].map(({ Icon, label }) => (
                  <button
                    type="button"
                    key={label}
                    aria-label={label}
                    className="w-9 h-9 rounded-full border border-[oklch(0.72_0.12_75_/40%)] flex items-center justify-center text-temple-gold hover:bg-temple-gold hover:text-temple-brown transition-colors"
                    data-ocid="footer.link"
                  >
                    <Icon size={15} />
                  </button>
                ))}
              </div>
            </div>

            {/* Column 2: Contact */}
            <div>
              <h4 className="font-serif text-lg font-bold text-temple-gold mb-6">
                {t(lang, "footer_contact")}
              </h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <Phone
                    size={15}
                    className="text-temple-gold mt-0.5 flex-shrink-0"
                  />
                  <div>
                    <p className="text-xs text-[oklch(0.55_0.02_88)] uppercase tracking-wider mb-1">
                      {t(lang, "footer_phone_label")}
                    </p>
                    <p className="text-sm text-[oklch(0.80_0.02_88)]">
                      +1 (555) 234-5678
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail
                    size={15}
                    className="text-temple-gold mt-0.5 flex-shrink-0"
                  />
                  <div>
                    <p className="text-xs text-[oklch(0.55_0.02_88)] uppercase tracking-wider mb-1">
                      {t(lang, "footer_email_label")}
                    </p>
                    <p className="text-sm text-[oklch(0.80_0.02_88)]">
                      info@viharatemple.org
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin
                    size={15}
                    className="text-temple-gold mt-0.5 flex-shrink-0"
                  />
                  <div>
                    <p className="text-xs text-[oklch(0.55_0.02_88)] uppercase tracking-wider mb-1">
                      {t(lang, "footer_address_label")}
                    </p>
                    <p className="text-sm text-[oklch(0.80_0.02_88)]">
                      {t(lang, "footer_address")}
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Column 3: Quick Links + Hours */}
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h4 className="font-serif text-lg font-bold text-temple-gold mb-6">
                  {t(lang, "footer_links")}
                </h4>
                <ul className="space-y-2">
                  {NAV_LINKS.slice(0, 6).map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={(e) => {
                          e.preventDefault();
                          scrollTo(link.href);
                        }}
                        className="text-sm text-[oklch(0.72_0.02_88)] hover:text-temple-gold transition-colors flex items-center gap-1"
                        data-ocid="footer.link"
                      >
                        <ChevronRight size={11} className="text-temple-gold" />
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-serif text-lg font-bold text-temple-gold mb-6">
                  {t(lang, "footer_hours")}
                </h4>
                <ul className="space-y-2">
                  {[
                    { day: t(lang, "footer_mon_fri"), hrs: "5:30 – 9:00 PM" },
                    { day: t(lang, "footer_sat"), hrs: "5:30 AM – 9:00 PM" },
                    { day: t(lang, "footer_sun"), hrs: "6:00 AM – 8:00 PM" },
                    {
                      day: t(lang, "footer_hol"),
                      hrs: t(lang, "footer_by_appt"),
                    },
                  ].map((h) => (
                    <li key={h.day}>
                      <p className="text-[10px] text-[oklch(0.55_0.02_88)] uppercase tracking-wider">
                        {h.day}
                      </p>
                      <p className="text-sm text-[oklch(0.80_0.02_88)]">
                        {h.hrs}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div
          className="border-t"
          style={{ borderColor: "oklch(0.72 0.12 75 / 20%)" }}
        >
          <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-[oklch(0.55_0.02_88)]">
              {t(lang, "hero_name")} &copy; {new Date().getFullYear()}.{" "}
              {t(lang, "footer_rights")}
            </p>
            <p className="text-xs text-[oklch(0.45_0.02_88)]">
              {t(lang, "built_with")}{" "}
              <Heart size={11} className="inline text-temple-gold" />{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-temple-gold hover:underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
