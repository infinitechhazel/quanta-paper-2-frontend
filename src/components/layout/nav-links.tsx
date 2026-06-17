
"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

const NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/manufacturing", label: "Manufacturing" },
  { href: "/sustainability", label: "Sustainability" },
  { href: "/certifications", label: "Certifications" },
  { href: "/news", label: "News" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
] as const

export function NavLinks({ mobile = false }: { mobile?: boolean }) {
  const pathname = usePathname()

  if (mobile) {
    return (
      <>
        {NAV_LINKS.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className={`whitespace-nowrap px-3 hover:text-primary transition-colors ${
              pathname === l.href
                ? "text-primary"
                : "text-foreground/75"
            }`}
          >
            {l.label}
          </Link>
        ))}
      </>
    )
  }

  return (
    <nav className="hidden items-center gap-6 text-sm font-medium xl:flex">
      {NAV_LINKS.map((l) => (
        <Link
          key={l.href}
          href={l.href}
          className={`transition-colors hover:text-primary ${
            pathname === l.href
              ? "text-primary"
              : "text-foreground/80"
          }`}
        >
          {l.label}
        </Link>
      ))}
    </nav>
  )
}