import type { Metadata } from 'next';
import QuoteForm from '@/components/QuoteForm';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact | Quality Craftsmanship',
  description: 'Request a free estimate. We serve Virginia and surrounding areas. Call, email, or fill out our quote form.',
};

const contactInfo = [
  {
    icon: Phone,
    label: 'Phone',
    value: '(555) 123-4567',
    href: 'tel:+15551234567',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'info@qualitycraftsmanship.com',
    href: 'mailto:info@qualitycraftsmanship.com',
  },
  {
    icon: MapPin,
    label: 'Service Areas',
    value: 'Virginia & surrounding areas',
    href: null,
  },
  {
    icon: Clock,
    label: 'Business Hours',
    value: 'Mon–Fri: 8am–6pm | Sat: By appointment',
    href: null,
  },
];

export default function ContactPage() {
  return (
    <div className="pt-16 md:pt-20">
      {/* Hero */}
      <section className="bg-charcoal-dark text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold">
            Contact Us
          </h1>
          <p className="mt-6 text-xl text-gray-400 max-w-2xl">
            Request a free estimate. We&apos;re here to help with your next project.
          </p>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            {/* Contact Info */}
            <div className="lg:col-span-1">
              <h2 className="font-display text-2xl font-bold text-charcoal mb-6">
                Get in Touch
              </h2>
              <p className="text-gray-600 mb-8">
                Prefer to call or email? Reach out anytime. We typically respond within 24 hours.
              </p>
              <div className="space-y-6">
                {contactInfo.map((item) => (
                  <div key={item.label} className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-construction-orange/10 flex items-center justify-center">
                      <item.icon className="w-5 h-5 text-construction-orange" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">{item.label}</p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-charcoal font-semibold hover:text-construction-orange transition-colors"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-charcoal font-semibold">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Map placeholder */}
              <div className="mt-12 rounded-xl overflow-hidden bg-gray-200 aspect-video flex items-center justify-center">
                <div className="text-center p-8">
                  <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-600 font-medium">Service Areas</p>
                  <p className="text-sm text-gray-500 mt-1">
                    Virginia & surrounding areas
                  </p>
                  <a
                    href="https://www.google.com/maps/search/Virginia"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-4 text-construction-orange font-semibold hover:underline"
                  >
                    View on Google Maps
                  </a>
                </div>
              </div>
            </div>

            {/* Quote Form */}
            <div className="lg:col-span-2">
              <QuoteForm variant="inline" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
