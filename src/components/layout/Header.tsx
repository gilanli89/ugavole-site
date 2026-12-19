"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef } from "react";
import { Menu, X, Search, PenLine, ChevronDown } from "lucide-react";
import Logo from "@/components/ui/Logo";
import ThemeToggle from "@/components/ThemeToggle";

const NAV_LINKS = [
  { label: "Haberler", href: "/haberler" },
  { label: "Magazin",  href: "/kategori/magazin" },
  { label: "Spor",     href: "/spor" },
  { label: "Kültür",   href: "/kategori/kultur" },
  { label: "Etkinlikler", href: "/etkinlikler" },
  { label: "Videolar", href: "/videolar" },
  { label: "Oyunlar",  href: "/oyunlar" },
  { label: "Quiz",     href: "/quiz" },
];

const KESFET_ITEMS = [
  { emoji: "🗺️", label: "Harita",     href: "/harita" },
  { emoji: "🌅", label: "Gün Batımı", href: "/gun-batimi" },
  { emoji: "🗣️", label: "Sözlük",     href: "/sozluk" },
  { emoji: "🌤️", label: "Hava Durumu", href: "/guncel/hava-durumu" },
  { emoji: "💊", label: "Nöbetçi Eczaneler", href: "/guncel/eczaneler" },
  { emoji: "💱", label: "Döviz Kurları", href: "/guncel/doviz" },
  { emoji: "✨", label: "Günlük Burç Yorumları", href: "/guncel/burclar" },
];

export default function Header() {
  const [menuOpen, setMenuOpen]       = useState(false);
  const [searchOpen, setSearchOpen]   = useState(false);
  const [kesfetOpen, setKesfetOpen]   = useState(false); // mobile accordion
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [query, setQuery]             = useState("");
  const pathname                      = usePathname();
  const desktopExploreButton = useRef<HTMLButtonElement>(null);
  const mobileExploreButton = useRef<HTMLButtonElement>(null);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const isKesfetActive = KESFET_ITEMS.some((i) => pathname.startsWith(i.href));

  const closeMobileMenu = () => {
    setMenuOpen(false);
    setKesfetOpen(false);
  };

  const linkCls = (active: boolean) =>
    `relative px-2 py-2 text-[11px] font-extrabold uppercase tracking-[0.08em] rounded-lg transition-colors whitespace-nowrap xl:px-3 ${
      active
        ? "text-ugavole-yellow-dark dark:text-ugavole-yellow"
        : "text-ugavole-muted hover:text-ugavole-text hover:bg-ugavole-surface-2"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-t-[3px] border-b-ugavole-border border-t-ugavole-yellow bg-ugavole-surface/95 shadow-[0_5px_24px_rgba(32,29,21,0.04)] backdrop-blur-xl">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between gap-4">
          <Logo size="md" animateEars />

          {/* Desktop Nav */}
          <nav aria-label="Ana menü" className="hidden min-[1100px]:flex items-center gap-0.5 flex-1 justify-center">
            {NAV_LINKS.map((item) => (
              <Link key={item.href} href={item.href} className={linkCls(isActive(item.href))}>
                {item.label}
                {isActive(item.href) && (
                  <span className="absolute bottom-0 left-2 right-2 h-0.5 rounded-full bg-[#F5C518] xl:left-3 xl:right-3" />
                )}
              </Link>
            ))}

            {/* Keşfet dropdown */}
            <div
              className="relative"
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setDropdownOpen(false);
              }}
              onKeyDown={(event) => {
                if (event.key === "Escape" && dropdownOpen) {
                  event.preventDefault();
                  setDropdownOpen(false);
                  desktopExploreButton.current?.focus();
                }
              }}
            >
              <button
                ref={desktopExploreButton}
                type="button"
                aria-expanded={dropdownOpen}
                aria-controls="masaustu-kesfet"
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className={`flex items-center gap-1 px-2 py-2 text-sm font-semibold rounded-lg transition-colors xl:px-3 ${
                  isKesfetActive
                    ? "text-[#F5C518]"
                    : "text-ugavole-muted hover:bg-ugavole-surface-2 hover:text-ugavole-text"
                }`}
              >
                Keşfet
                <ChevronDown aria-hidden="true" className={`w-4 h-4 transition-transform ${dropdownOpen ? "rotate-180" : ""}`} />
                {isKesfetActive && (
                  <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#F5C518] rounded-full" />
                )}
              </button>

              <div
                id="masaustu-kesfet"
                hidden={!dropdownOpen}
                className="absolute left-1/2 top-full z-50 mt-1.5 w-60 -translate-x-1/2 rounded-2xl border border-ugavole-border bg-ugavole-surface py-1.5 shadow-2xl"
              >
                {KESFET_ITEMS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setDropdownOpen(false)}
                    className={`flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                      isActive(item.href)
                        ? "text-[#F5C518] font-semibold bg-[#F5C518]/5"
                        : "text-ugavole-muted hover:bg-ugavole-surface-2 hover:text-ugavole-text"
                    }`}
                  >
                    <span aria-hidden="true" className="text-base leading-none">{item.emoji}</span>
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </nav>

          {/* Sağ */}
          <div className="flex items-center gap-1.5 flex-shrink-0">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="rounded-xl p-2 text-ugavole-muted transition-colors hover:bg-ugavole-surface-2 hover:text-ugavole-text"
              aria-label="Aramayı aç"
            >
              <Search className="w-5 h-5" />
            </button>
            <ThemeToggle />
            <Link
              href="/haber-yukle"
              className="hidden items-center gap-1.5 rounded-xl bg-ugavole-yellow px-4 py-2.5 text-xs font-extrabold text-black transition-all hover:-translate-y-0.5 hover:bg-[#DCAE12] sm:flex"
            >
              <PenLine className="w-3.5 h-3.5" />
              Yazını gönder
            </Link>
            <button
              className="rounded-xl p-2 text-ugavole-muted transition-colors hover:bg-ugavole-surface-2 min-[1100px]:hidden"
              aria-label={menuOpen ? "Menüyü kapat" : "Menüyü aç"}
              aria-expanded={menuOpen}
              aria-controls="mobil-ana-menu"
              onClick={() => menuOpen ? closeMobileMenu() : setMenuOpen(true)}
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Arama */}
        {searchOpen && (
          <div className="pb-3">
            <form role="search" action="/haberler" className="relative flex gap-2">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ugavole-muted" />
              <input
                name="q" type="search" maxLength={100} aria-label="Ugavole arşivinde ara"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Haber, şehir veya konu ara"
                autoFocus
                className="min-w-0 flex-1 rounded-xl border border-ugavole-border bg-ugavole-surface-2 py-2.5 pl-10 pr-4 text-sm text-ugavole-text outline-none transition-colors focus:border-ugavole-yellow"
              />
              <button type="submit" className="rounded-xl bg-ugavole-yellow px-5 font-bold text-black">Ara</button>
            </form>
          </div>
        )}

        {/* Mobil menü */}
        <nav
          id="mobil-ana-menu"
          aria-label="Mobil ana menü"
          hidden={!menuOpen}
          className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain border-t border-ugavole-border pb-4 pt-2 min-[1100px]:hidden"
        >
          <div className="space-y-0.5 mb-3">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMobileMenu}
                className={`flex items-center px-3 py-2.5 text-sm font-semibold rounded-xl transition-colors ${
                  isActive(item.href)
                    ? "bg-[#F5C518]/10 text-[#F5C518]"
                    : "text-ugavole-muted hover:bg-ugavole-surface-2 hover:text-ugavole-text"
                }`}
              >
                {item.label}
              </Link>
            ))}

            {/* Keşfet accordion */}
            <div
              onKeyDown={(event) => {
                if (event.key === "Escape" && kesfetOpen) {
                  event.preventDefault();
                  setKesfetOpen(false);
                  mobileExploreButton.current?.focus();
                }
              }}
            >
              <button
                ref={mobileExploreButton}
                type="button"
                aria-expanded={kesfetOpen}
                aria-controls="mobil-kesfet"
                onClick={() => setKesfetOpen(!kesfetOpen)}
                className={`w-full flex items-center justify-between px-3 py-2.5 text-sm font-semibold rounded-xl transition-colors ${
                  isKesfetActive
                    ? "bg-[#F5C518]/10 text-[#F5C518]"
                    : "text-ugavole-muted hover:bg-ugavole-surface-2 hover:text-ugavole-text"
                }`}
              >
                Keşfet
                <ChevronDown aria-hidden="true" className={`w-4 h-4 transition-transform ${kesfetOpen ? "rotate-180" : ""}`} />
              </button>
              <div id="mobil-kesfet" hidden={!kesfetOpen} className="ml-3 mt-0.5 space-y-0.5 border-l-2 border-ugavole-border pl-3">
                {KESFET_ITEMS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeMobileMenu}
                    className={`flex items-center gap-3 px-3 py-2 text-sm rounded-xl transition-colors ${
                      isActive(item.href)
                        ? "text-[#F5C518] font-semibold"
                        : "text-ugavole-muted hover:bg-ugavole-surface-2 hover:text-ugavole-text"
                    }`}
                  >
                    <span aria-hidden="true">{item.emoji}</span>
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-ugavole-border pt-3">
            <Link
              href="/haber-yukle"
              onClick={closeMobileMenu}
              className="flex items-center gap-2 rounded-xl bg-ugavole-yellow px-5 py-2.5 text-sm font-extrabold text-black transition-colors hover:bg-[#DCAE12]"
            >
              <PenLine className="w-4 h-4" />
              Haber Paylaş
            </Link>
            <ThemeToggle />
          </div>
        </nav>
      </div>
    </header>
  );
}
