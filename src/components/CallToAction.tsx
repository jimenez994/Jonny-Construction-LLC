import Link from 'next/link';
import { Phone, ArrowRight } from 'lucide-react';

export default function CallToAction() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal">
          Ready to Start Your Project?
        </h2>
        <p className="mt-4 text-lg text-gray-600">
          Get a free estimate today. No obligation, just honest advice and fair pricing.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="tel:+15551234567"
            className="inline-flex items-center justify-center gap-2 bg-construction-orange text-white px-8 py-4 rounded-lg font-semibold hover:bg-construction-orange-dark transition-colors"
          >
            <Phone className="w-5 h-5" />
            (555) 123-4567
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 border-2 border-charcoal text-charcoal px-8 py-4 rounded-lg font-semibold hover:bg-charcoal hover:text-white transition-colors"
          >
            Contact Form
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
