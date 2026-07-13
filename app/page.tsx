"use client";

import { useState, useEffect, useRef } from "react";

const navLinks = [
  "EARRINGS",
  "NECKLACES",
  "RINGS",
  "BRACELETS",
  "WEDDING BANDS",
  "ENGAGEMENT RINGS",
  "ANKLETS",
];

const carouselSlides = [
  {
    image:
      "https://images.unsplash.com/photo-1598560917505-59a3ad559071?w=1200",
    caption: "Solitaire Pendant",
  },
  {
    image:
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=1200",
    caption: "Layered in Light",
  },
  {
    image:
      "https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=1200",
    caption: "Stacked & Styled",
  },
  {
    image:
      "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=1200",
    caption: "The Chain Edit",
  },
  {
    image:
      "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=1200",
    caption: "Gold Hoops",
  },
];

export default function Home() {
  const [showBanner, setShowBanner] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [carouselIndex, setCarouselIndex] = useState(
    Math.floor(carouselSlides.length / 2)
  );
  const bannerRef = useRef<HTMLDivElement>(null);
  const [bannerHeight, setBannerHeight] = useState(0);

  useEffect(() => {
    if (showBanner && bannerRef.current) {
      setBannerHeight(bannerRef.current.getBoundingClientRect().height);
    } else {
      setBannerHeight(0);
    }
  }, [showBanner]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > window.innerHeight * 0.5);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Announcement Bar */}
      {showBanner && (
        <div
          ref={bannerRef}
          className="fixed top-0 left-0 right-0 z-[60] py-3 px-4 text-center text-sm tracking-wide text-white"
          style={{ backgroundColor: "#0a3d35" }}
        >
          <span>
            Enjoy complimentary Shipping &amp; Returns on all orders.{" "}
            <a href="#" className="underline">
              Shop Now
            </a>
          </span>
          <button
            onClick={() => setShowBanner(false)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white text-lg leading-none cursor-pointer"
            aria-label="Close announcement"
          >
            &times;
          </button>
        </div>
      )}

      {/* Header / Navbar */}
      <header
        className={`fixed left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white shadow-sm"
            : "bg-transparent"
        }`}
        style={{ top: `${bannerHeight}px` }}
      >
        <div className="mx-auto max-w-[1400px] px-8 pt-4">
          {/* Top row: icons left, icons right */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-5">
              <button
                aria-label="Search"
                className={`text-lg transition-colors duration-500 ${
                  scrolled ? "text-[#1a1a1a]" : "text-white"
                }`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                </svg>
              </button>
              <button
                aria-label="Location"
                className={`text-lg transition-colors duration-500 ${
                  scrolled ? "text-[#1a1a1a]" : "text-white"
                }`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                </svg>
              </button>
            </div>

            <div className="flex items-center gap-5">
              <button
                aria-label="Gifts"
                className={`transition-colors duration-500 ${
                  scrolled ? "text-[#1a1a1a]" : "text-white"
                }`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 11.25v8.25a1.5 1.5 0 0 1-1.5 1.5H4.5a1.5 1.5 0 0 1-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 1 0 9.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.625 0 1 1 14.625 7.5H12m0 0V21m-8.625-9.75h18c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125h-18c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125Z" />
                </svg>
              </button>
              <button
                aria-label="Account"
                className={`transition-colors duration-500 ${
                  scrolled ? "text-[#1a1a1a]" : "text-white"
                }`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                </svg>
              </button>
              <button
                aria-label="Shopping bag"
                className={`transition-colors duration-500 ${
                  scrolled ? "text-[#1a1a1a]" : "text-white"
                }`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                </svg>
              </button>
            </div>
          </div>

          {/* Center: Logo + Nav */}
          <div className="flex flex-col items-center pb-3">
            <a
              href="#"
              className={`font-serif font-semibold tracking-[0.15em] transition-colors duration-500 ${
                scrolled ? "text-[#1a1a1a]" : "text-white"
              }`}
              style={{ fontSize: "60px", lineHeight: "1" }}
            >
              QORI
            </a>
            <nav className="mt-2 flex items-center gap-6">
              {navLinks.map((link) => (
                <a
                  key={link}
                  href="#"
                  className={`text-[11px] uppercase tracking-[0.12em] transition-colors duration-500 whitespace-nowrap hover:opacity-70 ${
                    scrolled ? "text-[#1a1a1a]" : "text-white"
                  }`}
                >
                  {link}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-screen w-full">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1600')",
          }}
        />
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-black/30" />

        {/* Hero content */}
        <div className="relative z-10 flex h-full flex-col items-center justify-end pb-32">
          <h1
            className="font-serif italic text-white text-5xl md:text-7xl font-light tracking-wide mb-8"
          >
            The Qori Collection
          </h1>
          <a
            href="#"
            className="border border-white px-12 py-4 text-white text-xs uppercase tracking-[0.3em] hover:bg-white hover:text-[#1a1a1a] transition-colors duration-300"
          >
            Shop Now
          </a>
        </div>
      </section>

      {/* Spacer content to enable scrolling */}
      <section className="h-screen bg-white" />
    </div>
  );
}
