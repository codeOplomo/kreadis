import Link from 'next/link'
import { Mail, Phone, MapPin } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

const FOOTER_SECTIONS = [
  {
    title: 'Shop',
    links: [
      { label: 'Products', href: '/products' },
      { label: 'Collections', href: '/collections' },
      { label: 'New Arrivals', href: '/collections/new-arrivals' },
      { label: 'Bestsellers', href: '/collections/bestsellers' },
      { label: 'Sale', href: '/collections/sale' },
    ],
  },
  {
    title: 'Explore',
    links: [
      { label: 'Projects', href: '/projects' },
      { label: 'Atmospheres', href: '/atmospheres' },
      { label: 'Materials', href: '/materials' },
      { label: 'Bespoke', href: '/bespoke' },
      { label: 'Services', href: '/services' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'Journal', href: '/journal' },
      { label: 'Careers', href: '/careers' },
      { label: 'Press', href: '/press' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Help',
    links: [
      { label: 'FAQs', href: '/faq' },
      { label: 'Shipping', href: '/shipping' },
      { label: 'Returns', href: '/returns' },
      { label: 'Care Guide', href: '/care-guide' },
      { label: 'Terms', href: '/terms' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="border-t border-accent bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Newsletter Section */}
        <div className="mb-16 pb-16 border-b border-accent">
          <div className="max-w-md">
            <h3 className="text-lg font-light mb-4">Join Our Mailing List</h3>
            <p className="text-sm text-muted-foreground mb-6">
              Receive updates on new collections, exclusive offers, and design
              inspiration.
            </p>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="your@email.com"
                className="flex-1 bg-white border-accent text-foreground placeholder:text-muted-foreground"
              />
              <Button
                className="bg-foreground text-background hover:bg-muted-foreground transition-colors"
              >
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        {/* Main Footer Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-16">
          {/* Brand Info */}
          <div className="col-span-2 md:col-span-1">
            <h2 className="text-xl font-light mb-6">KREADIS</h2>
            <p className="text-sm text-muted-foreground mb-6">
              Premium Italian furniture featuring minimalist design and
              artisanal craftsmanship.
            </p>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin size={16} className="mt-1 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">
                  Via Milano 45<br />
                  20100 Milano, IT
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={16} className="text-muted-foreground" />
                <a
                  href="tel:+39021234567"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  +39 (0)2 1234 567
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={16} className="text-muted-foreground" />
                <a
                  href="mailto:info@lussoria.com"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  info@lussoria.com
                </a>
              </div>
            </div>
          </div>

          {/* Footer Links */}
          {FOOTER_SECTIONS.map((section) => (
            <div key={section.title}>
              <h4 className="text-sm font-semibold mb-4">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-accent pt-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} KREADIS. All rights reserved.
            </p>

            {/* Social Links */}
            <div className="flex gap-6">
              {[
                { label: 'Instagram', href: 'https://instagram.com' },
                { label: 'LinkedIn', href: 'https://linkedin.com' },
                { label: 'Pinterest', href: 'https://pinterest.com' },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                >
                  {social.label}
                </a>
              ))}
            </div>

            {/* Legal Links */}
            <div className="flex gap-6">
              {[
                { label: 'Privacy Policy', href: '/privacy' },
                { label: 'Terms of Service', href: '/terms' },
                { label: 'Cookie Policy', href: '/cookies' },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
