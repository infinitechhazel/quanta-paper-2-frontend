import React from 'react';
import SectionWrapper from '@/components/common/SectionWrapper';
import RevealOnScroll from '@/components/common/RevealOnScroll';
import QuantaButton from '@/components/common/QuantaButton';
import { ArrowRight } from 'lucide-react';

const brands = [
  {
    name: 'Facial Tissue',
    desc: 'Ultra-soft 2-ply facial tissues for everyday comfort and care.',
    image: 'https://media.base44.com/images/public/6a30b1d739d0417898dda43b/973cf3f1c_generated_c550bb2f.png',
  },
  {
    name: 'Toilet Tissue',
    desc: 'Premium bathroom tissue engineered for softness and strength.',
    image: 'https://media.base44.com/images/public/6a30b1d739d0417898dda43b/8c3cfca31_generated_8a9629ca.png',
  },
  {
    name: 'Kitchen Towels',
    desc: 'High-absorbency kitchen rolls for efficient cleaning.',
    image: 'https://media.base44.com/images/public/6a30b1d739d0417898dda43b/8d504af19_generated_c4f59400.png',
  },
  {
    name: 'Napkins',
    desc: 'Elegant table napkins for dining and hospitality.',
    image: 'https://media.base44.com/images/public/6a30b1d739d0417898dda43b/3006fbde1_generated_9371cdab.png',
  },
  {
    name: 'Commercial Products',
    desc: 'Industrial-grade paper solutions for businesses and institutions.',
    image: 'https://media.base44.com/images/public/6a30b1d739d0417898dda43b/e16979527_generated_ef39c401.png',
  },
];

export default function BrandsPreview() {
  return (
    <SectionWrapper theme="paper" className="py-24 lg:py-32">
      <div className="max-w-[90rem] mx-auto px-6 lg:px-10">
        <RevealOnScroll>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
            <div>
              <span className="text-chlorophyll text-xs font-body font-semibold uppercase tracking-[0.2em]">
                Our Brands
              </span>
              <h2 className="font-heading font-bold text-3xl md:text-4xl mt-4 text-[#1A1A1A]">
                Product Portfolio
              </h2>
            </div>
            <QuantaButton to="/brands" variant="secondary" className="text-[#1A1A1A] border-[#1A1A1A]/15 self-start">
              View All Brands
              <ArrowRight className="w-4 h-4" />
            </QuantaButton>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {brands.slice(0, 3).map((brand, i) => (
            <RevealOnScroll key={brand.name} delay={i * 100}>
              <div className="group relative overflow-hidden rounded bg-[#f8f8f8] hover:shadow-xl hover:shadow-[#062C22]/5 transition-all duration-500">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={brand.image}
                    alt={brand.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-heading font-semibold text-lg text-[#1A1A1A]">{brand.name}</h3>
                  <p className="text-[#1A1A1A]/55 font-body text-sm mt-2 leading-relaxed">{brand.desc}</p>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
          {brands.slice(3).map((brand, i) => (
            <RevealOnScroll key={brand.name} delay={i * 100 + 300}>
              <div className="group flex gap-5 items-center rounded bg-[#f8f8f8] overflow-hidden hover:shadow-xl hover:shadow-[#062C22]/5 transition-all duration-500">
                <div className="w-32 h-32 shrink-0 overflow-hidden">
                  <img
                    src={brand.image}
                    alt={brand.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-heading font-semibold text-lg text-[#1A1A1A]">{brand.name}</h3>
                  <p className="text-[#1A1A1A]/55 font-body text-sm mt-1 leading-relaxed">{brand.desc}</p>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}