"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  ChevronDown,
  Clock3,
  Home,
  Mail,
  Menu,
  Sparkles,
  X,
} from "lucide-react";
import { GithubIcon, InstagramIcon, LinkedinIcon } from "@/components/Icons";
import TechText from "@/components/TechText";
import VenomButton from "@/components/VenomButton";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import { projects } from "@/lib/projects";
import { SITE } from "@/lib/site";

const navItems = [
  { label: "Work", count: "07", href: "#work", isRoute: false },
  { label: "Skills", count: "06", href: "#skills", isRoute: false },
  { label: "Experience", count: "2y+", href: "#experience", isRoute: false },
  { label: "About", count: "", href: "/about", isRoute: true },
  { label: "Projects", count: "", href: "/projects", isRoute: true },
  { label: "Contact", count: "", href: "#contact", isRoute: false },
];

const mobileMenuItems = navItems;

const socialLinks = [
  { label: "Instagram", href: SITE.instagram, icon: InstagramIcon },
  { label: "LinkedIn", href: PORTFOLIO_DATA.personal.linkedin, icon: LinkedinIcon },
  { label: "GitHub", href: PORTFOLIO_DATA.personal.github, icon: GithubIcon },
];

const mobileDockItems = [
  { label: "Home", href: "#home", section: "home", icon: Home },
  { label: "Work", href: "#work", section: "work", icon: BriefcaseBusiness },
  { label: "Skills", href: "#skills", section: "skills", icon: Sparkles },
  { label: "Story", href: "#experience", section: "experience", icon: Clock3 },
  { label: "Contact", href: "#contact", section: "contact", icon: Mail },
];

function ArrowBubble() {
  return (
    <span className="relative flex size-8 shrink-0 overflow-hidden rounded-full border border-neutral-200 bg-white shadow-sm">
      <ArrowRight className="absolute left-1/2 top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 transition-transform duration-300 group-hover:translate-x-6" />
      <ArrowRight className="absolute left-1/2 top-1/2 size-4 -translate-x-8 -translate-y-1/2 transition-transform duration-300 group-hover:-translate-x-1/2" />
    </span>
  );
}

function SectionHeading({
  children,
  backdrop,
  align = "center",
  dark = false,
  backdropFontSize = "clamp(3.5rem, 12vw, 11rem)",
  backdropClassName = "",
}: {
  children: React.ReactNode;
  backdrop: string;
  align?: "left" | "center";
  dark?: boolean;
  backdropFontSize?: string;
  backdropClassName?: string;
}) {
  return (
    <div className={`relative ${align === "center" ? "flex justify-center" : ""}`}>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute ${align === "center" ? "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" : "left-0 top-1/2 -translate-y-1/2"} select-none whitespace-nowrap font-sans font-extrabold uppercase leading-none tracking-[-0.04em] ${dark ? "text-white opacity-[0.045]" : "text-black/[0.04]"} ${backdropClassName}`}
        style={{ fontSize: backdropFontSize }}
      >
        {backdrop}
      </span>
      <h2
        className={`relative z-10 text-3xl font-bold uppercase tracking-tight sm:text-4xl md:text-5xl ${dark ? "text-white" : ""}`}
      >
        <span>/</span>
        {children}
      </h2>
    </div>
  );
}

export function HimuHome() {
  const [activeSkill, setActiveSkill] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isDesktopNavFloating, setIsDesktopNavFloating] = useState(false);
  const closeMenuButtonRef = useRef<HTMLButtonElement>(null);
  const { personal, skills, experienceEducation } = PORTFOLIO_DATA;

  useEffect(() => {
    if (!isMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeMenuButtonRef.current?.focus();

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const sections = mobileDockItems
      .map((item) => document.getElementById(item.section))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleSection) setActiveSection(visibleSection.target.id);
      },
      { rootMargin: "-25% 0px -60%", threshold: [0, 0.1, 0.25, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let frame = 0;
    const updateDesktopNav = () => {
      const scrollTop = Math.max(window.scrollY, document.documentElement.scrollTop);
      setIsDesktopNavFloating(scrollTop > 90);
    };
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        updateDesktopNav();
      });
    };
    updateDesktopNav();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div className="navsoul-page min-h-screen w-full p-3 sm:p-5 md:p-6">
      <a
        href="#main-content"
        className="sr-only z-[100] rounded-full bg-neutral-950 px-4 py-2 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to main content
      </a>

      <main id="main-content">
        <div className="relative overflow-hidden rounded-[1.75rem] bg-white shadow-[0_30px_80px_-30px_rgba(0,0,0,0.25)] md:rounded-[2.25rem]">
          <section
            id="home"
            className="relative flex min-h-[calc(100svh-2rem)] flex-col px-5 pb-5 pt-6 sm:px-8 sm:pb-7 sm:pt-8 md:px-10 md:pb-8 md:pt-10"
          >
            <nav
              className="relative z-50 flex items-center justify-end lg:justify-center"
              aria-label="Primary navigation"
            >
              <ul className="hidden items-center gap-7 lg:flex">
                {navItems.map((item) => (
                  <li key={item.label}>
                    {item.isRoute ? (
                      <Link
                        className="inline-flex items-baseline gap-1 text-sm font-medium text-neutral-700 hover:text-black"
                        href={item.href}
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <a
                        className="inline-flex items-baseline gap-1 text-sm font-medium text-neutral-700 hover:text-black"
                        href={item.href}
                      >
                        {item.label}
                        {item.count && (
                          <span className="text-xs text-neutral-600">[{item.count}]</span>
                        )}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                aria-label="Open navigation menu"
                aria-expanded={isMenuOpen}
                aria-controls="mobile-navigation"
                onClick={() => setIsMenuOpen(true)}
                className="flex size-11 items-center justify-center rounded-full border border-black/10 bg-white/85 text-neutral-800 shadow-sm backdrop-blur-sm transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black lg:hidden"
              >
                <Menu className="size-[18px]" strokeWidth={1.8} />
              </button>
            </nav>

            <div className="relative flex flex-1 flex-col justify-center md:mt-4 md:block">
              <div className="h-36 w-full md:pointer-events-none md:absolute md:inset-x-0 md:top-2 md:flex md:h-[clamp(190px,24vw,300px)] md:justify-center">
                <div className="h-full w-full md:pointer-events-auto md:w-[clamp(340px,58vw,720px)]">
                  <TechText
                    text="Himanshu"
                    fontFamily={'"Segoe Script", "Brush Script MT", cursive'}
                    fontWeight={500}
                    fontSize={260}
                    letterSpacing={-0.1}
                    color="#171717"
                    accentColor="#525252"
                    reveal="letter"
                    intro="assemble"
                    introDuration={1.8}
                    clickKick
                    guides={false}
                    style={{}}
                  />
                </div>
              </div>

              <div className="relative mx-auto -mt-1 flex h-60 w-52 shrink-0 select-none items-end justify-center md:absolute md:bottom-0 md:left-1/2 md:z-10 md:mt-0 md:h-[62vh] md:w-[clamp(350px,32vw,448px)] md:-translate-x-1/2 md:translate-y-6">
                <Image
                  src="/himanshu-profile.webp"
                  alt={`${personal.name} portrait`}
                  fill
                  unoptimized
                  loading="eager"
                  fetchPriority="high"
                  sizes="(min-width: 768px) 448px, 208px"
                  className="pointer-events-none object-contain object-bottom"
                />
              </div>

              <div className="mt-2 text-center md:absolute md:bottom-[74px] md:left-0 md:z-20 md:mt-0 md:text-left">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-neutral-600">
                  {SITE.personName} · {SITE.name}
                </p>
                <h1 className="mt-1 text-2xl font-semibold tracking-tight md:text-3xl">
                  Software Engineer
                </h1>
                <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-neutral-600 md:mx-0">
                  Building digital products that are fast, reliable, and user-focused.
                </p>
              </div>

              <div className="mx-auto mt-8 grid w-full max-w-sm grid-cols-2 gap-2.5 md:contents">
                <div className="flex w-full items-center justify-center md:absolute md:bottom-2 md:left-0 md:z-20 md:block md:w-auto">
                  <VenomButton
                    label="Let's collaborate"
                    size={48}
                    font={{ fontSize: "14px", fontWeight: 600, padding: "0 18px" }}
                    onClick={() =>
                      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
                    }
                  />
                </div>
                <div className="contents md:absolute md:bottom-2 md:right-0 md:z-20 md:flex md:flex-col md:gap-3">
                  {socialLinks.map(({ label, href, icon: Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative isolate flex h-11 items-center justify-between rounded-full bg-white py-1.5 pl-3 pr-1.5 text-sm font-semibold shadow-[0_10px_24px_-12px_rgba(0,0,0,0.55)] ring-1 ring-black/5 after:pointer-events-none after:absolute after:inset-0 after:-z-10 after:translate-x-[2px] after:translate-y-[2px] after:rounded-full after:border after:border-black md:w-48 md:pl-4"
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        <Icon className="size-4 shrink-0" />
                        <span className="truncate">{label}</span>
                      </span>
                      <ArrowBubble />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section
            id="work"
            className="relative px-5 py-20 sm:px-8 sm:py-24 md:px-10 md:pb-32 md:pt-32"
          >
            <SectionHeading backdrop="Portfolio">Selected Work</SectionHeading>
            <div className="mt-14 md:mt-16">
              <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-black/10 pb-2">
                <div className="-mb-[9px] inline-flex border-b-2 border-neutral-900 pb-2 text-sm font-medium">
                  Real Product
                </div>
                <Link
                  href="/projects"
                  className="text-sm font-semibold text-neutral-700 underline decoration-neutral-300 underline-offset-4 transition-colors hover:text-black"
                >
                  View full project archive →
                </Link>
              </div>
              <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 md:mt-12 md:grid-cols-2 md:gap-y-16">
                {projects.map((project) => {
                  const detailHref = project.hasCaseStudy ? `/projects/${project.id}` : null;
                  const liveHref = project.verifiedLiveUrl;

                  return (
                    <article key={project.id} className="group">
                      {detailHref ? (
                        <Link
                          href={detailHref}
                          className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
                        >
                          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-neutral-100 ring-1 ring-black/5">
                            <Image
                              src={project.image.src}
                              alt={project.image.alt}
                              fill
                              sizes="(min-width: 768px) 45vw, 90vw"
                              className="object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-neutral-900 backdrop-blur-sm">
                              {project.category}
                            </span>
                            <span className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/10">
                              <span className="flex size-14 scale-50 items-center justify-center rounded-full bg-white opacity-0 shadow-lg transition-all group-hover:scale-100 group-hover:opacity-100">
                                <ArrowUpRight className="size-5" />
                              </span>
                            </span>
                          </div>
                          <h3 className="mt-4 text-lg font-semibold text-neutral-950 md:text-xl">
                            {project.title}
                          </h3>
                        </Link>
                      ) : (
                        <a
                          href={liveHref ?? project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-950"
                        >
                          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-neutral-100 ring-1 ring-black/5">
                            <Image
                              src={project.image.src}
                              alt={project.image.alt}
                              fill
                              sizes="(min-width: 768px) 45vw, 90vw"
                              className="object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-neutral-900 backdrop-blur-sm">
                              {project.category}
                            </span>
                            <span className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/10">
                              <span className="flex size-14 scale-50 items-center justify-center rounded-full bg-white opacity-0 shadow-lg transition-all group-hover:scale-100 group-hover:opacity-100">
                                <ArrowUpRight className="size-5" />
                              </span>
                            </span>
                          </div>
                          <h3 className="mt-4 text-lg font-semibold text-neutral-950 md:text-xl">
                            {project.title}
                          </h3>
                        </a>
                      )}

                      <div className="mt-3 flex flex-wrap gap-2">
                        <span className="rounded-full border border-black/10 px-3 py-1 text-xs text-neutral-700">
                          {project.hasCaseStudy ? project.badge : "Live Web Showcase"}
                        </span>
                        {detailHref && (
                          <Link
                            href={detailHref}
                            className="rounded-full border border-black/10 px-3 py-1 text-xs font-medium text-neutral-700 transition-colors hover:border-black hover:text-black"
                          >
                            Case study →
                          </Link>
                        )}
                        {liveHref && (
                          <a
                            href={liveHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open live project: ${project.title}`}
                            className="rounded-full border border-black/10 px-3 py-1 text-xs font-medium text-neutral-700 transition-colors hover:border-black hover:text-black"
                          >
                            Open live project <span aria-hidden="true">↗</span>
                          </a>
                        )}
                        {!liveHref && project.verifiedRepoUrl && (
                          <a
                            href={project.verifiedRepoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`GitHub repo for ${project.title}`}
                            className="rounded-full border border-black/10 px-3 py-1 text-xs font-medium text-neutral-700 transition-colors hover:border-black hover:text-black"
                          >
                            GitHub repo <span aria-hidden="true">↗</span>
                          </a>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>

          <section
            id="skills"
            className="relative overflow-x-clip px-5 pb-16 pt-24 sm:px-8 sm:pb-20 sm:pt-28 md:px-10 md:pb-28 md:pt-36"
          >
            <SectionHeading
              backdrop="Skills"
              align="left"
              backdropFontSize="clamp(5.25rem, 18vw, 19rem)"
              backdropClassName="left-2 sm:left-3 tracking-normal text-black/[0.045]"
            >
              Skills
            </SectionHeading>
            <div className="relative z-10 mt-9 sm:mt-11">
              {skills.map((skill, index) => {
                const active = activeSkill === index;
                return (
                  <div
                    key={skill.title}
                    className={`rounded-2xl transition-colors ${active ? "bg-neutral-800 text-white" : "border-b border-black/10"}`}
                  >
                    <button
                      type="button"
                      aria-expanded={active}
                      onClick={() => setActiveSkill(active ? -1 : index)}
                      className="flex w-full items-center justify-between gap-4 px-2 py-5 text-left sm:px-6 sm:py-6"
                    >
                      <span className="text-2xl font-semibold uppercase tracking-tight sm:text-3xl md:text-4xl">
                        {skill.title}
                      </span>
                      <span
                        className={`flex size-9 shrink-0 items-center justify-center rounded-full ${active ? "bg-white text-black" : "text-black"}`}
                      >
                        <ChevronDown
                          className={`size-5 transition-transform ${active ? "rotate-180" : ""}`}
                        />
                      </span>
                    </button>
                    {active && (
                      <div className="px-2 pb-7 sm:px-6 sm:pb-8">
                        <p className="max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
                          {skill.description}
                        </p>
                        <ul className="mt-4 flex flex-wrap gap-2">
                          {skill.skills.map((item) => (
                            <li
                              key={item}
                              className="rounded-full border border-white/20 px-3 py-1 font-mono text-xs text-white/90"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
            <div className="relative z-10 mt-8">
              <Link
                href="/about#skills"
                className="text-sm font-semibold text-neutral-700 underline decoration-neutral-300 underline-offset-4 transition-colors hover:text-black"
              >
                View all technical skills &amp; profile →
              </Link>
            </div>
          </section>

          <section
            id="experience"
            className="relative overflow-x-clip rounded-b-[1.75rem] bg-neutral-900 px-5 py-16 text-white sm:px-8 sm:py-20 md:rounded-b-[2.25rem] md:px-10 md:py-28"
          >
            <SectionHeading
              backdrop="Experience"
              align="left"
              dark
              backdropFontSize="clamp(4rem, 13.5vw, 13rem)"
            >
              Experience
            </SectionHeading>
            <div className="relative z-10 mt-12 space-y-12 sm:mt-16">
              {experienceEducation.map((item) => (
                <article
                  key={`${item.period}-${item.title}`}
                  className="border-t border-white/10 pt-8 sm:pt-10"
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                    <div>
                      <h3 className="text-2xl font-semibold sm:text-3xl">
                        {item.organization}
                      </h3>
                      <p className="mt-1.5 text-sm text-white/75">{item.title}</p>
                    </div>
                    <span className="text-sm text-white/75">{item.period}</span>
                  </div>
                  <p className="mt-6 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
                    {item.description}
                  </p>
                  <span className="mt-6 inline-flex rounded-full border border-white/20 px-3 py-1.5 text-xs text-white/80">
                    {item.grade}
                  </span>
                </article>
              ))}
            </div>
            <div className="relative z-10 mt-12 border-t border-white/10 pt-8">
              <Link
                href="/about"
                className="text-sm font-semibold text-white/85 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white"
              >
                Read full background &amp; quick answers →
              </Link>
            </div>
          </section>
        </div>
      </main>

      <footer id="contact" className="relative">
        <div className="flex flex-col items-center px-6 py-24 text-center sm:py-28 md:py-36">
          <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 shadow-sm ring-1 ring-black/5">
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60" />
              <span className="relative inline-flex size-2.5 rounded-full bg-emerald-500" />
            </span>
            <span className="text-sm font-medium">Available for New Project</span>
          </div>
          <h2 className="mt-7 text-4xl font-bold uppercase tracking-tight sm:text-5xl md:text-6xl">
            Have a project in mind?
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-neutral-700 sm:text-base">
            Together, we can create something clear and impactful. Let&apos;s collaborate to
            bring your ideas to life — fast, reliable, and built to last.
          </p>
          <a
            href={`mailto:${personal.email}`}
            className="group relative isolate mt-8 hidden items-center gap-3 rounded-full bg-white py-2.5 pl-6 pr-2.5 shadow-[0_12px_25px_-10px_rgba(0,0,0,0.5)] ring-1 ring-black/5 after:pointer-events-none after:absolute after:inset-0 after:-z-10 after:translate-x-[2px] after:translate-y-[2px] after:rounded-full after:border after:border-black sm:inline-flex"
          >
            <span className="font-semibold">Contact Me</span>
            <ArrowBubble />
          </a>
          <div className="mt-8 grid w-full max-w-[280px] grid-cols-2 gap-3 sm:mt-14 sm:flex sm:max-w-none sm:flex-wrap sm:items-center sm:justify-center">
            <a
              href={`mailto:${personal.email}`}
              className="group relative isolate inline-flex h-11 items-center justify-between rounded-full bg-white py-1.5 pl-3 pr-1.5 text-xs font-semibold shadow-[0_12px_24px_-12px_rgba(0,0,0,0.55)] ring-1 ring-black/5 after:pointer-events-none after:absolute after:inset-0 after:-z-10 after:translate-x-[2px] after:translate-y-[2px] after:rounded-full after:border after:border-black sm:hidden"
            >
              <span>Contact Me</span>
              <ArrowBubble />
            </a>
            <Link
              href="/about"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-neutral-950 py-1.5 pl-1.5 pr-3 text-xs font-semibold text-white shadow-[0_12px_24px_-12px_rgba(0,0,0,0.65)] sm:gap-2.5 sm:pr-4 sm:text-sm"
            >
              <span className="relative size-8 overflow-hidden rounded-full bg-neutral-800">
                <Image
                  src="/himanshu-profile.webp"
                  alt=""
                  fill
                  unoptimized
                  loading="eager"
                  sizes="32px"
                  className="object-cover object-top"
                />
              </span>
              Himanshu
            </Link>
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative isolate inline-flex h-11 items-center justify-between gap-1.5 rounded-full bg-white py-1.5 pl-3 pr-1.5 text-xs font-semibold shadow-[0_12px_24px_-12px_rgba(0,0,0,0.55)] ring-1 ring-black/5 after:pointer-events-none after:absolute after:inset-0 after:-z-10 after:translate-x-[2px] after:translate-y-[2px] after:rounded-full after:border after:border-black sm:gap-3 sm:pl-4 sm:text-sm"
              >
                <span className="flex items-center gap-2">
                  <Icon className="size-4" />
                  {label}
                </span>
                <ArrowBubble />
              </a>
            ))}
            <a
              href={`mailto:${personal.email}`}
              className="group relative isolate inline-flex h-11 items-center justify-between gap-1.5 rounded-full bg-white py-1.5 pl-3 pr-1.5 text-xs font-semibold shadow-[0_12px_24px_-12px_rgba(0,0,0,0.55)] ring-1 ring-black/5 after:pointer-events-none after:absolute after:inset-0 after:-z-10 after:translate-x-[2px] after:translate-y-[2px] after:rounded-full after:border after:border-black sm:gap-3 sm:pl-4 sm:text-sm"
            >
              <span className="flex items-center gap-2">
                <Mail className="size-4" />
                Email
              </span>
              <ArrowBubble />
            </a>
          </div>
          <nav
            aria-label="Footer site pages"
            className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-neutral-700"
          >
            <Link className="underline-offset-4 hover:text-black hover:underline" href="/about">
              About
            </Link>
            <Link
              className="underline-offset-4 hover:text-black hover:underline"
              href="/projects"
            >
              Projects
            </Link>
            <Link className="underline-offset-4 hover:text-black hover:underline" href="/contact">
              Contact
            </Link>
          </nav>
        </div>
      </footer>

      <nav
        aria-label="Sticky primary navigation"
        aria-hidden={!isDesktopNavFloating}
        className={`fixed left-1/2 top-6 z-[70] hidden h-12 -translate-x-1/2 items-center rounded-full border border-black/[0.06] bg-white px-6 shadow-[0_8px_24px_rgba(0,0,0,0.16)] transition-[opacity,transform,visibility] duration-300 lg:flex ${isDesktopNavFloating ? "visible translate-y-0 opacity-100" : "pointer-events-none invisible -translate-y-3 opacity-0"}`}
      >
        <ul className="flex items-center gap-7">
          {navItems.map((item) => (
            <li key={item.label}>
              {item.isRoute ? (
                <Link
                  tabIndex={isDesktopNavFloating ? undefined : -1}
                  className="inline-flex items-baseline gap-1 whitespace-nowrap text-sm font-medium text-neutral-700 transition-colors hover:text-black"
                  href={item.href}
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  tabIndex={isDesktopNavFloating ? undefined : -1}
                  className="inline-flex items-baseline gap-1 whitespace-nowrap text-sm font-medium text-neutral-700 transition-colors hover:text-black"
                  href={item.href}
                >
                  {item.label}
                  {item.count && (
                    <span className="text-xs text-neutral-600">[{item.count}]</span>
                  )}
                </a>
              )}
            </li>
          ))}
        </ul>
      </nav>

      {isMenuOpen && (
        <div
          className="fixed inset-0 z-[100] flex justify-end bg-black/35 backdrop-blur-[3px] lg:hidden"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setIsMenuOpen(false);
          }}
        >
          <aside
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="flex h-full w-[83vw] max-w-[360px] flex-col border-l border-white/15 bg-[#090909] px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-[max(1rem,env(safe-area-inset-top))] text-white shadow-[-24px_0_70px_rgba(0,0,0,0.28)]"
          >
            <div className="flex items-center justify-between">
              <span className="text-xl font-bold tracking-tight">Himanshu</span>
              <button
                ref={closeMenuButtonRef}
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setIsMenuOpen(false)}
                className="flex size-11 items-center justify-center rounded-full border border-white/25 text-white/90 transition-colors hover:border-white/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <X className="size-[18px]" strokeWidth={1.7} />
              </button>
            </div>

            <nav className="mt-7" aria-label="Mobile navigation">
              <ul>
                {mobileMenuItems.map((item) => (
                  <li key={item.label} className="border-b border-white/[0.08]">
                    <Link
                      href={item.href}
                      onClick={() => setIsMenuOpen(false)}
                      className="group flex items-center justify-between py-4 text-xl font-medium tracking-tight text-white/90 transition-colors hover:text-white"
                    >
                      <span>{item.label}</span>
                      {item.count && (
                        <span className="text-xs font-semibold tracking-normal text-white/65 transition-colors group-hover:text-white/85">
                          [{item.count}]
                        </span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-auto">
              <a
                href={`mailto:${personal.email}`}
                className="group inline-flex items-center gap-2 rounded-full bg-white py-2 pl-4 pr-1.5 text-xs font-semibold text-neutral-900"
              >
                Let&apos;s Talk
                <span className="flex size-7 items-center justify-center rounded-full border border-neutral-200">
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </a>
              <div className="mt-3 -ml-2.5 flex items-center gap-1 text-white/75">
                {socialLinks.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex size-11 items-center justify-center rounded-full transition-colors hover:text-white"
                  >
                    <Icon className="size-[18px]" />
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>
      )}

      <nav
        aria-label="Mobile quick navigation"
        className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-1/2 z-40 flex h-16 w-[min(78vw,336px)] -translate-x-1/2 items-center rounded-full border border-black/[0.04] bg-white p-1.5 shadow-[0_10px_35px_rgba(0,0,0,0.18)] lg:hidden"
      >
        {mobileDockItems.map(({ label, href, section, icon: Icon }) => {
          const active = activeSection === section;
          return (
            <a
              key={section}
              href={href}
              aria-current={active ? "page" : undefined}
              onClick={() => setActiveSection(section)}
              className={`flex h-full min-w-0 flex-1 flex-col items-center justify-center rounded-full transition-all duration-300 ${active ? "bg-neutral-950 text-white shadow-md" : "text-neutral-600 hover:text-neutral-950"}`}
            >
              <Icon className="size-4" strokeWidth={active ? 2 : 1.7} />
              <span
                className={`mt-0.5 text-[10px] leading-none ${active ? "font-semibold" : "font-medium"}`}
              >
                {label}
              </span>
            </a>
          );
        })}
      </nav>
    </div>
  );
}
