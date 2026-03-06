import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Award, Shield, Clock, Users, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us | Quality Craftsmanship',
  description:
    'With years of hands-on experience in remodeling and construction, we deliver quality craftsmanship and dependable service to every homeowner.',
};

const values = [
  {
    icon: Award,
    title: 'Quality Craftsmanship',
    description: 'Every project is completed with the highest standards of workmanship and attention to detail.',
  },
  {
    icon: Shield,
    title: 'Honesty & Integrity',
    description: 'We communicate openly, provide fair pricing, and stand behind our work.',
  },
  {
    icon: Clock,
    title: 'Reliability',
    description: 'We show up when we say we will and complete projects on schedule.',
  },
  {
    icon: Users,
    title: 'Customer First',
    description: 'Your satisfaction is our priority. We treat every home as if it were our own.',
  },
];

export default function AboutPage() {
  return (
    <div className="pt-16 md:pt-20">
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px]">
        <Image
          src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=80"
          alt="Construction team at work"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-charcoal-dark/70" />
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white">
              About Us
            </h1>
            <p className="mt-6 text-xl text-gray-300 max-w-2xl">
              Quality craftsmanship and dependable service for every homeowner.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-charcoal">
                Our Story
              </h2>
              <div className="mt-6 space-y-4 text-lg text-gray-600">
                <p>
                  With years of hands-on experience in remodeling and construction, our team is committed to delivering quality craftsmanship and dependable service to every homeowner.
                </p>
                <p>
                  We understand that your home is your biggest investment. That&apos;s why we approach every project with the same level of care and attention to detail, whether it&apos;s a small repair or a full renovation.
                </p>
                <p>
                  Our specialties range from home remodeling and interior painting to roofing, deck construction, and flooring. No matter the project, we bring the same dedication to quality and customer satisfaction.
                </p>
              </div>
            </div>
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80"
                alt="Quality construction work"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-charcoal">
              Our Values
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              These principles guide everything we do.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => (
              <div
                key={value.title}
                className="bg-white p-8 rounded-xl shadow-md text-center"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-construction-orange/10 text-construction-orange">
                  <value.icon className="w-7 h-7" />
                </div>
                <h3 className="font-display text-xl font-semibold text-charcoal mt-6">
                  {value.title}
                </h3>
                <p className="mt-3 text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-charcoal-dark">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-white">
            Ready to work with us?
          </h2>
          <p className="mt-4 text-gray-400">
            Get a free estimate and experience the Quality Craftsmanship difference.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex items-center gap-2 bg-construction-orange text-white px-8 py-4 rounded-lg font-semibold hover:bg-construction-orange-dark transition-colors"
          >
            Request a Free Estimate
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
