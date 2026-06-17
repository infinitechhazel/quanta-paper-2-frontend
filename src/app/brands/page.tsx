'use client'
import React from 'react';
import PageHero from '@/components/common/PageHero';
import SectionWrapper from '@/components/common/SectionWrapper';
import RevealOnScroll from '@/components/common/RevealOnScroll';
import { Layers, Droplets, Wind, Ruler } from 'lucide-react';

const products = [
  {
    name: 'Facial Tissue',
    tagline: 'Softness Engineered',
    desc: 'Ultra-soft 2-ply facial tissues crafted from premium virgin pulp. Gentle on skin, strong enough for everyday use. Available in box and travel pack formats.',
    image: 'https://media.base44.com/images/public/6a30b1d739d0417898dda43b/973cf3f1c_generated_c550bb2f.png',
    specs: [
      { icon: Layers, label: '2-Ply Construction' },
      { icon: Droplets, label: 'Hypoallergenic' },
    ],
  },
  {
    name: 'Toilet Tissue',
    tagline: 'Strength Meets Comfort',
    desc: 'Premium bathroom tissue engineered for the perfect balance of softness and strength. Embossed pattern for enhanced comfort and absorption.',
    image: 'https://media.base44.com/images/public/6a30b1d739d0417898dda43b/8c3cfca31_generated_8a9629ca.png',
    specs: [
      { icon: Layers, label: '3-Ply Available' },
      { icon: Wind, label: 'Septic Safe' },
    ],
  },
  {
    name: 'Kitchen Towels',
    tagline: 'Maximum Absorption',
    desc: 'High-absorbency kitchen rolls designed for heavy-duty cleaning. Textured surface locks in moisture and grease for efficient kitchen use.',
    image: 'https://media.base44.com/images/public/6a30b1d739d0417898dda43b/8d504af19_generated_c4f59400.png',
    specs: [
      { icon: Droplets, label: 'Super Absorbent' },
      { icon: Ruler, label: 'Perforated Sheets' },
    ],
  },
  {
    name: 'Napkins',
    tagline: 'Refined Dining',
    desc: 'Elegant table napkins available in multiple sizes and ply counts. Perfect for restaurants, hotels, and home dining occasions.',
    image: 'https://media.base44.com/images/public/6a30b1d739d0417898dda43b/3006fbde1_generated_9371cdab.png',
    specs: [
      { icon: Layers, label: '1 & 2-Ply Options' },
      { icon: Ruler, label: 'Custom Sizes' },
    ],
  },
  {
    name: 'Commercial Products',
    tagline: 'Industrial Scale Solutions',
    desc: 'Bulk paper products designed for institutional and commercial use. Cost-effective solutions for offices, hospitals, schools, and hospitality.',
    image: 'https://media.base44.com/images/public/6a30b1d739d0417898dda43b/e16979527_generated_ef39c401.png',
    specs: [
      { icon: Layers, label: 'Bulk Packaging' },
      { icon: Wind, label: 'Dispenser Compatible' },
    ],
  },
];

export default function Brands() {
  return (
    <>
      <PageHero
        eyebrow="Our Brands"
        title="Product Portfolio"
        subtitle="Precision-engineered paper products for every need — from everyday household essentials to industrial-grade commercial solutions."
      />

      <SectionWrapper theme="paper" className="py-24 lg:py-32">
        <div className="max-w-[90rem] mx-auto px-6 lg:px-10">
          <div className="space-y-20">
            {products.map((product, i) => (
              <RevealOnScroll key={product.name}>
                <div className={`grid lg:grid-cols-2 gap-12 items-center ${i % 2 !== 0 ? 'lg:direction-rtl' : ''}`}>
                  <div className={i % 2 !== 0 ? 'lg:order-2' : ''}>
                    <div className="relative overflow-hidden rounded bg-[#f5f5f5]">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full aspect-square object-cover hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                  </div>
                  <div className={i % 2 !== 0 ? 'lg:order-1' : ''}>
                    <span className="text-chlorophyll text-xs font-body font-semibold uppercase tracking-[0.2em]">
                      {product.tagline}
                    </span>
                    <h2 className="font-heading font-bold text-3xl md:text-4xl mt-3 text-[#1A1A1A]">
                      {product.name}
                    </h2>
                    <p className="text-[#1A1A1A]/60 font-body mt-4 leading-relaxed text-base">
                      {product.desc}
                    </p>
                    <div className="flex flex-wrap gap-4 mt-6">
                      {product.specs.map((spec) => (
                        <div key={spec.label} className="flex items-center gap-2 bg-[#DFF5E1] rounded px-4 py-2">
                          <spec.icon className="w-4 h-4 text-[#062C22]" />
                          <span className="text-[#062C22] text-sm font-body font-medium">{spec.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}