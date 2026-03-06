import { Award, Shield, Clock, Heart } from 'lucide-react';

const reasons = [
  {
    icon: Award,
    title: 'Quality Craftsmanship',
    description: 'Every project is completed with attention to detail and the highest standards of workmanship.',
  },
  {
    icon: Shield,
    title: 'Honest & Reliable',
    description: 'We communicate clearly, show up when we say we will, and stand behind our work.',
  },
  {
    icon: Clock,
    title: 'Years of Experience',
    description: 'Hands-on experience in remodeling and construction you can trust.',
  },
  {
    icon: Heart,
    title: 'Customer Focused',
    description: 'Your satisfaction is our priority. We treat every home as if it were our own.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 md:py-28 bg-charcoal-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold">
            Why Choose Us
          </h2>
          <p className="mt-4 text-lg text-gray-400">
            We&apos;re committed to delivering quality craftsmanship and dependable service to every homeowner.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="text-center p-6 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-construction-orange/20 text-construction-orange">
                <reason.icon className="w-8 h-8" />
              </div>
              <h3 className="font-display text-xl font-semibold mt-6">{reason.title}</h3>
              <p className="mt-3 text-gray-400">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
