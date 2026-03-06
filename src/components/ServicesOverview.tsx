import Link from 'next/link';
import Image from 'next/image';
import {
  Home,
  Paintbrush,
  HardHat,
  Layout,
  // Hammer,
  Hammer,
  ArrowRight,
} from 'lucide-react';

const services = [
  {
    id: 'remodeling',
    title: 'Home Remodeling',
    description: 'Full home renovations and room transformations.',
    icon: Home,
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80',
    href: '/services#remodeling',
  },
  {
    id: 'painting',
    title: 'Interior & Exterior Painting',
    description: 'Professional painting for a fresh, lasting finish.',
    icon: Paintbrush,
    image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=600&q=80',
    href: '/services#painting',
  },
  {
    id: 'roofing',
    title: 'Roofing',
    description: 'Durable roofing solutions to protect your home.',
    icon: HardHat,
    image: 'https://images.unsplash.com/photo-1633158829585-23ba8f7c8caf?w=600&q=80',
    href: '/services#roofing',
  },
  {
    id: 'decks',
    title: 'Deck Construction',
    description: 'Custom decks built to last and enhance your outdoor living.',
    icon: Layout,
    image: 'https://images.unsplash.com/photo-1615873968403-89e068629265?w=600&q=80',
    href: '/services#decks',
  },
  {
    id: 'flooring',
    title: 'Carpet & Flooring',
    description: 'Quality flooring options for every room in your home.',
    icon: Hammer,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
    href: '/services#flooring',
  },
  {
    id: 'general',
    title: 'General Construction',
    description: 'Repairs, additions, and general construction needs.',
    icon: Hammer,
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80',
    href: '/services#general',
  },
];

export default function ServicesOverview() {
  return (
    <section className="py-20 md:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal">
            Our Services
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            From remodeling to roofing, we offer a full range of construction services to bring your vision to life.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <Link
              key={service.id}
              href={service.href}
              className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-charcoal-dark/40 group-hover:bg-charcoal-dark/30 transition-colors" />
                <div className="absolute bottom-4 left-4">
                  <service.icon className="w-10 h-10 text-construction-orange" />
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-semibold text-charcoal group-hover:text-construction-orange transition-colors">
                  {service.title}
                </h3>
                <p className="mt-2 text-gray-600">{service.description}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-construction-orange font-semibold group-hover:gap-3 transition-all">
                  Learn more
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 bg-charcoal text-white px-8 py-4 rounded-lg font-semibold hover:bg-charcoal-dark transition-colors"
          >
            View All Services
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
