import Link from 'next/link';
import { Phone, Mail, MapPin } from 'lucide-react';

const footerLinks = {
  services: [
    { href: '/services#remodeling', label: 'Home Remodeling' },
    { href: '/services#painting', label: 'Painting' },
    { href: '/services#roofing', label: 'Roofing' },
    { href: '/services#decks', label: 'Deck Construction' },
    { href: '/services#flooring', label: 'Flooring' },
  ],
  company: [
    { href: '/', label: 'Home' },
    { href: '/projects', label: 'Projects' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-charcoal-dark text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="font-display font-bold text-xl text-white hover:text-construction-orange transition-colors">
              Quality Craftsmanship
            </Link>
            <p className="mt-4 text-sm text-gray-400 max-w-xs">
              Delivering quality craftsmanship and dependable service to every homeowner for years.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display font-semibold text-white mb-4">Services</h3>
            <ul className="space-y-2">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-construction-orange transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-display font-semibold text-white mb-4">Company</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-construction-orange transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-semibold text-white mb-4">Contact</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:+15551234567"
                  className="flex items-center gap-2 hover:text-construction-orange transition-colors text-sm"
                >
                  <Phone className="w-4 h-4 flex-shrink-0" />
                  (555) 123-4567
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@qualitycraftsmanship.com"
                  className="flex items-center gap-2 hover:text-construction-orange transition-colors text-sm"
                >
                  <Mail className="w-4 h-4 flex-shrink-0" />
                  info@qualitycraftsmanship.com
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>Serving Virginia & surrounding areas</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-700 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Quality Craftsmanship. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/contact" className="text-sm hover:text-construction-orange transition-colors">
              Privacy Policy
            </Link>
            <Link href="/contact" className="text-sm hover:text-construction-orange transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
