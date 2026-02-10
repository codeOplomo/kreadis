import { Metadata } from 'next'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight, Filter, Grid3X3, LayoutGrid } from 'lucide-react'
import { PRODUCTS, CATEGORIES } from '@/lib/data/products'

export const metadata: Metadata = {
  title: 'Produits | LUSSORIA',
  description:
    'Explorez notre collection complète de mobilier italien de luxe.',
}

export default function ProductsPage() {
  // Map products with available images
  const productImages = [
    '/lux-1.webp',
    '/lux-2.webp',
    '/lux-3.webp',
    '/lux-4.webp',
    '/lux-5.webp',
    '/lux-6.webp',
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-[40vh] flex items-center justify-center overflow-hidden">
        <img
          src="/lux-7.webp"
          alt="Produits LUSSORIA"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 text-center text-white px-4">
          <span className="h-1 w-12 bg-red-600 mb-6 inline-block" />
          <h1 className="text-5xl md:text-7xl font-light mb-6">Nos Produits</h1>
          <p className="text-xl md:text-2xl font-light max-w-2xl mx-auto">
            {PRODUCTS.length}+ pièces d'exception
          </p>
        </div>
      </section>

      {/* Categories Navigation */}
      <section className="border-b border-accent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-4">
              <Button
                variant="outline"
                className="border-foreground text-foreground hover:bg-accent bg-transparent"
              >
                Tous
              </Button>
              {CATEGORIES.map((category) => (
                <Button
                  key={category.id}
                  variant="ghost"
                  className="text-muted-foreground hover:text-foreground hover:bg-accent"
                >
                  {category.name}
                </Button>
              ))}
            </div>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" className="text-muted-foreground">
                <Filter size={20} />
              </Button>
              <Button variant="ghost" size="icon" className="text-foreground">
                <Grid3X3 size={20} />
              </Button>
              <Button variant="ghost" size="icon" className="text-muted-foreground">
                <LayoutGrid size={20} />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="w-full flex flex-col md:flex-row items-start justify-between gap-8">
          <div className="md:w-1/2 w-full flex flex-col items-start">
            <span className="h-1 w-12 bg-red-600 mb-6 inline-block" />
            <h2 className="text-4xl md:text-5xl font-light mb-0 leading-tight">
              Collection Complète
            </h2>
          </div>
          <div className="md:w-1/2 w-full flex items-center justify-end">
            <p className="text-lg text-muted-foreground max-w-xl text-right">
              Découvrez notre gamme complète de mobilier italien de luxe, 
              alliant design minimaliste et artisanat d'excellence.
            </p>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRODUCTS.map((product, idx) => (
            <Link key={product.id} href={`/products/${product.slug}`}>
              <div className="group cursor-pointer">
                <div className="aspect-square bg-muted mb-6 rounded-sm overflow-hidden relative">
                  <img
                    src={productImages[idx % productImages.length]}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {product.isNew && (
                    <span className="absolute top-4 left-4 px-3 py-1 bg-red-600 text-white text-xs font-medium">
                      Nouveau
                    </span>
                  )}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wide">
                    {product.category}
                  </p>
                  <h3 className="text-xl font-light mb-2 group-hover:text-muted-foreground transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    {product.shortDescription}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-light">
                      {product.price.toLocaleString('fr-FR')} €
                    </span>
                    <span className="text-sm font-medium inline-flex items-center group-hover:gap-2 transition-all text-muted-foreground group-hover:text-foreground">
                      Voir <ArrowRight size={14} className="ml-1" />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Categories */}
      <section className="border-t border-accent bg-secondary py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="w-full flex flex-col md:flex-row items-start justify-between mb-16 gap-8">
            <div className="md:w-1/2 w-full flex flex-col items-start">
              <span className="h-1 w-12 bg-red-600 mb-6 inline-block" />
              <h2 className="text-4xl md:text-5xl font-light mb-0 leading-tight">
                Explorer par Catégorie
              </h2>
            </div>
            <div className="md:w-1/2 w-full flex items-center justify-end">
              <p className="text-lg text-muted-foreground max-w-xl text-right">
                Parcourez nos collections organisées par type de mobilier.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {CATEGORIES.map((category, idx) => {
              const categoryImages = ['/lux-8.webp', '/kitchen.webp', '/floor-1.webp', '/kitchen-2.webp']
              return (
                <Link key={category.id} href={`/products?category=${category.slug}`}>
                  <div className="group cursor-pointer">
                    <div className="aspect-square bg-muted mb-4 rounded-sm overflow-hidden">
                      <img
                        src={categoryImages[idx % categoryImages.length]}
                        alt={category.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <h4 className="text-lg font-medium mb-1">{category.name}</h4>
                    <p className="text-sm text-muted-foreground">{category.description}</p>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Bespoke CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="h-1 w-12 bg-red-600 mb-6 inline-block" />
            <h2 className="text-4xl md:text-5xl font-light mb-6">
              Création Sur Mesure
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              Vous ne trouvez pas exactement ce que vous cherchez? Notre service 
              de création sur mesure vous permet de concevoir la pièce parfaite 
              pour votre espace.
            </p>
            <ul className="space-y-4 mb-8">
              {[
                'Design personnalisé selon vos spécifications',
                'Choix des matériaux et finitions',
                'Dimensions adaptées à votre espace',
                'Accompagnement par nos designers experts',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="text-red-600 font-light mt-1">•</span>
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
            <Link href="/contact">
              <Button className="bg-foreground text-background hover:bg-muted-foreground transition-colors">
                Demander un Devis <ArrowRight className="ml-2" size={16} />
              </Button>
            </Link>
          </div>
          <div className="aspect-square rounded-sm overflow-hidden">
            <img
              src="/floor-3.jpeg"
              alt="Création sur mesure"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Newsletter/CTA */}
      <section className="border-t border-accent max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-light mb-8 inline-block border-b-4 border-red-600 pb-1">
            Restez Inspiré
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-12">
            Inscrivez-vous à notre newsletter pour découvrir nos nouvelles créations 
            et recevoir des inspirations design exclusives.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Votre email"
              className="flex-1 px-4 py-3 border border-accent bg-transparent rounded-sm focus:outline-none focus:border-foreground"
            />
            <Button className="bg-foreground text-background hover:bg-muted-foreground transition-colors px-8">
              S'inscrire
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
