'use client'
import React from 'react';
import PageHero from '@/components/common/PageHero';
import SectionWrapper from '@/components/common/SectionWrapper';
import RevealOnScroll from '@/components/common/RevealOnScroll';
import { Building2, Factory, Truck, Boxes, Users } from 'lucide-react';

const companies = [
  {
    category: 'Parent Company',
    items: [
      { name: 'Quanta Holdings Corp.', role: 'Strategic investment and corporate governance overseeing all divisions.', icon: Building2 },
    ],
  },
  {
    category: 'Manufacturing Division',
    items: [
      { name: 'Quanta Paper Manufacturing Co.', role: 'Core tissue and paper product manufacturing operations.', icon: Factory },
      { name: 'Quanta Converting Inc.', role: 'Paper converting and custom product finishing.', icon: Boxes },
    ],
  },
  {
    category: 'Distribution Division',
    items: [
      { name: 'Quanta Distribution Corp.', role: 'Nationwide logistics and retail distribution network.', icon: Truck },
    ],
  },
  {
    category: 'Affiliates',
    items: [
      { name: 'GreenFiber Materials Inc.', role: 'Sustainable raw material sourcing and recycled fiber processing.', icon: Users },
      { name: 'PacificPulp Trading Co.', role: 'International pulp trading and import operations.', icon: Building2 },
    ],
  },
];

export default function Group() {
  return (
    <>
      <PageHero
        eyebrow="Our Group"
        title="Group of Companies"
        subtitle="A vertically integrated ecosystem spanning manufacturing, distribution, and sustainable materials — powering the Philippine paper industry."
      />

      <SectionWrapper theme="forest" className="py-24 lg:py-32">
        <div className="max-w-[90rem] mx-auto px-6 lg:px-10">
          {/* Org chart header */}
          <RevealOnScroll>
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-3 bg-[#16A34A]/10 rounded px-6 py-3">
                <Building2 className="w-5 h-5 text-[#16A34A]" />
                <span className="text-[#DFF5E1] font-heading font-bold text-lg">Quanta Holdings Corp.</span>
              </div>
              <div className="w-px h-12 bg-[#16A34A]/30 mx-auto mt-2" />
            </div>
          </RevealOnScroll>

          <div className="space-y-16">
            {companies.slice(1).map((group, gi) => (
              <div key={group.category}>
                <RevealOnScroll>
                  <h3 className="text-[#16A34A] text-xs font-body font-semibold uppercase tracking-[0.2em] mb-6">
                    {group.category}
                  </h3>
                </RevealOnScroll>
                <div className="grid md:grid-cols-2 gap-6">
                  {group.items.map((company, ci) => (
                    <RevealOnScroll key={company.name} delay={ci * 100}>
                      <div className="glassmorphic rounded p-8 group hover:border-[#16A34A]/30 transition-all duration-500">
                        <div className="flex items-start gap-5">
                          <div className="w-14 h-14 rounded bg-[#16A34A]/10 flex items-center justify-center shrink-0 group-hover:bg-[#16A34A]/20 transition-colors">
                            <company.icon className="w-6 h-6 text-[#16A34A]" />
                          </div>
                          <div>
                            <h4 className="font-heading font-bold text-[#DFF5E1] text-lg">{company.name}</h4>
                            <p className="text-[#DFF5E1]/50 font-body text-sm mt-2 leading-relaxed">{company.role}</p>
                          </div>
                        </div>
                      </div>
                    </RevealOnScroll>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}