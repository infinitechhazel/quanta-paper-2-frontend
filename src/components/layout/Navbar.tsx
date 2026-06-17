"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X, ChevronDown } from "lucide-react"
import Image from "next/image"

const navLinks = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Brands", path: "/brands" },
  { label: "Our Group", path: "/group" },
  { label: "Certifications", path: "/certifications" },
  { label: "Work With Us", path: "/careers" },
  { label: "Contact", path: "/contact" },
  {
    label: "More",
    children: [
      { label: "Sustainability", path: "/sustainability" },
      { label: "News & Updates", path: "/news" },
      { label: "FAQ", path: "/faq" },
      { label: "Privacy Policy", path: "/privacy" },
      { label: "Terms & Conditions", path: "/terms" },
    ],
  },
]

export default function Navbar() {
  const pathname = usePathname()

  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)

    window.addEventListener("scroll", onScroll)

    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setDropdownOpen(false)
  }, [pathname])

  const isActive = (path: string) => pathname === path

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled 
          ? "bg-[#0A0A0A]/95 backdrop-blur-md shadow-lg shadow-black/10"
          : "bg-transparent"
      }`}
      role="banner"
    >
      <nav
        className="max-w-[90rem] mx-auto px-6 lg:px-10 flex items-center justify-between h-[72px] lg:h-20"
        aria-label="Main navigation"
      >
        {/* Logo */}{" "}
        <Link
          href="/"
          className="flex items-center gap-3 group"
          aria-label="Quanta Paper Home"
        >
          {" "}
          <div className="w-9 h-9 rounded bg-chlorophyll flex items-center justify-center">
            <Image
              src="/logo.png"
              alt="Quanta Paper Logo"
              width={28}
              height={28}
              priority
            />
          </div>
          <div className="flex flex-col">
            <span className="text-white font-heading font-bold text-lg leading-tight tracking-tight">
              Quanta Paper
            </span>

            <span className="text-[#16A34A] text-[0.6rem] font-body font-medium tracking-widest uppercase leading-none">
              Corporation
            </span>
          </div>
        </Link>
        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) =>
            link.children ? (
              <div key={link.label} className="relative">
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-1 px-4 py-2 text-sm font-body font-medium rounded transition-colors duration-200 text-white/70 hover:text-white hover:bg-white/5"
                  aria-expanded={dropdownOpen}
                  aria-haspopup="true"
                >
                  {link.label}

                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform ${
                      dropdownOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {dropdownOpen && (
                  <div className="absolute top-full right-0 mt-2 w-52 bg-[#0A0A0A] border border-white/10 rounded shadow-xl py-2">
                    {link.children.map((child) => (
                      <Link
                        key={child.path}
                        href={child.path}
                        className="block px-4 py-2.5 text-sm font-body text-white/70 hover:text-white hover:bg-white/5 transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={link.path}
                href={link.path}
                className={`px-4 py-2 text-sm font-body font-medium rounded transition-colors duration-200 ${
                  isActive(link.path)
                    ? "text-[#16A34A] bg-white/5"
                    : "text-white/70 hover:text-white hover:bg-white/5"
                }`}
              >
                {link.label}
              </Link>
            ),
          )}
        </div>
        {/* Mobile Toggle */}
        <button
          className="lg:hidden text-white p-2 rounded hover:bg-white/10 transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </nav>
      {/* Mobile Drawer */}
      <div
        className={`lg:hidden fixed inset-0 top-[72px] bg-[#0A0A0A]/98 backdrop-blur-lg transition-all duration-300 ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <nav className="flex flex-col p-6 gap-1" aria-label="Mobile navigation">
          {navLinks.map((link) =>
            link.children ? (
              <div key={link.label} className="flex flex-col">
                <span className="px-4 py-3 text-white/40 text-xs font-body uppercase tracking-widest mt-4">
                  {link.label}
                </span>

                {link.children.map((child) => (
                  <Link
                    key={child.path}
                    href={child.path}
                    className={`px-4 py-3 text-base font-body rounded transition-colors ${
                      isActive(child.path)
                        ? "text-[#16A34A] bg-white/5"
                        : "text-white/80 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {child.label}
                  </Link>
                ))}
              </div>
            ) : (
              <Link
                key={link.path}
                href={link.path}
                className={`px-4 py-3 text-base font-body rounded transition-colors ${
                  isActive(link.path)
                    ? "text-[#16A34A] bg-white/5"
                    : "text-white/80 hover:text-white hover:bg-white/5"
                }`}
              >
                {link.label}
              </Link>
            ),
          )}
        </nav>
      </div>
    </header>
  )
}
