"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Instagram,
  Youtube,
  Gift,
  X,
} from "lucide-react";
import { FaTiktok } from "react-icons/fa";

import { SITE_CONFIG } from "@/constants";
import { GIVEAWAY_API_URL } from "@/lib/giveaway";
import { sitePath } from "@/lib/site-path";

const profilePhoto = sitePath("/links-profile.webp");

const socials = [
  {
    name: "Instagram",
    count: "3.2K",
    label: "followers",
    href: "https://instagram.com/dannysoftdev",
    icon: <Instagram size={21} />,
    featured: false,
  },
  {
    name: "TikTok",
    count: "12K",
    label: "followers",
    href: "https://www.tiktok.com/@dannysoftdev",
    icon: <FaTiktok size={19} />,
    featured: false,
  },
  {
    name: "YouTube",
    count: "20",
    label: "subscribers",
    href: "https://youtube.com/@dannysoftdev",
    icon: <Youtube size={22} />,
    featured: true,
  },
];

const links = [
  {
    name: "GitHub",
    subtitle: "View my code & projects",
    href: "https://github.com/danielolafisoye",
    icon: <Github size={19} />,
  },
  {
    name: "LinkedIn",
    subtitle: "Connect professionally",
    href: "https://za.linkedin.com/in/daniel-olafisoye",
    icon: <Linkedin size={19} />,
  },
  {
    name: "Email",
    subtitle: "Business & collaborations",
    href: `mailto:${SITE_CONFIG.email}`,
    icon: <Mail size={19} />,
  },
];

export default function LinksPage() {
  const [showGiveaway, setShowGiveaway] = useState(false);
  const photoDialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadGiveawayStatus() {
      try {
        const response = await fetch(GIVEAWAY_API_URL, {
          cache: "no-store",
          headers: { Accept: "application/json" },
          signal: controller.signal,
        });

        if (!response.ok) return;

        const giveaway = await response.json();
        setShowGiveaway(giveaway?.status === "open");
      } catch {
        // Keep the card hidden when the giveaway status is unavailable.
      }
    }

    void loadGiveawayStatus();
    return () => controller.abort();
  }, []);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#f5f4f1] text-[#171717]">
      {/* Soft background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[-240px] h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-violet-300/30 blur-[150px]" />

        <div className="absolute bottom-[-250px] right-[-200px] h-[500px] w-[500px] rounded-full bg-blue-200/30 blur-[150px]" />
      </div>

      <section className="relative z-10 mx-auto flex min-h-screen w-full max-w-xl flex-col items-center px-5 pb-16 pt-16 sm:px-6 sm:pt-20">
        {/* Profile */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex w-full flex-col items-center text-center"
        >
          <button
            type="button"
            onClick={() => photoDialog.current?.showModal()}
            aria-label="View full profile photo"
            aria-haspopup="dialog"
            className="relative mb-5 h-28 w-28 rounded-full bg-white p-[4px] shadow-[0_10px_40px_rgba(0,0,0,0.08)] transition-shadow hover:ring-2 hover:ring-violet-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-600"
          >
            <div className="relative h-full w-full overflow-hidden rounded-full">
              <Image
                src={profilePhoto}
                alt="Daniel Olafisoye"
                fill
                priority
                className="origin-[center_28%] scale-[1.6] object-cover object-top"
              />
            </div>
          </button>

          <h1 className="text-[29px] font-bold tracking-[-0.03em] text-[#151515] sm:text-[32px]">
            Daniel Olafisoye
          </h1>

          <p className="mt-1 text-sm font-medium text-black/40">
            @dannysoftdev
          </p>

          <div className="mt-4 flex items-center gap-1.5 text-[13px] text-black/50">
            <MapPin size={14} />
            Johannesburg, South Africa
          </div>

          <p className="mt-4 max-w-md text-[14px] font-medium leading-6 text-black/65 sm:text-[15px]">
            Software Engineer
            <span className="mx-2 text-black/20">•</span>
            <span className="whitespace-nowrap">Founder &amp; CEO</span>
            <span className="mx-2 text-black/20">•</span>
            Tech Content Creator
          </p>
        </motion.div>

        <dialog
          ref={photoDialog}
          aria-label="Full profile photo"
          onClick={(event) => {
            if (event.target === event.currentTarget) event.currentTarget.close();
          }}
          className="m-auto max-h-[calc(100dvh-2rem)] max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl bg-[#171717] p-0 shadow-2xl backdrop:bg-black/75"
        >
          <button
            type="button"
            onClick={() => photoDialog.current?.close()}
            aria-label="Close profile photo"
            className="absolute right-3 top-3 z-10 grid size-11 place-items-center rounded-full bg-black/70 text-white hover:bg-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <X aria-hidden="true" size={22} />
          </button>
          <Image
            src={profilePhoto}
            alt="Full portrait of Daniel Olafisoye"
            width={640}
            height={960}
            className="h-auto max-h-[calc(100dvh-2rem)] w-auto max-w-full object-contain"
          />
        </dialog>

        <motion.a
          href="https://dailycommit.co.za/#waitlist"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
          whileHover={{ y: -4 }}
          whileTap={{ scale: 0.985 }}
          className="group relative mt-9 block w-full overflow-hidden rounded-[26px] bg-[#211936] px-5 py-6 text-white shadow-[0_18px_45px_rgba(51,35,89,0.25)] transition-shadow hover:shadow-[0_22px_52px_rgba(51,35,89,0.35)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-600 sm:px-7"
        >
          <span aria-hidden="true" className="pointer-events-none absolute -right-12 -top-24 h-52 w-52 rounded-full bg-violet-400/30 blur-[65px]" />
          <span className="relative block">
            <span className="block text-sm font-semibold text-violet-200">DailyCommit</span>
            <span className="mt-2 block text-[25px] font-bold leading-tight tracking-tight sm:text-[29px]">Find your path into tech</span>
            <span className="mt-2 block max-w-[43ch] text-sm leading-5 text-violet-100/85">
              Follow a career roadmap, learn in focused lessons, and build projects as you go.
            </span>
            <span className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-violet-200 px-5 text-sm font-bold text-[#211936] transition-colors group-hover:bg-white">
              Join the waitlist <ArrowUpRight aria-hidden="true" size={17} />
            </span>
            <span className="mt-2.5 block text-xs text-violet-100/75">Get an email when we launch.</span>
          </span>
        </motion.a>

        {showGiveaway && (
          <motion.a
            href={sitePath("/giveaway/")}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 }}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.985 }}
            className="group relative mt-4 w-full overflow-hidden rounded-[24px] bg-[#171717] px-5 py-5 text-white shadow-[0_18px_55px_rgba(0,0,0,0.16)] transition-shadow duration-300 hover:shadow-[0_24px_70px_rgba(0,0,0,0.23)]"
          >
            {/* Glow */}
            <div className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full bg-[#dfff43]/25 blur-[55px] transition-all duration-500 group-hover:bg-[#dfff43]/35" />

            <div className="relative z-10 flex items-center justify-between gap-5">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[15px] bg-[#dfff43] text-[#111]">
                  <Gift size={21} />
                </div>

                <div>
                  <div className="mb-1.5 flex items-center gap-2">
                    <span className="rounded-full bg-[#dfff43] px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-[#111]">
                      Giveaway
                    </span>

                    <span className="text-[9px] font-semibold uppercase tracking-[0.12em] text-white/35">
                      DannySoftDev
                    </span>
                  </div>

                  <p className="text-[16px] font-semibold tracking-[-0.02em] text-white">
                    Enter the Tech Giveaway
                  </p>

                  <p className="mt-1 text-[11px] leading-5 text-white/45">
                    Enter for a chance to win some tech.
                  </p>
                </div>
              </div>

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] transition-all duration-300 group-hover:rotate-6 group-hover:bg-[#dfff43] group-hover:text-black">
                <ArrowUpRight size={17} />
              </div>
            </div>
          </motion.a>
        )}

        {/* Social stats */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-5 grid w-full grid-cols-3 gap-3"
        >
          {socials.map((social, i) => (
            <motion.a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 + i * 0.07 }}
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.97 }}
              className={
                social.featured
                  ? "group relative overflow-hidden rounded-[22px] border border-red-500/10 bg-red-50/90 px-2 py-5 text-center shadow-[0_8px_30px_rgba(220,38,38,0.06)] backdrop-blur-xl transition-all duration-300 hover:border-red-500/20 hover:bg-red-50 hover:shadow-[0_15px_40px_rgba(220,38,38,0.12)]"
                  : "group rounded-[22px] border border-black/[0.05] bg-white/80 px-2 py-5 text-center shadow-[0_8px_30px_rgba(0,0,0,0.04)] backdrop-blur-xl transition-all duration-300 hover:shadow-[0_15px_40px_rgba(0,0,0,0.08)]"
              }
            >
              {/* YouTube badge */}
              {social.featured && (
                <span className="absolute right-2.5 top-2.5 rounded-full bg-red-500 px-2 py-0.5 text-[7px] font-bold uppercase tracking-[0.12em] text-white">
                  Watch
                </span>
              )}

              <div
                className={
                  social.featured
                    ? "mx-auto mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-red-500 text-white shadow-[0_5px_18px_rgba(239,68,68,0.2)] transition-transform duration-300 group-hover:scale-110"
                    : "mx-auto mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-[#f1f0ed] text-black/65 transition-transform duration-300 group-hover:scale-105"
                }
              >
                {social.icon}
              </div>

              <p
                className={
                  social.featured
                    ? "text-[11px] font-semibold text-red-500"
                    : "text-[11px] font-medium text-black/40"
                }
              >
                {social.name}
              </p>

              <p className="mt-1 text-[23px] font-bold tracking-tight text-[#171717]">
                {social.count}
              </p>

              <p className="mt-0.5 text-[9px] font-medium uppercase tracking-[0.12em] text-black/30">
                {social.label}
              </p>
            </motion.a>
          ))}
        </motion.div>

        {/* Section label */}
        <div className="mb-4 mt-10 flex w-full items-center justify-between">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-black/35">
            Connect
          </p>
        </div>

        {/* Secondary links */}
        <div className="flex w-full flex-col gap-3">
          {links.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              target={link.name === "Email" ? undefined : "_blank"}
              rel={
                link.name === "Email"
                  ? undefined
                  : "noopener noreferrer"
              }
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.06 }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.99 }}
              className="group flex w-full items-center justify-between rounded-[20px] border border-black/[0.05] bg-white/75 px-4 py-4 shadow-[0_6px_25px_rgba(0,0,0,0.035)] backdrop-blur-xl transition-all duration-300 hover:bg-white hover:shadow-[0_12px_35px_rgba(0,0,0,0.07)]"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f1f0ed] text-black/55">
                  {link.icon}
                </div>

                <div>
                  <p className="text-sm font-semibold text-black/80">
                    {link.name}
                  </p>

                  <p className="mt-0.5 text-[11px] text-black/35">
                    {link.subtitle}
                  </p>
                </div>
              </div>

              <ArrowUpRight
                size={17}
                className="text-black/25 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-black/60"
              />
            </motion.a>
          ))}
        </div>

        <p className="mt-12 text-[11px] text-black/25">
          @dannysoftdev
        </p>
      </section>
    </main>
  );
}
