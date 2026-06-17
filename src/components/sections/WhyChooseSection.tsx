import React from 'react';
import SectionWrapper from '@/components/common/SectionWrapper';
import RevealOnScroll from '@/components/common/RevealOnScroll';
import { CheckCircle, Recycle, Truck, ShieldCheck, Cog } from 'lucide-react';

const reasons = [
  { icon: CheckCircle, title: 'Quality Assurance', desc: 'Every product undergoes rigorous quality testing to ensure it meets international standards of excellence.' },
  { icon: Recycle, title: 'Eco-Friendly Production', desc: 'Our manufacturing processes are designed to minimize waste and reduce environmental impact at every stage.' },
  { icon: Truck, title: 'Nationwide Distribution', desc: 'A robust logistics network ensures reliable delivery to retailers across the Philippine archipelago.' },
  { icon: ShieldCheck, title: 'Trusted Manufacturing', desc: 'Over two decades of proven manufacturing expertise delivering consistent, premium paper products.' },
  { icon: Cog, title: 'Modern Facilities', desc: 'State-of-the-art automated production lines with the latest paper manufacturing technology.' },
];

export default function WhyChooseSection() {
  return (
    <SectionWrapper theme="mint" className="py-24 lg:py-32">
      <div className="max-w-[90rem] mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <RevealOnScroll>
            <div className="sticky top-32">
              <span className="text-[#16A34A] text-xs font-body font-semibold uppercase tracking-[0.2em]">
                Why Choose Us
              </span>
              <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl mt-4 text-[#062C22] leading-tight">
                Manufacturing Excellence, Delivered Daily
              </h2>
              <p className="text-[#062C22]/60 font-body mt-6 leading-relaxed text-lg">
                Quanta Paper combines decades of manufacturing expertise with modern sustainable practices to deliver paper products that Filipino families trust.
              </p>
            </div>
          </RevealOnScroll>

          <div className="space-y-6">
            {reasons.map((item, i) => (
              <RevealOnScroll key={item.title} delay={i * 80} direction="right">
                <div className="group flex gap-5 p-5 rounded bg-white/50 hover:bg-white hover:shadow-lg hover:shadow-[#062C22]/5 transition-all duration-400">
                  <div className="w-11 h-11 rounded bg-[#062C22] flex items-center justify-center shrink-0 group-hover:bg-[#16A34A] transition-colors duration-300">
                    <item.icon className="w-5 h-5 text-[#DFF5E1]" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-[#062C22] text-lg">{item.title}</h3>
                    <p className="text-[#062C22]/55 font-body text-sm mt-1 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}