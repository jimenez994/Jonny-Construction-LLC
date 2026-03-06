import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import BeforeAfterSlider from '@/components/BeforeAfterSlider';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Projects | Quality Craftsmanship',
  description: 'View our completed projects including kitchen remodels, decks, roofing, painting, and more.',
};

const projects = [
  {
    id: 1,
    title: 'Kitchen Remodel – Fairfax, VA',
    description: 'Full renovation including flooring, cabinets, and countertops. Modern open-concept design with premium finishes.',
    images: [
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
    ],
    type: 'Remodeling',
    beforeAfter: {
      before: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&q=80',
      after: 'https://images.unsplash.com/photo-1615873968403-89e068629265?w=800&q=80',
    },
  },
  {
    id: 2,
    title: 'Custom Deck – Arlington',
    description: 'Outdoor living space with built-in seating and premium composite materials. Perfect for entertaining.',
    images: [
      'https://images.unsplash.com/photo-1615873968403-89e068629265?w=800&q=80',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80',
    ],
    type: 'Deck',
    beforeAfter: {
      before: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800&q=80',
      after: 'https://images.unsplash.com/photo-1615873968403-89e068629265?w=800&q=80',
    },
  },
  {
    id: 3,
    title: 'Exterior Painting – McLean',
    description: 'Complete exterior refresh with lasting, professional finish. Restored curb appeal with premium paint.',
    images: [
      'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=800&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
    ],
    type: 'Painting',
    beforeAfter: {
      before: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80',
      after: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=800&q=80',
    },
  },
  {
    id: 4,
    title: 'Roof Replacement – Reston',
    description: 'Full roof replacement with high-quality materials and expert installation.',
    images: [
      'https://images.unsplash.com/photo-1633158829585-23ba8f7c8caf?w=800&q=80',
    ],
    type: 'Roofing',
  },
  {
    id: 5,
    title: 'Bathroom Renovation – Vienna',
    description: 'Spa-like bathroom with custom tile work, new fixtures, and modern vanity.',
    images: [
      'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&q=80',
      'https://images.unsplash.com/photo-1620626011761-996317b8d101?w=800&q=80',
    ],
    type: 'Remodeling',
  },
  {
    id: 6,
    title: 'Hardwood Flooring – Falls Church',
    description: 'Refinished hardwood floors throughout main level. Stained and sealed for lasting beauty.',
    images: [
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    ],
    type: 'Flooring',
  },
];

export default function ProjectsPage() {
  return (
    <div className="pt-16 md:pt-20">
      {/* Hero */}
      <section className="bg-charcoal-dark text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold">
            Our Projects
          </h1>
          <p className="mt-6 text-xl text-gray-400 max-w-2xl">
            Browse our portfolio of completed work. Photos build trust and demonstrate our commitment to quality craftsmanship.
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {projects.map((project) => (
              <div key={project.id} className="scroll-mt-24">
                <div className="flex flex-col lg:flex-row gap-8 items-start">
                  <div className="lg:w-1/2">
                    {project.beforeAfter ? (
                      <BeforeAfterSlider
                        beforeImage={project.beforeAfter.before}
                        afterImage={project.beforeAfter.after}
                        beforeLabel="Before"
                        afterLabel="After"
                      />
                    ) : (
                      <div className="relative aspect-[4/3] rounded-xl overflow-hidden">
                        <Image
                          src={project.images[0]}
                          alt={project.title}
                          fill
                          className="object-cover"
                          sizes="(max-width: 1024px) 100vw, 50vw"
                        />
                      </div>
                    )}
                  </div>
                  <div className="lg:w-1/2">
                    <span className="text-construction-orange font-semibold text-sm uppercase tracking-wider">
                      {project.type}
                    </span>
                    <h2 className="font-display text-2xl md:text-3xl font-bold text-charcoal mt-2">
                      {project.title}
                    </h2>
                    <p className="mt-4 text-gray-600">{project.description}</p>
                  </div>
                </div>

                {/* Additional images */}
                {project.images.length > 1 && !project.beforeAfter && (
                  <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-4">
                    {project.images.slice(1, 4).map((img, i) => (
                      <div
                        key={i}
                        className="relative aspect-[4/3] rounded-lg overflow-hidden"
                      >
                        <Image
                          src={img}
                          alt={`${project.title} - view ${i + 2}`}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 50vw, 33vw"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-construction-orange">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-white">
            Ready to add your project to our portfolio?
          </h2>
          <p className="mt-4 text-white/90">
            Get a free estimate and let&apos;s create something beautiful together.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex items-center gap-2 bg-white text-construction-orange px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Get a Free Estimate
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
