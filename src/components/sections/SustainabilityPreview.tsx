import React from 'react';
import SectionWrapper from '@/components/common/SectionWrapper';
import RevealOnScroll from '@/components/common/RevealOnScroll';
import { TreePine, Droplets, Sun, Recycle } from 'lucide-react';

const stats = [
  { icon: TreePine, value: '40%', label: 'Recycled Materials Used' },
  { icon: Droplets, value: '30%', label: 'Water Usage Reduced' },
  { icon: Sun, value: '60%', label: 'Renewable Energy Target' },
  { icon: Recycle, value: '95%', label: 'Waste Diverted from Landfill' },
];

export default function SustainabilityPreview() {
  return (
    <SectionWrapper theme="mint" className="py-24 lg:py-32">
      <div className="max-w-[90rem] mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <RevealOnScroll>
            <div className="relative">
              <img
                src="https://media.base44.com/images/public/6a30b1d739d0417898dda43b/b77dd2690_generated_9dd8b73c.png"
                alt="Sustainable manufacturing facility surrounded by nature"
                className="w-full rounded shadow-2xl shadow-[#062C22]/10"
              />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded bg-[#062C22] flex items-center justify-center">
                <div className="text-center">
                  <div className="text-[#16A34A] font-heading font-bold text-2xl">25+</div>
                  <div className="text-[#DFF5E1]/60 text-xs font-body">Years Green</div>
                </div>
              </div>
            </div>
          </RevealOnScroll>

          <div>
            <RevealOnScroll>
              <span className="text-[#16A34A] text-xs font-body font-semibold uppercase tracking-[0.2em]">
                Sustainability
              </span>
              <h2 className="font-heading font-bold text-3xl md:text-4xl mt-4 text-[#062C22] leading-tight">
                Committed to a Greener Future
              </h2>
              <p className="text-[#062C22]/60 font-body mt-6 leading-relaxed">
                At Quanta Paper, sustainability isn't just a goal — it's woven into every fiber of our operations. From responsible sourcing to clean manufacturing, we're building a better future for Philippine communities and ecosystems.
              </p>
            </RevealOnScroll>

            <div className="grid grid-cols-2 gap-6 mt-10">
              {stats.map((stat, i) => (
                <RevealOnScroll key={stat.label} delay={i * 100}>
                  <div className="bg-white/60 rounded p-5">
                    <stat.icon className="w-5 h-5 text-[#16A34A] mb-3" />
                    <div className="text-[#062C22] font-heading font-bold text-2xl">{stat.value}</div>
                    <div className="text-[#062C22]/50 text-sm font-body mt-1">{stat.label}</div>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}