import { Metadata } from 'next'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'
import { MATERIALS } from '@/lib/data/products'

export const metadata: Metadata = {
  title: 'Matériaux | LUSSORIA',
  description:
    'Découvrez les matériaux premium et l\'approvisionnement derrière notre mobilier.',
}

export default function MaterialsPage() {
  // Map materials with available images
  const materialImages = ['/lux-1.webp', '/lux-2.webp', '/lux-3.webp', '/lux-4.webp']

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <img
          src="/lux-5.webp"
          alt="Matériaux LUSSORIA"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 text-center text-white px-4">
          <span className="h-1 w-12 bg-red-600 mb-6 inline-block" />
          <h1 className="text-5xl md:text-7xl font-light mb-6">Nos Matériaux</h1>
          <p className="text-xl md:text-2xl font-light max-w-2xl mx-auto">
            L'excellence commence par la sélection des meilleurs matériaux
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="w-full flex flex-col md:flex-row items-start justify-between mb-16 gap-8">
          <div className="md:w-1/2 w-full flex flex-col items-start">
            <span className="h-1 w-12 bg-red-600 mb-6 inline-block" />
            <h2 className="text-4xl md:text-5xl font-light mb-0 leading-tight">
              Qualité Exceptionnelle
            </h2>
          </div>
          <div className="md:w-1/2 w-full flex items-center justify-end">
            <p className="text-lg text-muted-foreground max-w-xl text-right">
              Nous sélectionnons uniquement les matériaux les plus fins auprès de 
              fournisseurs de confiance en Italie et dans le monde entier.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6 text-lg text-muted-foreground">
            <p>
              Chaque matériau est choisi pour sa qualité, sa durabilité et sa 
              contribution à un design intemporel. Notre engagement envers 
              l'excellence se reflète dans chaque détail de nos créations.
            </p>
            <p>
              Des cuirs tannés végétalement de Toscane aux marbres rares des 
              carrières italiennes, nous travaillons avec les meilleurs artisans 
              et fournisseurs pour garantir une qualité irréprochable.
            </p>
          </div>
          <div className="aspect-video rounded-sm overflow-hidden">
            <img
              src="/lux-6.webp"
              alt="Matériaux premium"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Materials Grid */}
      <section className="border-t border-accent bg-secondary py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="w-full flex flex-col md:flex-row items-start justify-between mb-16 gap-8">
            <div className="md:w-1/2 w-full flex flex-col items-start">
              <span className="h-1 w-12 bg-red-600 mb-6 inline-block" />
              <h2 className="text-4xl md:text-5xl font-light mb-0 leading-tight">
                Matériaux Signature
              </h2>
            </div>
            <div className="md:w-1/2 w-full flex items-center justify-end">
              <p className="text-lg text-muted-foreground max-w-xl text-right">
                Découvrez les matériaux d'exception qui composent nos créations.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {MATERIALS.map((material, idx) => (
              <div key={material.id} className="group">
                <div className="aspect-[4/3] bg-muted mb-8 rounded-sm overflow-hidden">
                  <img
                    src={materialImages[idx % materialImages.length]}
                    alt={material.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h3 className="text-2xl font-light mb-4">{material.name}</h3>
                <p className="text-muted-foreground mb-6">{material.description}</p>

                <div className="space-y-4 mb-8">
                  <div>
                    <h4 className="text-xs font-semibold text-foreground mb-2 uppercase tracking-wide">
                      Provenance
                    </h4>
                    <p className="text-sm text-muted-foreground">{material.sourcing}</p>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold text-foreground mb-2 uppercase tracking-wide">
                      Caractéristiques
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {material.characteristics.map((char) => (
                        <span
                          key={char}
                          className="px-3 py-1 bg-accent text-foreground text-xs rounded-full"
                        >
                          {char}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sustainability Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="w-full flex flex-col md:flex-row items-start justify-between mb-16 gap-8">
          <div className="md:w-1/2 w-full flex flex-col items-start">
            <span className="h-1 w-12 bg-red-600 mb-6 inline-block" />
            <h2 className="text-4xl md:text-5xl font-light mb-0 leading-tight">
              Approvisionnement Responsable
            </h2>
          </div>
          <div className="md:w-1/2 w-full flex items-center justify-end">
            <p className="text-lg text-muted-foreground max-w-xl text-right">
              Notre engagement envers la durabilité guide chaque décision.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            {
              title: 'Partenariats Éthiques',
              description:
                'Nous maintenons des relations à long terme avec des fournisseurs qui partagent notre engagement envers la qualité et la responsabilité environnementale.',
              image: '/lux-7.webp',
            },
            {
              title: 'Qualité Avant Tout',
              description:
                'Chaque matériau est sélectionné à la main pour garantir qu\'il répond à nos normes exigeantes en matière de durabilité, d\'esthétique et de performance.',
              image: '/lux-8.webp',
            },
            {
              title: 'Certifications Durables',
              description:
                'Tous les produits en bois portent des certifications tierces garantissant une foresterie responsable et des pratiques de récolte durables.',
              image: '/kitchen.webp',
            },
          ].map((item) => (
            <div key={item.title} className="group">
              <div className="aspect-square rounded-sm overflow-hidden mb-6">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h4 className="text-xl font-medium mb-4">{item.title}</h4>
              <p className="text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Craftsmanship Process */}
      <section className="border-t border-accent bg-secondary py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1 aspect-[4/5] rounded-sm overflow-hidden">
              <img
                src="/floor-1.webp"
                alt="Artisanat"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="order-1 lg:order-2">
              <span className="h-1 w-12 bg-red-600 mb-6 inline-block" />
              <h2 className="text-4xl md:text-5xl font-light mb-6">
                L'Art de la Transformation
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                Nos maîtres artisans transforment ces matériaux d'exception en 
                œuvres d'art fonctionnelles. Chaque pièce est le fruit d'heures 
                de travail méticuleux et d'un savoir-faire transmis de génération 
                en génération.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  'Techniques artisanales traditionnelles',
                  'Finitions à la main par des experts',
                  'Contrôle qualité rigoureux',
                  'Attention aux moindres détails',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="text-red-600 font-light mt-1">•</span>
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
              <Link href="/about">
                <Button className="bg-foreground text-background hover:bg-muted-foreground transition-colors">
                  Notre Histoire <ArrowRight className="ml-2" size={16} />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-light mb-8 inline-block border-b-4 border-red-600 pb-1">
            Découvrez Nos Créations
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-12">
            Explorez comment ces matériaux exceptionnels prennent vie dans notre 
            collection de mobilier de luxe.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/products">
              <Button className="bg-foreground text-background hover:bg-muted-foreground transition-colors px-8 py-6 text-base">
                Voir les Produits <ArrowRight className="ml-2" size={16} />
              </Button>
            </Link>
            <Link href="/collections">
              <Button
                variant="outline"
                className="border-foreground text-foreground hover:bg-accent px-8 py-6 text-base bg-transparent"
              >
                Explorer les Collections
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
