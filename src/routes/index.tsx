import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Check, Mail, Menu, Phone, X, MapPin } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Findelis Accountants & Consultants CC | Namibia" },
      {
        name: "description",
        content:
          "Business, NGO and church registration, VAT, company stamps, business plans and accounting services in Windhoek and Oshakati, Namibia.",
      },
      { property: "og:title", content: "Findelis Accountants & Consultants CC" },
      {
        property: "og:description",
        content: "Professional, reliable and trusted registration and accounting services in Namibia.",
      },
    ],
  }),
  component: Index,
});

const NAV = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Registration", href: "#registration" },
  { label: "Stamps", href: "#stamps" },
  { label: "Contact", href: "#contact" },
];

const SERVICES = [
  { name: "Pty / NGO Registration", price: "N$ 7 500.00" },
  { name: "VAT Registration", price: "N$ 1 000.00" },
  { name: "Company Profile", price: "N$ 1 000.00" },
  { name: "Head Letter", price: "N$ 350.00" },
  { name: "BO Submission", price: "N$ 350.00" },
  { name: "Cash Loan Registration & Licensing", price: "N$ 3 800.00" },
  { name: "Trading / Investment", price: "N$ 2 000.00" },
  { name: "Company Stamp with date", price: "N$ 800.00" },
  { name: "Company Stamp", price: "N$ 600.00" },
  { name: "Business Plans", price: "N$ 2 500.00" },
];

const REQUIREMENTS = [
  "7 members certified ID copies",
  "Residential address of members",
  "Postal address of members",
  "Occupation of members",
  "Deposit of N$ 3 750.00",
];

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "surface-brand shadow-elegant py-3" : "bg-transparent py-6"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5">
        <a href="#home" className="flex flex-col leading-none">
          <span className="font-display text-xl font-bold tracking-wide text-primary-foreground">
            FINDELIS
          </span>
          <span className="text-[0.65rem] uppercase tracking-[0.28em] text-primary-foreground/70">
            Accountants &amp; Consultants
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-link text-sm font-medium uppercase tracking-wider text-primary-foreground/85 hover:text-primary-foreground"
            >
              {item.label}
            </a>
          ))}
          <a
            href="tel:+264817990823"
            className="surface-red rounded-full px-5 py-2 text-sm font-semibold text-primary-foreground shadow-soft transition-transform duration-300 hover:scale-105"
          >
            Call Us
          </a>
        </nav>

        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className="text-primary-foreground md:hidden"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      <div
        className={`overflow-hidden transition-[max-height,opacity] duration-500 md:hidden ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="surface-brand mx-5 mt-4 flex flex-col gap-4 rounded-2xl px-6 py-6">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="text-sm font-medium uppercase tracking-wider text-primary-foreground/90"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="surface-brand relative overflow-hidden pt-36 pb-24 md:pt-44">
      <div className="absolute -right-24 top-1/4 h-80 w-80 rounded-full bg-brand-red/30 blur-3xl float-slow" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
        <div className="reveal">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-primary-foreground/70">
            Professional · Reliable · Trusted
          </p>
          <h1 className="mt-5 text-4xl font-bold leading-[1.05] text-primary-foreground md:text-6xl">
            Your business,
            <br />
            registered the
            <span className="text-brand-red"> right way</span>
          </h1>
          <p className="mt-6 max-w-md text-primary-foreground/80">
            We offer comprehensive solutions to meet all your accounting, registration and
            compliance needs — fast, simple and stress-free.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#services"
              className="surface-red rounded-full px-7 py-3 text-sm font-semibold uppercase tracking-wider text-primary-foreground shadow-soft transition-transform duration-300 hover:scale-105"
            >
              View Services
            </a>
            <a
              href="#contact"
              className="rounded-full border border-primary-foreground/40 px-7 py-3 text-sm font-semibold uppercase tracking-wider text-primary-foreground transition-colors duration-300 hover:bg-primary-foreground/10"
            >
              Get in touch
            </a>
          </div>
          <p className="mt-8 text-sm italic text-primary-foreground/60">
            “Your success, our priority.”
          </p>
        </div>

        <div className="reveal relative mx-auto w-full max-w-sm [animation-delay:150ms]">
          <div className="absolute inset-x-6 bottom-0 top-10 rounded-[2rem] surface-red opacity-70 blur-[2px]" />
          <img
            src="/image-1.jpeg"
            alt="Findelis Kaarina Foustina, Managing Director of Findelis Accountants & Consultants CC"
            className="relative rounded-[2rem] object-cover shadow-elegant"
            loading="eager"
          />
          <div className="relative -mt-8 ml-4 inline-block rounded-xl bg-card px-5 py-3 shadow-soft">
            <p className="font-display text-base font-semibold text-brand-navy">
              Findelis Kaarina Foustina
            </p>
            <p className="text-xs uppercase tracking-widest text-muted-foreground">
              Managing Director
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-5 py-24">
      <h2 className="text-3xl font-bold text-brand-navy md:text-4xl">
        Our <span className="text-brand-red">Services</span>
      </h2>
      <div className="mt-3 h-1 w-20 surface-red rounded-full" />
      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        {SERVICES.map((s) => (
          <div
            key={s.name}
            className="group flex items-center justify-between gap-4 rounded-xl border border-border bg-card px-5 py-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-soft"
          >
            <span className="flex items-center gap-3 text-sm font-medium text-card-foreground">
              <span className="surface-brand flex size-6 shrink-0 items-center justify-center rounded-full text-primary-foreground">
                <Check className="size-3.5" />
              </span>
              {s.name}
            </span>
            <span className="whitespace-nowrap font-display text-base font-bold text-brand-red">
              {s.price}
            </span>
          </div>
        ))}
      </div>
      <p className="mt-8 text-sm text-muted-foreground">
        Also available: taxation services, financial statements, managing accounts, company
        amendment &amp; legal compliance, liquor licensing, company letterheads, seals.
      </p>
    </section>
  );
}

function Registration() {
  return (
    <section id="registration" className="surface-brand py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-2">
        <div>
          <p className="inline-block rounded-full surface-red px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground">
            Registration
          </p>
          <h2 className="mt-6 text-3xl font-bold text-primary-foreground md:text-4xl">
            NGO and Church Registration
          </h2>
          <p className="mt-4 font-display text-4xl font-bold text-brand-red">N$ 7 500 only</p>
          <p className="mt-4 max-w-sm text-primary-foreground/75">
            We are here to make your registration simple and stress-free — very fast and reliable
            services.
          </p>
        </div>
        <div className="rounded-2xl bg-card p-8 shadow-elegant">
          <h3 className="text-lg font-bold uppercase tracking-wide text-brand-navy">
            Requirements
          </h3>
          <ul className="mt-6 space-y-4">
            {REQUIREMENTS.map((r) => (
              <li key={r} className="flex items-start gap-3 text-sm text-card-foreground">
                <span className="surface-brand mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full text-primary-foreground">
                  <Check className="size-3" />
                </span>
                {r}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Stamps() {
  const items = [
    {
      title: "Stamp with date",
      price: "N$ 800.00",
      detail: "Self-inking stamp with adjustable date band.",
    },
    {
      title: "Stamp without date",
      price: "N$ 600.00",
      detail: "Standard self-inking company stamp.",
    },
  ];
  return (
    <section id="stamps" className="mx-auto max-w-6xl px-5 py-24">
      <h2 className="text-3xl font-bold text-brand-navy md:text-4xl">
        Do you want a <span className="text-brand-red">stamp?</span>
      </h2>
      <div className="mt-3 h-1 w-20 surface-red rounded-full" />

      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {items.map((i) => (
          <div
            key={i.title}
            className="rounded-2xl border border-border bg-card p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-soft"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-navy">
              {i.title}
            </p>
            <p className="mt-4 font-display text-3xl font-bold text-brand-red">{i.price}</p>
            <p className="mt-3 text-sm text-muted-foreground">{i.detail}</p>
          </div>
        ))}
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {["Clear impression", "Durable & long lasting", "Perfect for business use"].map((f) => (
          <div
            key={f}
            className="surface-brand flex items-center gap-3 rounded-xl px-5 py-4 text-sm font-medium text-primary-foreground"
          >
            <Check className="size-4 text-brand-red" />
            {f}
          </div>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contact" className="surface-brand relative overflow-hidden pt-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 pb-14 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl font-bold text-primary-foreground">FINDELIS</p>
          <p className="text-xs uppercase tracking-[0.25em] text-primary-foreground/70">
            Accountants &amp; Consultants CC
          </p>
          <p className="mt-5 max-w-xs text-sm text-primary-foreground/70">
            What&apos;s in the ground must come out.
          </p>
        </div>
        <div className="space-y-4 text-sm text-primary-foreground/85">
          <a href="tel:+264817990823" className="flex items-center gap-3 hover:text-brand-red">
            <Phone className="size-4 text-brand-red" /> +264 81 799 0823
          </a>
          <a href="tel:+264857925625" className="flex items-center gap-3 hover:text-brand-red">
            <Phone className="size-4 text-brand-red" /> +264 85 792 5625
          </a>
          <a href="mailto:fkaarina75@gmail.com" className="flex items-center gap-3 hover:text-brand-red">
            <Mail className="size-4 text-brand-red" /> fkaarina75@gmail.com
          </a>
          <p className="flex items-start gap-3">
            <MapPin className="mt-0.5 size-4 text-brand-red" /> Erf 39/8, Oshakati Street,
            Havana, Windhoek, Namibia
          </p>
        </div>
        <nav className="flex flex-col gap-3">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-link w-fit text-sm uppercase tracking-wider text-primary-foreground/80 hover:text-primary-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
      <div className="border-t border-primary-foreground/15 py-6 text-center text-xs text-primary-foreground/60">
        <p>© {new Date().getFullYear()} Findelis Accountants &amp; Consultants CC. All rights reserved.</p>
        <p className="mt-2">
          This application was developed by{" "}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                className="inline font-medium text-primary-foreground underline underline-offset-2 transition-colors hover:text-brand-red"
              >
                Saya Mubiana
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="center" side="top" sideOffset={6}>
              <DropdownMenuItem asChild>
                <a href="mailto:mubianasaya@gmail.com">
                  <Mail /> mubianasaya@gmail.com
                </a>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <a href="tel:+264815580036">
                  <Phone /> +264 81 558 0036
                </a>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </p>
      </div>
    </footer>
  );
}

function Index() {
  return (
    <div className="min-h-screen scroll-smooth">
      <Header />
      <main>
        <Hero />
        <Services />
        <Registration />
        <Stamps />
      </main>
      <Footer />
    </div>
  );
}
