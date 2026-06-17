"use client"

import { useState } from "react"
import Link from "next/link"
import { Mail, Phone, MapPin, ArrowRight, Leaf } from "lucide-react"
import Image from "next/image"

const quickLinks = [
  { label: "About Us", path: "/about" },
  { label: "Brands", path: "/brands" },
  { label: "Certifications", path: "/certifications" },
  { label: "Sustainability", path: "/sustainability" },
  { label: "Contact", path: "/contact" },
]

const companyLinks = [
  { label: "Our Group", path: "/group" },
  { label: "Work With Us", path: "/careers" },
  { label: "News & Updates", path: "/news" },
  { label: "FAQ", path: "/faq" },
]

const legalLinks = [
  { label: "Privacy Policy", path: "/privacy" },
  { label: "Terms & Conditions", path: "/terms" },
]

export default function Footer() {
  const [email, setEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setEmail("")
    }
  }

  return (
    <footer className="section-obsidian" role="contentinfo">
      {" "}
      <div className="perforation-divider" />
      <div className="max-w-[90rem] mx-auto px-6 lg:px-10 pt-20 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-10 mb-16">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded bg-chlorophyll flex items-center justify-center">
                <Image
                  src="/logo.png"
                  alt="Quanta Paper Logo"
                  width={28}
                  height={28}
                  priority
                />
              </div>

              <div>
                <div className="text-white font-heading font-bold text-lg">
                  Quanta Paper
                </div>
                <div className="text-[#16A34A] text-[0.6rem] font-medium tracking-widest uppercase">
                  Corporation
                </div>
              </div>
            </div>

            <p className="text-white/50 text-sm font-body leading-relaxed mb-6">
              Leading the Philippine tissue and paper manufacturing industry
              with quality, sustainability, and innovation.
            </p>

            <div className="flex gap-3">
              {["facebook", "linkedin", "twitter"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-9 h-9 rounded border border-white/10 flex items-center justify-center text-white/40 hover:text-[#16A34A] hover:border-[#16A34A]/30 transition-all"
                >
                  <span className="text-xs font-bold uppercase">
                    {social[0]}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-heading font-semibold text-sm uppercase tracking-wider mb-6">
              Quick Links
            </h4>

            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    href={link.path}
                    className="text-white/50 text-sm hover:text-[#16A34A] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-heading font-semibold text-sm uppercase tracking-wider mb-6">
              Company
            </h4>

            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    href={link.path}
                    className="text-white/50 text-sm hover:text-[#16A34A] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-8 space-y-3 text-white/40 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5" />
                <span>123 Industrial Blvd, Quezon City, Philippines</span>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4" />
                <span>+63 (2) 8123 4567</span>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4" />
                <span>info@quantapaper.com</span>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-heading font-semibold text-sm uppercase tracking-wider mb-6">
              Stay Updated
            </h4>

            <p className="text-white/50 text-sm mb-4">
              Subscribe to our newsletter for updates.
            </p>

            {subscribed ? (
              <div className="flex items-center gap-2 text-[#16A34A] text-sm">
                <Leaf className="w-4 h-4" />
                Thank you for subscribing!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  className="flex-1 bg-white/5 border border-white/10 rounded px-4 py-2 text-sm text-white placeholder:text-white/30 focus:border-[#16A34A]/50 outline-none"
                  required
                />

                <button
                  type="submit"
                  className="bg-chlorophyll hover:bg-[#15803D] text-white p-2 rounded"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/30 text-xs">
            © {new Date().getFullYear()} Quanta Paper Manufacturing Co.
          </p>

          <div className="flex gap-6">
            {legalLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className="text-white/30 text-xs hover:text-white/60 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
