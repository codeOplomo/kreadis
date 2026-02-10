import { Metadata } from 'next'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'

export const metadata: Metadata = {
  title: 'Contact Us | LUSSORIA',
  description: 'Get in touch with LUSSORIA for inquiries and bespoke services.',
}

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h1 className="text-6xl font-light mb-8">Get in Touch</h1>
        <p className="text-lg text-muted-foreground mb-16 max-w-2xl">
          Whether you have a question about our collections, need design advice,
          or are interested in bespoke services, we're here to help.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Contact Info */}
          <div className="space-y-12">
            <div>
              <h3 className="text-sm font-semibold mb-4 uppercase tracking-wide">
                Headquarters
              </h3>
              <p className="text-muted-foreground mb-2">Via Milano 45</p>
              <p className="text-muted-foreground">20100 Milano, Italy</p>
            </div>

            <div>
              <h3 className="text-sm font-semibold mb-4 uppercase tracking-wide">
                Contact
              </h3>
              <p className="text-muted-foreground mb-2">+39 (0)2 1234 567</p>
              <p className="text-muted-foreground">info@lussoria.com</p>
            </div>

            <div>
              <h3 className="text-sm font-semibold mb-4 uppercase tracking-wide">
                Business Hours
              </h3>
              <p className="text-muted-foreground mb-1">
                Monday – Friday: 9am – 6pm
              </p>
              <p className="text-muted-foreground mb-1">
                Saturday: 10am – 4pm
              </p>
              <p className="text-muted-foreground">Sunday: Closed</p>
            </div>

            <div>
              <h3 className="text-sm font-semibold mb-4 uppercase tracking-wide">
                Showroom
              </h3>
              <p className="text-muted-foreground mb-2">By appointment</p>
              <p className="text-sm text-muted-foreground">
                Visit our showroom to experience our collections and meet with
                design consultants.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="firstName"
                    className="block text-sm font-medium mb-2"
                  >
                    First Name
                  </label>
                  <Input
                    id="firstName"
                    type="text"
                    placeholder="Your first name"
                    className="bg-white border-accent"
                  />
                </div>
                <div>
                  <label
                    htmlFor="lastName"
                    className="block text-sm font-medium mb-2"
                  >
                    Last Name
                  </label>
                  <Input
                    id="lastName"
                    type="text"
                    placeholder="Your last name"
                    className="bg-white border-accent"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium mb-2"
                >
                  Email
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  className="bg-white border-accent"
                />
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-sm font-medium mb-2"
                >
                  Subject
                </label>
                <Input
                  id="subject"
                  type="text"
                  placeholder="How can we help?"
                  className="bg-white border-accent"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium mb-2"
                >
                  Message
                </label>
                <Textarea
                  id="message"
                  placeholder="Tell us more about your inquiry..."
                  rows={6}
                  className="bg-white border-accent resize-none"
                />
              </div>

              <div>
                <label
                  htmlFor="inquiry-type"
                  className="block text-sm font-medium mb-2"
                >
                  Inquiry Type
                </label>
                <select
                  id="inquiry-type"
                  className="w-full px-4 py-2 border border-accent rounded-none bg-white text-foreground"
                >
                  <option>Select an inquiry type</option>
                  <option>General Inquiry</option>
                  <option>Bespoke Services</option>
                  <option>Wholesale</option>
                  <option>Press & Media</option>
                  <option>Other</option>
                </select>
              </div>

              <Button className="w-full bg-foreground text-background hover:bg-muted-foreground transition-colors">
                Send Message
              </Button>
            </form>
          </div>
        </div>

        {/* Map Section */}
        <div className="mt-20 pt-20 border-t border-accent">
          <h2 className="text-4xl font-light mb-8">Visit Our Showroom</h2>
          <div className="aspect-video bg-muted rounded-sm" />
        </div>
      </div>
    </div>
  )
}
