import React from 'react';
import SectionWrapper from '@/components/common/SectionWrapper';
import RevealOnScroll from '@/components/common/RevealOnScroll';
import QuantaButton from '@/components/common/QuantaButton';
import { ShieldCheck, Leaf, Award, ArrowRight } from 'lucide-react';

const certs = [
  {
    icon: ShieldCheck,
    title: 'ISO 9001:2015',
    year: 'Since 2018',
    desc: 'Demonstrating our ability to consistently provide products that meet customer and regulatory requirements.',
  },
  {
    icon: Leaf,
    title: 'Green Choice Philippines',
    year: 'Since 2011',
    desc: 'Recognized for implementing clean manufacturing practices and consuming environmentally preferable products.',
  },
  {
    icon: Award,
    title: 'Halal Certification',
    year: 'Since 2017',
    desc: 'Guaranteeing that our products meet the requirements of Islamic law for the Filipino Muslim community.',
  },
];

export default function CertificationsPreview() {
  return (
    <SectionWrapper theme="forest" className="py-24 lg:py-32">
      <div className="max-w-[90rem] mx-auto px-6 lg:px-10">
        <RevealOnScroll>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[#16A34A] text-xs font-body font-semibold uppercase tracking-[0.2em]">
              Certifications
            </span>
            <h2 className="font-heading font-bold text-3xl md:text-4xl mt-4 text-[#DFF5E1]">
              Pillars of Trust & Quality
            </h2>
          </div>
        </RevealOnScroll>

        <div className="grid md:grid-cols-3 gap-6">
          {certs.map((cert, i) => (
            <RevealOnScroll key={cert.title} delay={i * 120}>
              <div className="glassmorphic rounded p-8 group hover:border-[#16A34A]/30 transition-all duration-500">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded bg-[#16A34A]/10 flex items-center justify-center group-hover:bg-[#16A34A]/20 transition-colors">
                    <cert.icon className="w-6 h-6 text-[#16A34A]" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-[#DFF5E1] text-lg">{cert.title}</h3>
                    <span className="text-[#16A34A] text-xs font-body">{cert.year}</span>
                  </div>
                </div>
                <p className="text-[#DFF5E1]/60 font-body text-sm leading-relaxed">{cert.desc}</p>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        <RevealOnScroll className="mt-12 text-center">
          <QuantaButton to="/certifications" variant="secondary" className="text-[#DFF5E1] border-[#DFF5E1]/20">
            View All Certifications
            <ArrowRight className="w-4 h-4" />
          </QuantaButton>
        </RevealOnScroll>
      </div>
    </SectionWrapper>
  );
}