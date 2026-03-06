'use client';

import { useState } from 'react';
import { Send } from 'lucide-react';

const projectTypes = [
  'Home Remodeling',
  'Interior Painting',
  'Exterior Painting',
  'Roofing',
  'Deck Construction',
  'Flooring',
  'General Construction',
  'Other',
];

interface QuoteFormProps {
  variant?: 'full' | 'inline';
}

export default function QuoteForm({ variant = 'full' }: QuoteFormProps) {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-construction-orange text-white rounded-2xl p-8 md:p-12 text-center">
        <h2 className="font-display text-2xl md:text-3xl font-bold">
          Thank You!
        </h2>
        <p className="mt-4 text-white/90">
          We&apos;ve received your request and will get back to you within 24 hours with a free estimate.
        </p>
      </div>
    );
  }

  const form = (
    <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-charcoal mb-2">
                Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-construction-orange focus:border-transparent outline-none transition"
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-charcoal mb-2">
                Phone *
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-construction-orange focus:border-transparent outline-none transition"
                placeholder="(555) 123-4567"
              />
            </div>
          </div>

          <div className="mt-6">
            <label htmlFor="email" className="block text-sm font-medium text-charcoal mb-2">
              Email *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-construction-orange focus:border-transparent outline-none transition"
              placeholder="your@email.com"
            />
          </div>

          <div className="mt-6">
            <label htmlFor="projectType" className="block text-sm font-medium text-charcoal mb-2">
              Project Type
            </label>
            <select
              id="projectType"
              name="projectType"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-construction-orange focus:border-transparent outline-none transition bg-white"
            >
              {projectTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-6">
            <label htmlFor="message" className="block text-sm font-medium text-charcoal mb-2">
              Message *
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-construction-orange focus:border-transparent outline-none transition resize-none"
              placeholder="Describe your project..."
            />
          </div>

          <button
            type="submit"
            className="mt-8 w-full md:w-auto flex items-center justify-center gap-2 bg-construction-orange text-white px-8 py-4 rounded-lg font-semibold hover:bg-construction-orange-dark transition-colors"
          >
            Send Request
            <Send className="w-4 h-4" />
          </button>
    </form>
  );

  if (variant === 'inline') {
    return (
      <div>
        <h2 className="font-display text-2xl font-bold text-charcoal">
          Request a Free Estimate
        </h2>
        <p className="mt-2 text-gray-600 mb-8">
          Tell us about your project and we&apos;ll get back to you within 24 hours.
        </p>
        <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
          {form}
        </div>
      </div>
    );
  }

  return (
    <section className="py-20 md:py-28 bg-construction-orange" id="quote">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            Request a Free Estimate
          </h2>
          <p className="mt-4 text-lg text-white/90">
            Tell us about your project and we&apos;ll get back to you within 24 hours.
          </p>
        </div>
        <div className="bg-white rounded-2xl p-8 md:p-10 shadow-xl">
          {form}
        </div>
      </div>
    </section>
  );
}
