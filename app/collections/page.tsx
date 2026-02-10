import { Metadata } from 'next'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'
import { COLLECTIONS } from '@/lib/data/products'

export const metadata: Metadata = {
  title: 'Collections | LUSSORIA',
  description:
    'Explorez nos collections soigneusement sélectionnées de mobilier italien de luxe.',
}

export default function CollectionsPage() {
  // Extended collections data with images
  const collectionsWithImages = [
    {
      ...COLLECTIONS[0],
      image: '/lux-1.webp',
      featured: true,
    },
    {
      ...COLLECTIONS[1],
      image: '/lux-2.webp',
      featured: false,
    },
    {
      ...COLLECTIONS[2],
      image: '/lux-3.webp',
      featured: false,
    },
    {
      ...COLLECTIONS[3],
      image: '/lux-4.webp',
      featured: true,
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <img
          src="/lux-5.webp"
          alt="Collections LUSSORIA"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 text-center text-white px-4">
          <span className="h-1 w-12 bg-red-600 mb-6 inline-block" />
          <h1 className="text-5xl md:text-7xl font-light mb-6">Nos Collections</h1>
          <p className="text-xl md:text-2xl font-light max-w-2xl mx-auto">
            Des créations uniques célébrant l'artisanat italien
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="w-full flex flex-col md:flex-row items-start justify-between mb-16 gap-8">
          <div className="md:w-1/2 w-full flex flex-col items-start">
            <span className="h-1 w-12 bg-red-600 mb-6 inline-block" />
            <h2 className="text-4xl md:text-5xl font-light mb-0 leading-tight">L'Excellence du Design</h2>
          </div>
          <div className="md:w-1/2 w-full flex items-center justify-end">
            <p className="text-lg text-muted-foreground max-w-xl text-right">
              Chaque collection représente une philosophie distincte et une approche esthétique unique du luxe contemporain.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Collection - Large */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <Link href={`/collections/${collectionsWithImages[0].slug}`}>
          <div className="group cursor-pointer relative overflow-hidden rounded-sm">
            <div className="aspect-[21/9] bg-muted">
              <img
                src={collectionsWithImages[0].image}
                alt={collectionsWithImages[0].name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 text-white">
              <p className="text-sm font-medium mb-2 uppercase tracking-wide opacity-80">
                Collection Vedette • {collectionsWithImages[0].productCount} Pièces
              </p>
              <h3 className="text-3xl md:text-5xl font-light mb-4">{collectionsWithImages[0].name}</h3>
              <p className="text-lg opacity-90 max-w-xl mb-6">{collectionsWithImages[0].description}</p>
              <span className="inline-flex items-center text-sm font-medium group-hover:gap-3 transition-all">
                Explorer la Collection <ArrowRight size={16} className="ml-2" />
              </span>
            </div>
          </div>
        </Link>
      </section>

      {/* Collections Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {collectionsWithImages.slice(1).map((collection, idx) => (
            <Link key={collection.id} href={`/collections/${collection.slug}`}>
              <div className="group cursor-pointer">
                <div className="aspect-[4/5] bg-muted mb-6 rounded-sm overflow-hidden relative">
                  <img
                    src={collection.image}
                    alt={collection.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                </div>
                <p className="text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wide">
                  {collection.productCount} Pièces
                </p>
                <h3 className="text-2xl font-light mb-2 group-hover:text-muted-foreground transition-colors">
                  {collection.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">{collection.theme}</p>
                <span className="text-sm font-medium inline-flex items-center group-hover:gap-2 transition-all">
                  Découvrir <ArrowRight size={14} className="ml-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Collection Categories */}
      <section className="border-t border-accent bg-secondary py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="w-full flex flex-col md:flex-row items-start justify-between mb-16 gap-8">
            <div className="md:w-1/2 w-full flex flex-col items-start">
              <span className="h-1 w-12 bg-red-600 mb-6 inline-block" />
              <h2 className="text-4xl md:text-5xl font-light mb-0 leading-tight">Par Catégorie</h2>
            </div>
            <div className="md:w-1/2 w-full flex items-center justify-end">
              <p className="text-lg text-muted-foreground max-w-xl text-right">
                Trouvez exactement ce que vous cherchez par type de mobilier.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { name: 'Assises', count: '45+', image: '/lux-6.webp', link: '/products?category=seating' },
              { name: 'Tables', count: '32+', image: '/lux-7.webp', link: '/products?category=tables' },
              { name: 'Rangement', count: '28+', image: '/lux-8.webp', link: '/products?category=storage' },
              { name: 'Éclairage', count: '20+', image: '/kitchen.webp', link: '/products?category=lighting' },
            ].map((category) => (
              <Link key={category.name} href={category.link}>
                <div className="group cursor-pointer text-center">
                  <div className="aspect-square bg-muted mb-4 rounded-sm overflow-hidden">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <h4 className="text-lg font-medium mb-1">{category.name}</h4>
                  <p className="text-sm text-muted-foreground">{category.count} produits</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Designer Spotlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="aspect-[4/5] rounded-sm overflow-hidden">
            <img
              src="/floor-1.webp"
              alt="Designer en collaboration"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <span className="h-1 w-12 bg-red-600 mb-6 inline-block" />
            <h2 className="text-4xl md:text-5xl font-light mb-6">
              Collaborations Exclusives
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              LUSSORIA collabore avec des designers de renommée mondiale pour créer 
              des pièces exclusives qui repoussent les limites du design contemporain.
            </p>
            <p className="text-lg text-muted-foreground mb-8">
              Chaque collaboration apporte une perspective unique, fusionnant 
              l'excellence artisanale italienne avec des visions créatives audacieuses.
            </p>
            <Link href="/about">
              <Button className="bg-foreground text-background hover:bg-muted-foreground transition-colors">
                En Savoir Plus <ArrowRight className="ml-2" size={16} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-accent max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-light mb-8 inline-block border-b-4 border-red-600 pb-1">
            Trouvez Votre Style
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-12">
            Explorez notre catalogue complet et découvrez la pièce parfaite pour votre intérieur.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/products">
              <Button className="bg-foreground text-background hover:bg-muted-foreground transition-colors px-8 py-6 text-base">
                Voir Tous les Produits <ArrowRight className="ml-2" size={16} />
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                variant="outline"
                className="border-foreground text-foreground hover:bg-accent px-8 py-6 text-base bg-transparent"
              >
                Demander un Devis
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
