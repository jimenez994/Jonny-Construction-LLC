import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Services | Quality Craftsmanship',
  description:
    'Home remodeling, interior & exterior painting, roofing, deck construction, carpet & flooring, and general construction.',
};

const services = [
  {
    id: 'remodeling',
    title: 'Home Remodeling',
    description:
      'Transform your living spaces with our comprehensive remodeling services. From kitchen and bathroom renovations to whole-home updates, we bring your vision to life with quality craftsmanship and attention to detail.',
    images: [
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
    ],
  },
  {
    id: 'painting',
    title: 'Interior & Exterior Painting',
    description:
      'Professional painting services for a fresh, lasting finish. We handle interior rooms, exterior siding, and specialty finishes with premium materials and expert application techniques.',
    images: [
      'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=800&q=80',
      'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=800&q=80',
    ],
  },
  {
    id: 'roofing',
    title: 'Roofing',
    description:
      'Durable roofing solutions designed to protect and enhance your home. From repairs to full replacements, we use high-quality materials and proven installation methods to ensure long-lasting performance.',
    images: [
      'https://images.unsplash.com/photo-1633158829585-23ba8f7c8caf?w=800&q=80',
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80',
    ],
  },
  {
    id: 'decks',
    title: 'Deck Construction',
    description:
      'Custom deck construction built to last. We design and build outdoor living spaces that complement your home and lifestyle, using quality materials that withstand the elements.',
    images: [
      'https://images.unsplash.com/photo-1615873968403-89e068629265?w=800&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80',
    ],
  },
  {
    id: 'flooring',
    title: 'Carpet & Flooring',
    description:
      'Quality flooring options for every room in your home. Hardwood, laminate, tile, carpet—we help you choose and install the perfect flooring to match your style and budget.',
    images: [
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
      'https://images.unsplash.com/photo-1615873968403-89e068629265?w=800&q=80',
    ],
  },
  {
    id: 'general',
    title: 'General Construction',
    description:
      'Repairs, additions, and general construction needs. From small fixes to larger projects, we handle it all with the same commitment to quality and customer satisfaction.',
    images: [
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80',
    ],
  },
];

export default function ServicesPage() {
  return (
    <div className="pt-16 md:pt-20">
      {/* Hero */}
      <section className="bg-charcoal-dark text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold">
            Our Services
          </h1>
          <p className="mt-6 text-xl text-gray-400 max-w-2xl">
            From remodeling to roofing, we offer a full range of construction services to transform your home.
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {services.map((service, index) => (
              <div
                key={service.id}
                id={service.id}
                className={`flex flex-col ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'
                } gap-12 items-center scroll-mt-24`}
              >
                <div className="flex-1">
                  <h2 className="font-display text-3xl md:text-4xl font-bold text-charcoal">
                    {service.title}
                  </h2>
                  <p className="mt-4 text-lg text-gray-600">{service.description}</p>
                  <Link
                    href="/contact"
                    className="mt-6 inline-flex items-center gap-2 text-construction-orange font-semibold hover:gap-3 transition-all"
                  >
                    Get a Free Estimate
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
                <div className="flex-1 grid grid-cols-2 gap-4">
                  {service.images.map((img, i) => (
                    <div
                      key={i}
                      className="relative aspect-[4/3] rounded-xl overflow-hidden"
                    >
                      <Image
                        src={img}
                        alt={`${service.title} project ${i + 1}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 50vw, 400px"
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-charcoal">
            Don&apos;t see what you need?
          </h2>
          <p className="mt-4 text-gray-600">
            Contact us to discuss your project. We&apos;re happy to help with a wide range of construction needs.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex items-center gap-2 bg-construction-orange text-white px-8 py-4 rounded-lg font-semibold hover:bg-construction-orange-dark transition-colors"
          >
            Contact Us
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
