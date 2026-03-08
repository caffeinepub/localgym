import { Toaster } from "@/components/ui/sonner";
import {
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  Dumbbell,
  MapPin,
  Menu,
  Phone,
  Star,
  Users,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { useActor } from "./hooks/useActor";

/* ─────────── ID generator ─────────── */
function generateId(): string {
  return crypto.randomUUID
    ? crypto.randomUUID()
    : Math.random().toString(36).slice(2) + Date.now().toString(36);
}

/* ─────────── Fade-in animation variant ─────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: "easeOut" as const },
  }),
};

/* ─────────── InView wrapper ─────────── */
function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      variants={fadeUp}
      custom={delay}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ─────────── Navigation ─────────── */
function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { label: "Home", href: "#home", ocid: "nav.home.link" },
    { label: "About", href: "#about", ocid: "nav.about.link" },
    { label: "Pricing", href: "#pricing", ocid: "nav.pricing.link" },
    { label: "Contact", href: "#contact", ocid: "nav.contact.link" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-background/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2 group">
          <Dumbbell
            className="text-primary w-6 h-6 transition-transform group-hover:rotate-12"
            strokeWidth={2.5}
          />
          <span className="font-display font-black text-lg tracking-tight uppercase text-foreground">
            Iron Will<span className="text-primary">.</span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-ocid={l.ocid}
              className="text-muted-foreground hover:text-foreground text-sm font-medium uppercase tracking-widest transition-colors duration-200 hover:text-primary"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a href="#pricing" className="hidden md:block gym-btn-primary text-xs">
          Join Now
        </a>

        {/* Mobile burger */}
        <button
          type="button"
          className="md:hidden text-foreground"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-card border-t border-border overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  data-ocid={l.ocid}
                  onClick={() => setOpen(false)}
                  className="text-muted-foreground hover:text-primary text-base font-medium uppercase tracking-widest py-2 border-b border-border/50 last:border-0 transition-colors"
                >
                  {l.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  window.location.hash = "#pricing";
                }}
                className="gym-btn-primary text-center mt-2 w-full"
              >
                Join Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/* ─────────── Hero ─────────── */
function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/assets/generated/gym-hero.dim_1600x900.jpg')",
        }}
      />
      {/* Dark overlay — gradient for depth */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/75 to-black/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />

      {/* Orange glow */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-primary/10 blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-16 w-full">
        <motion.div
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.12 } },
          }}
          initial="hidden"
          animate="visible"
          className="max-w-2xl"
        >
          <motion.span variants={fadeUp} className="section-label mb-6 block">
            ▶ Est. 2015 — Downtown's Premier Fitness Club
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="text-6xl md:text-8xl font-black leading-none mb-6 font-display"
            style={{ fontStretch: "125%" }}
          >
            Iron Will <span className="text-primary block">Gym</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="text-xl md:text-2xl font-display font-medium uppercase tracking-widest text-muted-foreground mb-10"
          >
            Forge Your Strength
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="text-base text-muted-foreground max-w-md mb-12 leading-relaxed font-body normal-case tracking-normal"
            style={{ fontStretch: "normal" }}
          >
            Push past your limits in our state-of-the-art facility. Expert
            trainers, premium equipment, and a community that drives results.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="flex flex-wrap gap-4 items-center"
          >
            <a
              href="#pricing"
              data-ocid="hero.primary_button"
              className="gym-btn-primary"
            >
              Join Now
            </a>
            <a href="#about" className="gym-btn-outline">
              Learn More
            </a>
          </motion.div>

          {/* Stats strip */}
          <motion.div
            variants={fadeUp}
            className="mt-16 flex gap-8 md:gap-12 border-t border-white/10 pt-8"
          >
            {[
              { value: "2,400+", label: "Members" },
              { value: "45+", label: "Classes / Week" },
              { value: "12", label: "Expert Trainers" },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-2xl md:text-3xl font-display font-black text-primary">
                  {s.value}
                </p>
                <p className="text-xs text-muted-foreground uppercase tracking-widest mt-1">
                  {s.label}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-muted-foreground"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <ChevronDown className="w-4 h-4" />
      </motion.div>
    </section>
  );
}

/* ─────────── Feature Card ─────────── */
function FeatureCard({
  icon: Icon,
  title,
  description,
  delay,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  delay: number;
}) {
  return (
    <Reveal delay={delay}>
      <div className="group relative p-8 bg-card border border-border hover:border-primary/50 transition-all duration-300 h-full">
        {/* Corner accent */}
        <div className="absolute top-0 right-0 w-0 h-0 border-l-[24px] border-l-transparent border-t-[24px] border-t-primary/30 group-hover:border-t-primary transition-colors duration-300" />

        <div className="w-12 h-12 bg-primary/10 border border-primary/20 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-300">
          <Icon className="w-6 h-6 text-primary" strokeWidth={1.5} />
        </div>

        <h3 className="text-lg font-display font-black uppercase tracking-tight mb-3 text-foreground">
          {title}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed font-body">
          {description}
        </p>
      </div>
    </Reveal>
  );
}

/* ─────────── About / Features ─────────── */
function About() {
  const features = [
    {
      icon: Dumbbell,
      title: "Modern Equipment",
      description:
        "Over 200 pieces of premium strength and cardio equipment. Squat racks, cable machines, free weights up to 150 lbs — everything a serious athlete needs.",
    },
    {
      icon: Users,
      title: "Expert Trainers",
      description:
        "12 certified personal trainers with specialties in powerlifting, HIIT, bodybuilding, and sports performance. Real coaching, real results.",
    },
    {
      icon: Clock,
      title: "Flexible Hours",
      description:
        "Open Mon–Fri 5am–11pm and Sat–Sun 7am–9pm. Early risers and night owls both welcome. Never miss a session.",
    },
    {
      icon: Zap,
      title: "Iron Community",
      description:
        "45+ weekly classes including CrossFit, spin, yoga, and boxing. Compete in monthly challenges and track your progress on our member leaderboard.",
    },
  ];

  return (
    <section
      id="about"
      className="py-28 bg-background relative overflow-hidden"
    >
      {/* Decorative vertical line */}
      <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <Reveal>
              <span className="section-label mb-4 block">Why Iron Will</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="text-5xl md:text-6xl font-display font-black leading-none">
                Built For <span className="text-primary">Champions</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <p className="text-muted-foreground max-w-sm text-sm leading-relaxed md:text-right">
              Every detail of Iron Will Gym has been engineered around one goal
              — helping you become the strongest version of yourself.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((f, i) => (
            <FeatureCard key={f.title} {...f} delay={i * 0.1} />
          ))}
        </div>

        {/* Trainer image band */}
        <Reveal delay={0.2} className="mt-16">
          <div className="relative overflow-hidden h-64 md:h-80">
            <img
              src="/assets/generated/gym-trainer.dim_800x600.jpg"
              alt="Expert training session"
              className="w-full h-full object-cover object-center"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background" />
            <div className="absolute inset-0 flex items-center justify-center">
              <blockquote className="text-center max-w-lg px-6">
                <p className="text-2xl md:text-3xl font-display font-black uppercase leading-tight">
                  "No excuses. Only{" "}
                  <span className="text-primary">results</span>."
                </p>
                <cite className="text-muted-foreground text-xs tracking-widest uppercase mt-3 block not-italic">
                  — Marcus Reid, Head Coach
                </cite>
              </blockquote>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─────────── Pricing ─────────── */
function PricingCard({
  name,
  price,
  features,
  popular,
  ocid,
  delay,
}: {
  name: string;
  price: number;
  features: string[];
  popular?: boolean;
  ocid: string;
  delay: number;
}) {
  return (
    <Reveal delay={delay} className="flex">
      <div
        className={`relative flex flex-col w-full border transition-all duration-300 ${
          popular
            ? "border-primary bg-card shadow-[0_0_60px_oklch(0.68_0.21_40_/_0.15)]"
            : "border-border bg-card hover:border-primary/40"
        }`}
      >
        {/* Popular badge */}
        {popular && (
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-display font-black uppercase tracking-widest px-4 py-1.5 flex items-center gap-1">
            <Star className="w-3 h-3 fill-current" />
            Most Popular
          </div>
        )}

        {/* Corner decoration */}
        {popular && (
          <div className="absolute top-0 right-0 w-0 h-0 border-l-[40px] border-l-transparent border-t-[40px] border-t-primary/40" />
        )}

        <div className="p-8 flex-1">
          <span className="section-label mb-4 block">{name}</span>
          <div className="flex items-baseline gap-1 mb-2">
            <span className="text-5xl font-display font-black text-foreground">
              ${price.toLocaleString()}
            </span>
            <span className="text-muted-foreground text-sm">/month</span>
          </div>
          <div className="w-12 h-0.5 bg-primary my-6" />

          <ul className="space-y-3">
            {features.map((f) => (
              <li key={f} className="flex items-start gap-3 text-sm">
                <CheckCircle2
                  className="w-4 h-4 text-primary shrink-0 mt-0.5"
                  strokeWidth={2}
                />
                <span className="text-muted-foreground">{f}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-8 pt-0">
          <a
            href="#contact"
            data-ocid={ocid}
            className={`block text-center ${popular ? "gym-btn-primary" : "gym-btn-outline"}`}
          >
            Get Started
          </a>
        </div>
      </div>
    </Reveal>
  );
}

function Pricing() {
  const plans = [
    {
      name: "Regular Plan",
      price: 800,
      popular: false,
      ocid: "pricing.regular.button",
      features: [
        "Full Gym Access",
        "All Cardio Equipment",
        "Locker Room & Showers",
        "2 Group Classes / Week",
        "Fitness Assessment",
        "Member App Access",
      ],
    },
    {
      name: "Premium Plan",
      price: 1500,
      popular: true,
      ocid: "pricing.premium.button",
      features: [
        "Everything in Regular",
        "Unlimited Group Classes",
        "Personal Trainer (2x / Week)",
        "Nutrition Consultation",
        "Priority Class Booking",
        "Towel Service",
        "Guest Passes (2 / Month)",
        "Recovery Room Access",
      ],
    },
  ];

  return (
    <section id="pricing" className="py-28 bg-background relative">
      {/* Background grid texture */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(oklch(0.95 0.01 80) 1px, transparent 1px), linear-gradient(90deg, oklch(0.95 0.01 80) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <Reveal>
            <span className="section-label mb-4 block">Membership Plans</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-5xl md:text-6xl font-display font-black leading-none">
              Invest In Your <span className="text-primary">Strength</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-muted-foreground mt-4 text-sm max-w-md mx-auto leading-relaxed">
              No contracts. No hidden fees. Cancel or upgrade anytime. Your
              commitment to fitness, our commitment to results.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {plans.map((p, i) => (
            <PricingCard key={p.name} {...p} delay={i * 0.15} />
          ))}
        </div>

        <Reveal delay={0.3}>
          <p className="text-center text-xs text-muted-foreground mt-10 uppercase tracking-widest">
            All plans include free fitness assessment & member app access
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ─────────── Contact ─────────── */
function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const { actor } = useActor();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error("Please fill in all fields.");
      return;
    }
    setStatus("loading");
    try {
      const id = generateId();
      if (actor) {
        await actor.submit(form.name, form.email, form.message, id);
      }
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
      toast.success("Message sent! We'll be in touch soon.");
    } catch (err) {
      console.error(err);
      setStatus("error");
      toast.error("Something went wrong. Please try again.");
    }
  };

  const info = [
    {
      icon: MapPin,
      label: "Address",
      value: "123 Iron Street, Downtown",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+1 (555) 000-1234",
    },
    {
      icon: Calendar,
      label: "Hours",
      value: "Mon–Fri 5am–11pm\nSat–Sun 7am–9pm",
    },
  ];

  return (
    <section id="contact" className="py-28 bg-card relative overflow-hidden">
      {/* Orange glow */}
      <div className="absolute right-0 bottom-0 w-96 h-96 rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-16">
          <Reveal>
            <span className="section-label mb-4 block">Get In Touch</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-5xl md:text-6xl font-display font-black leading-none">
              Start Your <span className="text-primary">Journey</span>
            </h2>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Form */}
          <Reveal delay={0.1}>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="text-xs font-display font-bold uppercase tracking-widest text-muted-foreground mb-2 block"
                >
                  Full Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Alex Johnson"
                  required
                  data-ocid="contact.name.input"
                  className="w-full bg-background border border-border px-4 py-3 text-foreground placeholder:text-muted-foreground/50 text-sm focus:outline-none focus:border-primary transition-colors duration-200"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="text-xs font-display font-bold uppercase tracking-widest text-muted-foreground mb-2 block"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="alex@example.com"
                  required
                  data-ocid="contact.email.input"
                  className="w-full bg-background border border-border px-4 py-3 text-foreground placeholder:text-muted-foreground/50 text-sm focus:outline-none focus:border-primary transition-colors duration-200"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="text-xs font-display font-bold uppercase tracking-widest text-muted-foreground mb-2 block"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us about your fitness goals..."
                  required
                  rows={5}
                  data-ocid="contact.message.textarea"
                  className="w-full bg-background border border-border px-4 py-3 text-foreground placeholder:text-muted-foreground/50 text-sm focus:outline-none focus:border-primary transition-colors duration-200 resize-none"
                />
              </div>

              {/* State feedback */}
              <AnimatePresence>
                {status === "success" && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    data-ocid="contact.success_state"
                    className="flex items-center gap-2 text-sm text-primary border border-primary/30 bg-primary/5 px-4 py-3"
                  >
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    Message sent! We'll be in touch within 24 hours.
                  </motion.div>
                )}
                {status === "error" && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    data-ocid="contact.error_state"
                    className="text-sm text-destructive border border-destructive/30 bg-destructive/5 px-4 py-3"
                  >
                    Something went wrong. Please try again or call us directly.
                  </motion.div>
                )}
              </AnimatePresence>

              <button
                type="submit"
                disabled={status === "loading"}
                data-ocid="contact.submit_button"
                className="gym-btn-primary w-full justify-center flex items-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === "loading" ? (
                  <>
                    <span
                      data-ocid="contact.loading_state"
                      className="inline-block w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin"
                    />
                    Sending...
                  </>
                ) : (
                  "Send Message"
                )}
              </button>
            </form>
          </Reveal>

          {/* Info column */}
          <div className="space-y-8">
            {info.map((item, i) => (
              <Reveal key={item.label} delay={i * 0.1 + 0.2}>
                <div className="flex gap-5 group">
                  <div className="w-12 h-12 border border-primary/30 bg-primary/5 flex items-center justify-center shrink-0 group-hover:bg-primary/15 transition-colors duration-300">
                    <item.icon
                      className="w-5 h-5 text-primary"
                      strokeWidth={1.5}
                    />
                  </div>
                  <div>
                    <p className="text-xs font-display font-bold uppercase tracking-widest text-muted-foreground mb-1">
                      {item.label}
                    </p>
                    <p className="text-foreground text-sm whitespace-pre-line leading-relaxed">
                      {item.value}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}

            {/* Decorative divider + CTA */}
            <Reveal delay={0.5}>
              <div className="pt-4 border-t border-border">
                <p className="text-xs text-muted-foreground uppercase tracking-widest mb-4">
                  Ready to start today?
                </p>
                <a
                  href="#pricing"
                  className="gym-btn-outline inline-block text-xs"
                >
                  View Plans
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────── Footer ─────────── */
function Footer() {
  const year = new Date().getFullYear();
  const utm = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`;

  return (
    <footer className="bg-background border-t border-border py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <Dumbbell className="text-primary w-5 h-5" strokeWidth={2.5} />
            <span className="font-display font-black text-base uppercase text-foreground">
              Iron Will<span className="text-primary">.</span>
            </span>
          </div>

          {/* Links */}
          <nav className="flex gap-6 text-xs text-muted-foreground uppercase tracking-widest">
            {[
              { label: "Home", href: "#home" },
              { label: "About", href: "#about" },
              { label: "Pricing", href: "#pricing" },
              { label: "Contact", href: "#contact" },
            ].map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="hover:text-primary transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* Attribution */}
          <p className="text-xs text-muted-foreground">
            © {year}. Built with ♥ using{" "}
            <a
              href={utm}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ─────────── App ─────────── */
export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Toaster position="top-right" theme="dark" />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Pricing />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
