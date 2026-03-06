import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'Kitchen Remodel – Fairfax, VA',
    description: 'Full renovation including flooring, cabinets, and countertops.',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80',
    type: 'Remodeling',
  },
  {
    id: 2,
    title: 'Custom Deck – Arlington',
    description: 'Outdoor living space with built-in seating and premium materials.',
    image: 'https://images.unsplash.com/photo-1615873968403-89e068629265?w=800&q=80',
    type: 'Deck',
  },
  {
    id: 3,
    title: 'Exterior Painting – McLean',
    description: 'Complete exterior refresh with lasting, professional finish.',
    image: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=800&q=80',
    type: 'Painting',
  },
  {
    id: 4,
    title: 'Roof Replacement – Reston',
    description: 'Full roof replacement with high-quality materials.',
    image: 'https://images.unsplash.com/photo-1633158829585-23ba8f7c8caf?w=800&q=80',
    type: 'Roofing',
  },
];

export default function FeaturedProjects() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal">
              Featured Projects
            </h2>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl">
              See how we&apos;ve helped homeowners transform their spaces with quality craftsmanship.
            </p>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-construction-orange font-semibold hover:gap-3 transition-all"
          >
            View All Projects
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <Link
              key={project.id}
              href="/projects"
              className="group block overflow-hidden rounded-xl"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-dark/90 via-charcoal-dark/30 to-transparent opacity-80" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <span className="text-construction-orange font-semibold text-sm uppercase tracking-wider">
                    {project.type}
                  </span>
                  <h3 className="font-display text-xl md:text-2xl font-semibold mt-2 group-hover:text-construction-orange transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-gray-300">{project.description}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
