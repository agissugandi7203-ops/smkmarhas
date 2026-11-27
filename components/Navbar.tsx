"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

const NAV_LINKS: NavItem[] = [
  { label: "Profil", href: "/" },
  {
    label: "Jurusan",
    href: "/jurusan/pplg",
    children: [
      {
        label: "Pengembangan Perangkat Lunak dan Gim",
        href: "/jurusan/pplg",
      },
      {
        label: "Teknik Mesin Plus Otomotif",
        href: "/jurusan/teknik-mesin",
      },
    ],
  },
  {
    label: "Tentang Kami",
    href: "/fasilitas",
    children: [
      { label: "Guru dan Staff", href: "/guru-staf" },
      { label: "Fasilitas", href: "/fasilitas" },
      { label: "Ekstrakurikuler", href: "/ekstrakurikuler" },
      { label: "Galeri", href: "/galeri" },
    ],
  },
  { label: "Berita", href: "/berita" },
  { label: "Bursa Kerja", href: "/bursa-kerja" },
  { label: "Kontak", href: "/kontak" },
];

export function ArrowUpRightIcon({
  className = "h-4 w-4",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.85}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M7 17L17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

function MarhasMark() {
  return (
    <img
      src="/images/logo-marhas.webp"
      alt="Logo SMK Marhas Margahayu"
      width={44}
      height={44}
      decoding="async"
      className="h-10 w-10 object-contain sm:h-11 sm:w-11"
    />
  );
}

export default function Navbar({
  variant = "hero",
}: {
  variant?: "hero" | "light";
}) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openMobileSub, setOpenMobileSub] = useState<string | null>(null);
  const [openDesktopSub, setOpenDesktopSub] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [overFooter, setOverFooter] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);
  const hoverOpenedAtRef = useRef<Record<string, number>>({});

  useEffect(() => {
    const handleOutside = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDesktopSub(null);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDesktopSub(null);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener("pointerdown", handleOutside);
    window.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("pointerdown", handleOutside);
      window.removeEventListener("keydown", handleEsc);
    };
  }, []);

  useEffect(() => {
    const footer = document.querySelector("footer");
    const heroSection = document.querySelector("section");
    const isFullScreenHero =
      heroSection?.classList.contains("h-screen") ?? false;

    let rafId = 0;
    let pastHeroY = Math.max(window.innerHeight - 90, 560);
    let overFooterY = Number.POSITIVE_INFINITY;

    const measureOffsets = () => {
      const scrollTop = window.scrollY;
      if (heroSection) {
        const heroBottomDoc =
          heroSection.getBoundingClientRect().bottom + scrollTop;
        pastHeroY = Math.max(
          heroBottomDoc - (isFullScreenHero ? 68 : 165),
          80,
        );
      } else {
        pastHeroY = Math.max(window.innerHeight - 90, 560);
      }

      if (footer) {
        const footerTopDoc = footer.getBoundingClientRect().top + scrollTop;
        overFooterY = footerTopDoc - 72;
      } else {
        overFooterY = Number.POSITIVE_INFINITY;
      }
    };

    const update = () => {
      rafId = 0;
      const y = window.scrollY;
      const nextScrolled = y > 24;
      const nextPastHero = y >= pastHeroY;
      const nextOverFooter = y >= overFooterY;

      setScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));
      setPastHero((prev) => (prev === nextPastHero ? prev : nextPastHero));
      setOverFooter((prev) => (prev === nextOverFooter ? prev : nextOverFooter));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    const onResize = () => {
      measureOffsets();
      onScroll();
    };

    measureOffsets();
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    const observer = new ResizeObserver(measureOffsets);
    observer.observe(document.body);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      observer.disconnect();
    };
  }, [pathname]);

  const handleHomeTopClick = (e: React.MouseEvent, targetHref: string) => {
    setMobileMenuOpen(false);
    setOpenMobileSub(null);
    if (targetHref === "/" && pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const isLightTop = variant === "light";
  const useDarkText = (isLightTop || pastHero) && !overFooter;

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3.5 sm:px-10 sm:pt-5 md:px-14 md:pt-6">
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between gap-2 sm:gap-4">
          {/* Left Standalone Brand Logo */}
          <Link
            href="/"
            onClick={(e) => handleHomeTopClick(e, "/")}
            className={`group flex items-center gap-2.5 transition-colors duration-300 ease-out hover:opacity-90 sm:gap-3 ${
              useDarkText ? "text-[#111827]" : "text-white"
            }`}
          >
            <MarhasMark />
            <div className="flex flex-col leading-none">
              <span className="text-base font-extrabold tracking-[0.08em] uppercase sm:text-lg">
                SMK Marhas
              </span>
              <span
                className={`mt-0.5 text-[11px] font-medium tracking-[0.14em] uppercase transition-colors duration-300 ease-out sm:text-xs ${
                  useDarkText ? "text-neutral-700" : "text-white/90"
                }`}
              >
                Pusat Keunggulan
              </span>
            </div>
          </Link>

          {/* Center Standalone Navbar (supports mouse hover AND iPad/tablet touch tap) */}
          <nav
            ref={navRef}
            aria-label="Navigasi Utama"
            className="relative hidden items-center gap-0.5 rounded-xl px-3 py-2 lg:flex xl:gap-1.5 xl:px-4"
          >
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 rounded-xl bg-white/88 shadow-[0_10px_28px_rgba(11,35,64,0.10)] backdrop-blur-md transition-opacity duration-300 ease-out lg:backdrop-blur-xl ${
                scrolled || isLightTop ? "opacity-100" : "opacity-0"
              }`}
            />
            {NAV_LINKS.map((item) =>
              item.children ? (
                <div
                  key={item.label}
                  onPointerEnter={(e) => {
                    if (e.pointerType === "mouse") {
                      hoverOpenedAtRef.current[item.label] = Date.now();
                      setOpenDesktopSub(item.label);
                    }
                  }}
                  onPointerLeave={(e) => {
                    if (e.pointerType === "mouse") {
                      setOpenDesktopSub((prev) =>
                        prev === item.label ? null : prev,
                      );
                    }
                  }}
                  className="relative z-10"
                >
                  <button
                    type="button"
                    aria-expanded={openDesktopSub === item.label}
                    aria-haspopup="menu"
                    onClick={() => {
                      const openedRecentlyByHover =
                        Date.now() -
                          (hoverOpenedAtRef.current[item.label] ?? 0) <
                        450;
                      setOpenDesktopSub((prev) => {
                        if (prev === item.label && openedRecentlyByHover) {
                          return item.label;
                        }
                        return prev === item.label ? null : item.label;
                      });
                    }}
                    className={`inline-flex cursor-pointer items-center gap-1 rounded-lg px-2.5 py-2 text-[13.5px] font-medium whitespace-nowrap tracking-[0.01em] transition-colors duration-300 ease-out xl:px-3.5 xl:text-[14.5px] ${
                      scrolled || isLightTop
                        ? "text-[#111827]/85 hover:bg-slate-900/5 hover:text-[#111827]"
                        : "text-white/95 hover:bg-white/15 hover:text-white"
                    }`}
                  >
                    <span>{item.label}</span>
                    <svg
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      className={`h-3.5 w-3.5 opacity-75 transition-transform duration-200 ${
                        openDesktopSub === item.label ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.168l3.71-3.938a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06Z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>

                  <div
                    role="menu"
                    className={`absolute top-full left-0 z-50 min-w-[260px] pt-2.5 transition-all duration-200 ${
                      openDesktopSub === item.label
                        ? "pointer-events-auto visible translate-y-0 opacity-100"
                        : "pointer-events-none invisible -translate-y-1 opacity-0"
                    }`}
                  >
                    <div className="rounded-xl bg-white/95 p-2 text-[#111827] shadow-[0_16px_40px_rgba(11,35,64,0.16)] backdrop-blur-xl">
                      {item.children.map((sub) => (
                        <Link
                          key={sub.label}
                          href={sub.href}
                          role="menuitem"
                          onClick={() => setOpenDesktopSub(null)}
                          className="block rounded-lg px-3.5 py-2.5 text-[13px] font-medium text-[#111827]/85 transition-colors hover:bg-slate-900/5 hover:text-[#0b2340]"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleHomeTopClick(e, item.href)}
                  className={`relative z-10 rounded-lg px-2.5 py-2 text-[13.5px] font-medium whitespace-nowrap tracking-[0.01em] transition-colors duration-300 ease-out xl:px-3.5 xl:text-[14.5px] ${
                    scrolled || isLightTop
                      ? "text-[#111827]/85 hover:bg-slate-900/5 hover:text-[#111827]"
                      : "text-white/95 hover:bg-white/15 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>

          {/* Right Standalone CTA + Mobile Toggle */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <a
              href="https://spmb.smkmarhas.sch.id/"
              target="_blank"
              rel="noopener noreferrer"
              className={`group inline-flex cursor-pointer rounded-full p-0.5 backdrop-blur-md transition duration-300 ease-out hover:scale-[1.02] active:scale-[0.99] ${
                useDarkText
                  ? "border border-slate-300/90 bg-white/90 shadow-[0_6px_18px_rgba(15,23,42,0.10)]"
                  : "border border-white/30 bg-white/15 shadow-[0_4px_14px_rgba(0,0,0,0.18)]"
              }`}
            >
              <span
                className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors duration-300 sm:gap-2.5 sm:px-4 sm:py-2 sm:text-[14px] ${
                  useDarkText
                    ? "bg-white text-[#111827] group-hover:bg-[#111827] group-hover:text-white"
                    : "bg-white/15 text-white group-hover:bg-white group-hover:text-[#111827]"
                }`}
              >
                <span>Info SPMB</span>
                <span
                  className={`flex h-5 w-5 items-center justify-center rounded-full transition-transform duration-300 group-hover:rotate-45 sm:h-6 sm:w-6 ${
                    useDarkText
                      ? "bg-[#111827] text-white group-hover:bg-white group-hover:text-[#111827]"
                      : "bg-white text-[#111827]"
                  }`}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2.2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-3 w-3 -rotate-45"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </span>
              </span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Buka menu navigasi"
              className={`ml-1 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full backdrop-blur-md transition-colors duration-300 ease-out lg:hidden ${
                useDarkText
                  ? "bg-black/5 text-[#111827] shadow-[0_4px_14px_rgba(15,23,42,0.08)]"
                  : "bg-white/20 text-white shadow-[0_4px_14px_rgba(0,0,0,0.18)] hover:bg-white/30"
              }`}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                className="h-4 w-4"
              >
                {mobileMenuOpen ? (
                  <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu (clean accordion, never crowded) */}
        {mobileMenuOpen && (
          <div className="relative z-50 mx-auto mt-3 max-w-[1440px] rounded-2xl bg-white/95 p-3 text-[#111827] shadow-[0_18px_40px_rgba(11,35,64,0.22)] backdrop-blur-xl lg:hidden">
            <nav className="flex flex-col divide-y divide-slate-100">
              {NAV_LINKS.map((item) =>
                item.children ? (
                  <div key={item.label} className="py-1">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenMobileSub((prev) =>
                          prev === item.label ? null : item.label,
                        )
                      }
                      aria-expanded={openMobileSub === item.label}
                      className="flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-[#111827] transition hover:bg-slate-900/5"
                    >
                      <span>{item.label}</span>
                      <svg
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${
                          openMobileSub === item.label ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      >
                        <path
                          fillRule="evenodd"
                          d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.168l3.71-3.938a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06Z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </button>

                    {openMobileSub === item.label && (
                      <div className="mt-1 mb-1.5 ml-3 flex flex-col gap-1 border-l border-slate-200 pl-3">
                        {item.children.map((sub) => (
                          <Link
                            key={sub.label}
                            href={sub.href}
                            onClick={() => {
                              setMobileMenuOpen(false);
                              setOpenMobileSub(null);
                            }}
                            className="rounded-lg px-2.5 py-2 text-[13px] font-medium text-slate-600 transition hover:bg-slate-900/5 hover:text-[#0b2340]"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={(e) => handleHomeTopClick(e, item.href)}
                    className="block rounded-xl px-3 py-3 text-sm font-semibold text-[#111827] transition hover:bg-slate-900/5"
                  >
                    {item.label}
                  </Link>
                ),
              )}
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
