import { Metadata } from 'next'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { PRODUCTS, COLLECTIONS } from '@/lib/data/products'
import { ProductSection } from '@/components/product-section'
import { ProductDiscoverSection } from '@/components/product-discover-section'
import { ArrowRight } from 'lucide-react'
import { AmbianceSection } from '@/components/ambiance-section'
// import HeroBackgroundSlider from '@/components/layout/hero-background-slider'
import { HeroBackgroundSlider } from '@/components/hero-background-slider'

export const metadata: Metadata = {
  title: 'LUSSORIA | Luxury Italian Furniture',
  description:
    'Premium Italian furniture collections featuring minimalist design, artisanal craftsmanship, and bespoke creations.',
}
export default function HomePage() {
  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 3)

  // Data for the ProductSection (French, as in the image)
  const productCategories = [
    {
      title: 'Derniers Produits',
      image: '/lux-1.webp',
      link: '/products',
    },
    {
      title: 'Meubles, Tables et Canapés',
      image: '/lux-2.webp',
      link: '/collections/tables',
    },
    {
      title: 'Systèmes Jour',
      image: '/lux-3.webp',
      link: '/collections/day',
    },
    {
      title: 'Systèmes Nuit',
      image: '/lux-4.webp',
      link: '/collections/night',
    },
    {
      title: 'Portes et Boiserie',
      image: '/lux-5.webp',
      link: '/collections/doors',
    },
    {
      title: 'Cuisine',
      image: '/lux-6.webp',
      link: '/collections/kitchen',
    },
    {
      title: 'Éclairage',
      image: '/lux-7.webp',
      link: '/collections/lighting',
    },
    {
      title: 'Collection Art',
      image: '/lux-8.webp',
      link: '/collections/art',
    },
  ];

  const productSectionDescription = `La Laurameroni Design Collection crée des meubles de luxe sur mesure, modernes, avec des techniques artisanales et un design contemporain.\n\nNotre gamme comprend des armoires élégantes, des tables sophistiquées, des sièges modernes, des solutions de rangement innovantes, des panneaux texturés et un éclairage décoratif. Chaque pièce combine des matériaux de haute qualité pour obtenir une élégance intemporelle.`;


  // Data for ProductDiscoverSection (example, as in the image)
  const discoverProducts = [
    {
      image: '/kitchen.webp',
      description: 'Buffet sur mesure Stars Collection ST 12 en cuivre bruni précieux traité à la main.',
    },
    {
      image: '/floor-1.webp',
      description: 'Table Talento sur mesure en élégant marbre de Levanto et bois laqué brillant.',
    },
    {
      image: '/floor-4.jpeg',
      description: 'Buffet sur mesure Stars Collection ST 12 en cuivre bruni précieux traité à la main.',
    },
    {
      image: '/kitchen-2.webp',
      description: 'Buffet sur mesure Stars Collection ST 12 en cuivre bruni précieux traité à la main.',
    },
    {
      image: '/kitchen.webp',
      description: 'Buffet sur mesure Stars Collection ST 12 en cuivre bruni précieux traité à la main.',
    },
    {
      image: '/floor-3.jpeg',
      description: 'Table Talento sur mesure en élégant marbre de Levanto et bois laqué brillant.',
    },
  ];

  return (
    <div className="bg-background">
      {/* Hero Section with sliding background and accroche */}
      <section className="relative h-[calc(100vh-5rem)] flex items-center justify-center overflow-hidden">
        <HeroBackgroundSlider />
      </section>

      {/* Product Categories Section (French, as in the image) */}
      <ProductSection
        heading="Produits"
        description={productSectionDescription}
        categories={productCategories}
      />


      {/* Product Discover Section (carousel style, French) */}
      <ProductDiscoverSection
        title="Découvrez tous les Produits"
        products={discoverProducts}
      />

      {/* Ambiance Section */}
      {/* Ambiance Section with YouTube video embed */}
      <section className="max-w-7xl mx-auto px-4 py-24 flex flex-col items-center">
        {/* Top Text Section - split left/right */}
        <div className="w-full flex flex-col md:flex-row items-start justify-between mb-16 gap-8">
          <div className="md:w-1/2 w-full flex flex-col items-start">
            <span className="h-1 w-12 bg-red-600 mb-6 inline-block" />
            <h2 className="text-5xl md:text-6xl font-light mb-0 leading-tight">Ambiance Unique</h2>
          </div>
          <div className="md:w-1/2 w-full flex items-center justify-end">
            <p className="text-base md:text-lg text-muted-foreground max-w-xl text-right">Découvrez l'atmosphère raffinée de nos espaces, où chaque détail est pensé pour inspirer et émerveiller.</p>
          </div>
        </div>
        {/* YouTube Video Section */}
        <div className="w-full flex justify-center mb-10">
          <div className="w-full max-w-4xl aspect-video bg-black rounded-lg overflow-hidden shadow-lg">
            <iframe
              width="100%"
              height="100%"
              src="https://www.youtube.com/embed/2D1HVDabYNQ?autoplay=1&mute=1&loop=1&playlist=2D1HVDabYNQ"
              title="Vidéo d'ambiance de mobilier de luxe"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        {/* Below Video Text */}
        <div className="w-full flex justify-center mt-2">
          <div className="border-l-4 border-neutral-800 pl-6 max-w-4xl w-full">
            <p className="text-lg md:text-xl text-muted-foreground text-left">Laissez-vous transporter par l'élégance intemporelle et la chaleur de nos créations, conçues pour sublimer chaque intérieur.</p>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="w-full flex flex-col md:flex-row items-start justify-between mb-16 gap-8">
          <div className="md:w-1/2 w-full flex flex-col items-start">
            <span className="h-1 w-12 bg-red-600 mb-6 inline-block" />
            <h2 className="text-4xl md:text-5xl font-light mb-0 leading-tight">Featured Creations</h2>
          </div>
          <div className="md:w-1/2 w-full flex items-center justify-end">
            <p className="text-lg text-muted-foreground max-w-xl text-right">
              Curated selections from our collections, showcasing the finest examples of Italian craftsmanship.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredProducts.map((product, idx) => {
            // Use images from the public folder
            const images = [
              '/lux-1.webp',
              '/lux-2.webp',
              '/lux-3.webp',
            ];
            return (
              <Link key={product.id} href={`/products/${product.slug}`}>
                <div className="group cursor-pointer">
                  <div className="aspect-square bg-muted mb-6 rounded-sm overflow-hidden">
                    <img
                      src={images[idx % images.length]}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:opacity-80 transition-opacity"
                      loading="lazy"
                    />
                  </div>
                  <div>
                    {product.isNew && (
                      <span className="inline-block px-3 py-1 bg-accent text-foreground text-xs font-medium mb-3">
                        New Arrival
                      </span>
                    )}
                    <h3 className="text-xl font-light mb-2 group-hover:text-muted-foreground transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      {product.shortDescription}
                    </p>
                    {/* Removed price and rating (stars review) */}
                    <div className="flex items-center justify-between"></div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link href="/products">
            <Button
              variant="outline"
              className="border-foreground text-foreground hover:bg-accent bg-transparent"
            >
              View All Products <ArrowRight className="ml-2" size={16} />
            </Button>
          </Link>
        </div>
      </section>

      {/* Collections Showcase */}
      <section className="border-t border-accent max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="w-full flex flex-col md:flex-row items-start justify-between mb-16 gap-8">
          <div className="md:w-1/2 w-full flex flex-col items-start">
            <span className="h-1 w-12 bg-red-600 mb-6 inline-block" />
            <h2 className="text-4xl md:text-5xl font-light mb-0 leading-tight">Our Collections</h2>
          </div>
          <div className="md:w-1/2 w-full flex items-center justify-end">
            <p className="text-lg text-muted-foreground max-w-xl text-right">
              Each collection represents a distinct philosophy and aesthetic approach to contemporary luxury.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {COLLECTIONS.slice(0, 4).map((collection, idx) => {
            // Use images from the public folder
            const images = [
              '/lux-4.webp',
              '/lux-5.webp',
              '/lux-6.webp',
              '/lux-7.webp',
            ];
            return (
              <Link key={collection.id} href={`/collections/${collection.slug}`}>
                <div className="group cursor-pointer">
                  <div className="aspect-square bg-muted mb-6 rounded-sm overflow-hidden">
                    <img
                      src={images[idx % images.length]}
                      alt={collection.name}
                      className="w-full h-full object-cover group-hover:opacity-80 transition-opacity"
                      loading="lazy"
                    />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wide">
                      {collection.productCount} Pieces
                    </p>
                    <h3 className="text-2xl font-light mb-2 group-hover:text-muted-foreground transition-colors">
                      {collection.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">
                      {collection.theme}
                    </p>
                    <a className="text-sm font-medium inline-flex items-center group-hover:gap-2 transition-all">
                      Explore
                      <ArrowRight size={14} className="ml-1" />
                    </a>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Materials Section */}
      <section className="border-t border-accent bg-secondary py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="w-full flex flex-col md:flex-row items-start justify-between mb-16 gap-8">
            <div className="md:w-1/2 w-full flex flex-col items-start">
              <span className="h-1 w-12 bg-red-600 mb-6 inline-block" />
              <h2 className="text-4xl md:text-5xl font-light mb-0 leading-tight">Premium Materials</h2>
            </div>
            <div className="md:w-1/2 w-full flex items-center justify-end">
              <p className="text-lg text-muted-foreground max-w-xl text-right">
                We source only the finest materials from trusted suppliers, ensuring durability and timeless beauty in every piece.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                name: 'Italian Leather',
                description: 'Premium Tuscan leather, vegetable-tanned',
                image: '/lux-8.webp',
              },
              {
                name: 'Walnut Wood',
                description: 'Sustainably sourced American walnut',
                image: '/lux-7.webp',
              },
              {
                name: 'Calacatta Marble',
                description: 'Hand-selected from Italian quarries',
                image: '/lux-6.webp',
              },
              {
                name: 'Murano Glass',
                description: 'Hand-blown artisanal creations',
                image: '/lux-5.webp',
              },
            ].map((material) => (
              <Link key={material.name} href="/materials">
                <div className="group cursor-pointer">
                  <div className="aspect-square mb-4 rounded-sm overflow-hidden group-hover:bg-accent transition-colors flex items-center justify-center">
                    <img
                      src={material.image}
                      alt={material.name}
                      className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <h4 className="text-lg font-medium mb-1">{material.name}</h4>
                  <p className="text-sm text-muted-foreground">
                    {material.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/materials">
              <Button
                className="bg-foreground text-background hover:bg-muted-foreground transition-colors"
              >
                Learn About Our Materials
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Bespoke Services */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="h-1 w-12 bg-red-600 mb-6 inline-block" />
            <h2 className="text-4xl md:text-5xl font-light mb-6">
              Bespoke Design Services
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              Work with our design consultants to create custom furniture
              solutions tailored to your unique space and aesthetic vision.
            </p>
            <ul className="space-y-4 mb-8">
              {[
                'Custom furniture design & fabrication',
                'Interior design consultation',
                'Residential & commercial projects',
                'Exclusive artisan collaborations',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="text-foreground font-light mt-1">•</span>
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
            <Link href="/contact">
              <Button className="bg-foreground text-background hover:bg-muted-foreground transition-colors">
                Request a Consultation
              </Button>
            </Link>
          </div>
          <div className="aspect-square bg-muted rounded-sm overflow-hidden flex items-center justify-center">
            <img
              src="/lux-2.webp"
              alt="Bespoke Design Service"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-accent max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-light mb-8 inline-block border-b-4 border-red-600 pb-1">
            Experience Luxury Redefined
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-12">
            Discover why discerning clients worldwide choose KREADIS for
            timeless Italian furniture.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/products">
              <Button className="bg-foreground text-background hover:bg-muted-foreground transition-colors px-8 py-6 text-base">
                Shop Now
              </Button>
            </Link>
            <Link href="/about">
              <Button
                variant="outline"
                className="border-foreground text-foreground hover:bg-accent px-8 py-6 text-base bg-transparent"
              >
                Our Story
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
