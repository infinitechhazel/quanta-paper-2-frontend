import React from 'react';
import PageHero from '@/components/common/PageHero';
import SectionWrapper from '@/components/common/SectionWrapper';
import RevealOnScroll from '@/components/common/RevealOnScroll';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  { q: 'What products does Quanta Paper manufacture?', a: 'We manufacture a full range of tissue and paper products including facial tissue, toilet tissue, kitchen towels, napkins, and commercial/institutional paper products. Our products are available in various ply counts, sizes, and packaging formats.' },
  { q: 'Where are your manufacturing facilities located?', a: 'Our primary manufacturing facilities are located in Quezon City, Metro Manila, Philippines. We operate multiple production lines with state-of-the-art automated paper converting and packaging equipment.' },
  { q: 'Are your products eco-friendly?', a: 'Yes. We are Green Choice Philippines certified, which means we implement clean manufacturing practices and use environmentally preferable materials. We use up to 40% recycled materials and have reduced water consumption by 30%.' },
  { q: 'What certifications does Quanta Paper hold?', a: 'We hold ISO 9001:2015 certification for quality management, Green Choice Philippines certification for environmental practices, and Halal certification from the Office of Muslim Affairs.' },
  { q: 'How can I become a distributor or retail partner?', a: 'We welcome partnership inquiries. Please contact our sales team through the Contact page or email us at sales@quantapaper.com. Our distribution team will assess your application and get back to you within 5 business days.' },
  { q: 'Do you offer custom or private-label manufacturing?', a: 'Yes, we offer custom manufacturing and private-label services for businesses. This includes custom packaging, branding, and product specifications. Contact our commercial team for more information.' },
  { q: 'What is your minimum order quantity for commercial clients?', a: 'Minimum order quantities vary by product type. For standard commercial orders, the typical minimum is 500 cases. For custom/private-label orders, minimums may be higher. Please contact our sales team for specific details.' },
  { q: 'Are you currently hiring?', a: 'We regularly have openings across manufacturing, quality assurance, sales, marketing, and administrative roles. Visit our Work With Us page for current job listings and application information.' },
];

export default function FAQ() {
  return (
    <>
      <PageHero eyebrow="FAQ" title="Frequently Asked Questions" subtitle="Find answers to common questions about our products, certifications, and business partnerships." />

      <SectionWrapper theme="paper" className="py-24 lg:py-32">
        <div className="max-w-3xl mx-auto px-6 lg:px-10">
          <RevealOnScroll>
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((faq, i) => (
                <AccordionItem key={i} value={`faq-${i}`} className="border border-[#062C22]/8 rounded px-6 data-[state=open]:border-[#16A34A]/20 data-[state=open]:shadow-md transition-all">
                  <AccordionTrigger className="font-heading font-semibold text-[#1A1A1A] text-left py-5 hover:no-underline hover:text-[#16A34A] transition-colors text-base">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-[#1A1A1A]/60 font-body text-sm leading-relaxed pb-5">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </RevealOnScroll>
        </div>
      </SectionWrapper>
    </>
  );
}