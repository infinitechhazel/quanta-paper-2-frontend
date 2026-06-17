"use client"
import React from "react"
import PageHero from "@/components/common/PageHero"
import SectionWrapper from "@/components/common/SectionWrapper"
import RevealOnScroll from "@/components/common/RevealOnScroll"

const sections = [
  {
    title: "1. Acceptance of Terms",
    body: "By accessing and using the Quanta Paper Manufacturing Co. website, you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, please do not use our website.",
  },
  {
    title: "2. Use of Website",
    body: "You may use this website for lawful purposes only. You agree not to use the site in any way that could damage, disable, or impair the website or interfere with other users' access. Unauthorized access attempts are strictly prohibited.",
  },
  {
    title: "3. Intellectual Property",
    body: "All content on this website, including text, images, logos, graphics, and design elements, is the property of Quanta Paper Manufacturing Co. and is protected by Philippine and international copyright laws. Reproduction without written consent is prohibited.",
  },
  {
    title: "4. Product Information",
    body: "While we strive to ensure accuracy, product descriptions, specifications, and images on this website are for general informational purposes only. Actual products may vary slightly from images shown. For precise specifications, please contact our sales team directly.",
  },
  {
    title: "5. Limitation of Liability",
    body: 'Quanta Paper Manufacturing Co. shall not be liable for any indirect, incidental, or consequential damages arising from the use of this website. The website is provided "as is" without warranties of any kind, express or implied.',
  },
  {
    title: "6. Third-Party Links",
    body: "This website may contain links to external websites. We have no control over and assume no responsibility for the content, privacy policies, or practices of any third-party sites or services.",
  },
  {
    title: "7. Governing Law",
    body: "These Terms and Conditions are governed by and construed in accordance with the laws of the Republic of the Philippines. Any disputes shall be subject to the exclusive jurisdiction of the courts of Quezon City, Metro Manila.",
  },
  {
    title: "8. Changes to Terms",
    body: "We reserve the right to modify these Terms and Conditions at any time. Changes will be effective immediately upon posting on this page. Your continued use of the website constitutes acceptance of the modified terms.",
  },
  {
    title: "9. Contact",
    body: "For questions about these Terms and Conditions, please contact us at legal@quantapaper.com or call +63 (2) 8123 4567.",
  },
]

export default function Terms() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms & Conditions"
        subtitle="Last updated: January 1, 2025"
      />
      <SectionWrapper theme="paper" className="py-24 lg:py-32">
        <div className="max-w-3xl mx-auto px-6 lg:px-10">
          <RevealOnScroll>
            <div className="space-y-10">
              {sections.map((section) => (
                <div key={section.title}>
                  <h2 className="font-heading font-bold text-xl text-[#1A1A1A] mb-3">
                    {section.title}
                  </h2>
                  <p className="text-[#1A1A1A]/60 font-body text-base leading-relaxed">
                    {section.body}
                  </p>
                </div>
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </SectionWrapper>
    </>
  )
}
