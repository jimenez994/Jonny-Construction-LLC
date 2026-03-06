import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah M.',
    location: 'Fairfax, VA',
    content:
      'The team did an amazing job on our kitchen remodel. Professional, on time, and the quality is outstanding. Highly recommend!',
    rating: 5,
    project: 'Kitchen Remodel',
  },
  {
    name: 'James T.',
    location: 'Arlington, VA',
    content:
      'Best contractor we\'ve worked with. Honest pricing, excellent communication, and our new deck looks incredible. Will hire again.',
    rating: 5,
    project: 'Deck Construction',
  },
  {
    name: 'Linda & Robert K.',
    location: 'McLean, VA',
    content:
      'They painted our entire home interior and exterior. The attention to detail was impressive. Our home has never looked better.',
    rating: 5,
    project: 'Interior & Exterior Painting',
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 md:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal">
            What Our Customers Say
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Don&apos;t just take our word for it. Here&apos;s what homeowners are saying about us.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow"
            >
              <Quote className="w-12 h-12 text-construction-orange/30" />
              <div className="flex gap-1 mt-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-construction-orange text-construction-orange"
                  />
                ))}
              </div>
              <p className="mt-4 text-gray-600 italic">&quot;{testimonial.content}&quot;</p>
              <div className="mt-6 pt-6 border-t border-gray-100">
                <p className="font-semibold text-charcoal">{testimonial.name}</p>
                <p className="text-sm text-gray-500">{testimonial.location}</p>
                <p className="text-sm text-construction-orange font-medium mt-1">
                  {testimonial.project}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600">
            <span className="font-semibold text-charcoal">4.9</span> average rating from{' '}
            <span className="font-semibold text-charcoal">50+</span> Google reviews
          </p>
        </div>
      </div>
    </section>
  );
}
