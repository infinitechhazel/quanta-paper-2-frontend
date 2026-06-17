import React from 'react';
import SectionWrapper from '@/components/common/SectionWrapper';
import RevealOnScroll from '@/components/common/RevealOnScroll';
import QuantaButton from '@/components/common/QuantaButton';
import { ArrowRight, Users } from 'lucide-react';

export default function CTASection() {
  return (
    <SectionWrapper theme="obsidian" className="py-24 lg:py-32">
      <div className="max-w-[90rem] mx-auto px-6 lg:px-10">
        <RevealOnScroll>
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-[#16A34A] text-xs font-body font-semibold uppercase tracking-[0.2em]">
              Let's Work Together
            </span>
            <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl mt-4 text-white leading-tight">
              Partner with Quanta Paper Today
            </h2>
            <p className="text-white/50 font-body mt-6 leading-relaxed text-lg max-w-xl mx-auto">
              Whether you're looking for retail partnerships, custom manufacturing, or career opportunities, we'd love to hear from you.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mt-10">
              <QuantaButton to="/contact" variant="primary" ariaLabel="Contact Quanta Paper">
                Contact Us
                <ArrowRight className="w-4 h-4" />
              </QuantaButton>
              <QuantaButton to="/careers" variant="secondary" className="text-white border-white/20" ariaLabel="View career opportunities">
                <Users className="w-4 h-4" />
                Work With Us
              </QuantaButton>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </SectionWrapper>
  );
}