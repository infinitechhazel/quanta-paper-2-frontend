'use client'
import React from 'react';
import PageHero from '@/components/common/PageHero';
import SectionWrapper from '@/components/common/SectionWrapper';
import RevealOnScroll from '@/components/common/RevealOnScroll';

const sections = [
  { title: '1. Information We Collect', body: 'We may collect personal information such as your name, email address, phone number, and company details when you contact us through our website forms, subscribe to our newsletter, or submit a job application. We also collect non-personal information such as browser type, IP address, and website usage patterns through cookies and analytics tools.' },
  { title: '2. How We Use Your Information', body: 'We use your personal information to respond to your inquiries, process partnership applications, send newsletters you have subscribed to, improve our website and services, and comply with legal obligations. We do not sell, trade, or rent your personal information to third parties.' },
  { title: '3. Data Security', body: 'We implement appropriate technical and organizational security measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet is 100% secure.' },
  { title: '4. Cookies', body: 'Our website uses cookies to enhance your browsing experience. You can control cookie settings through your browser. Essential cookies are necessary for the website to function properly, while analytics cookies help us understand how visitors interact with our website.' },
  { title: '5. Third-Party Links', body: 'Our website may contain links to third-party websites. We are not responsible for the privacy practices of these external sites and encourage you to review their privacy policies before providing any personal information.' },
  { title: '6. Your Rights', body: 'Under the Philippine Data Privacy Act of 2012 (Republic Act No. 10173), you have the right to access, correct, and delete your personal information. You may also withdraw consent for data processing at any time by contacting us.' },
  { title: '7. Contact Us', body: 'If you have questions or concerns about this Privacy Policy, please contact our Data Protection Officer at privacy@quantapaper.com or call +63 (2) 8123 4567.' },
];

export default function Privacy() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" subtitle="Last updated: January 1, 2025" />
      <SectionWrapper theme="paper" className="py-24 lg:py-32">
        <div className="max-w-3xl mx-auto px-6 lg:px-10">
          <RevealOnScroll>
            <div className="space-y-10">
              {sections.map((section) => (
                <div key={section.title}>
                  <h2 className="font-heading font-bold text-xl text-[#1A1A1A] mb-3">{section.title}</h2>
                  <p className="text-[#1A1A1A]/60 font-body text-base leading-relaxed">{section.body}</p>
                </div>
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </SectionWrapper>
    </>
  );
}