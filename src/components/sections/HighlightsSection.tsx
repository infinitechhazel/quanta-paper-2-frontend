import React from 'react';
import SectionWrapper from '@/components/common/SectionWrapper';
import RevealOnScroll from '@/components/common/RevealOnScroll';
import { Award, Leaf, ShieldCheck, Factory, Globe } from 'lucide-react';

const highlights = [
  { icon: ShieldCheck, title: 'ISO 9001:2015', desc: 'Certified quality management system ensuring consistent product excellence.' },
  { icon: Leaf, title: 'Green Choice', desc: 'Recognized for clean manufacturing and eco-friendly production practices.' },
  { icon: Award, title: 'Halal Certified', desc: 'Products meeting the highest standards of Islamic law compliance.' },
  { icon: Factory, title: 'Sustainable Mfg.', desc: 'State-of-the-art facilities designed for minimal environmental impact.' },
  { icon: Globe, title: 'Trusted Nationwide', desc: 'Serving thousands of retail partners across the Philippine archipelago.' },
];

export default function HighlightsSection() {
  return (
    <SectionWrapper theme="paper" className="py-24 lg:py-32">
      <div className="max-w-[90rem] mx-auto px-6 lg:px-10">
        <RevealOnScroll>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-chlorophyll text-xs font-body font-semibold uppercase tracking-[0.2em]">
              Company Highlights
            </span>
            <h2 className="font-heading font-bold text-3xl md:text-4xl mt-4 text-[#1A1A1A]">
              Built on a Foundation of Trust
            </h2>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {highlights.map((item, i) => (
            <RevealOnScroll key={item.title} delay={i * 100}>
              <div className="group bg-white border border-[#062C22]/5 rounded p-6 hover:shadow-xl hover:shadow-[#16A34A]/5 hover:-translate-y-1 transition-all duration-500">
                <div className="w-12 h-12 rounded bg-[#DFF5E1] flex items-center justify-center mb-5 group-hover:bg-[#16A34A] transition-colors duration-300">
                  <item.icon className="w-5 h-5 text-[#062C22] group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-heading font-semibold text-base text-[#1A1A1A] mb-2">{item.title}</h3>
                <p className="text-sm text-[#1A1A1A]/60 font-body leading-relaxed">{item.desc}</p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}