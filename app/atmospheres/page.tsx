import { Metadata } from 'next'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight, Play } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Atmosphères | LUSSORIA',
  description:
    'Inspirations de design intérieur et ambiances raffinées mettant en valeur nos collections.',
}

const ATMOSPHERES = [
  {
    id: 1,
    title: 'Salon Contemporain',
    theme: 'Minimalisme Élégant',
    description: 'Un espace de vie épuré où le confort rencontre la sophistication moderne.',
    image: '/lux-1.webp',
    featured: true,
    pieces: ['Canapé Eleganza', 'Table Terra', 'Lampe Lume'],
  },
  {
    id: 2,
    title: 'Suite Parentale',
    theme: 'Luxe Intime',
    description: 'Une chambre qui invite au repos avec des textures douces et des tons apaisants.',
    image: '/lux-2.webp',
    featured: false,
    pieces: ['Lit Aria', 'Tables de Chevet Luna', 'Armoire Stella'],
  },
  {
    id: 3,
    title: 'Salle à Manger Formelle',
    theme: 'Réception Raffinée',
    description: 'Un espace de réception qui impressionne par son élégance intemporelle.',
    image: '/lux-3.webp',
    featured: true,
    pieces: ['Table Verso', 'Chaises Milano', 'Buffet Stars'],
  },
  {
    id: 4,
    title: 'Bureau Exécutif',
    theme: 'Productivité Luxueuse',
    description: 'Un espace de travail qui inspire la créativité et la concentration.',
    image: '/lux-4.webp',
    featured: false,
    pieces: ['Bureau Direttore', 'Fauteuil Presidente', 'Bibliothèque Sapienza'],
  },
  {
    id: 5,
    title: 'Terrasse Méditerranéenne',
    theme: 'Vie en Plein Air',
    description: 'Un paradis extérieur mariant confort intérieur et beauté naturelle.',
    image: '/lux-5.webp',
    featured: false,
    pieces: ['Canapé Outdoor', 'Table Basse Jardin', 'Parasol Design'],
  },
  {
    id: 6,
    title: 'Cuisine Gourmet',
    theme: 'Art Culinaire',
    description: 'Une cuisine de chef alliant fonctionnalité professionnelle et esthétique raffinée.',
    image: '/kitchen.webp',
    featured: true,
    pieces: ['Îlot Central', 'Tabourets Alta', 'Rangements Modulo'],
  },
]

export default function AtmospheresPage() {
  const featuredAtmospheres = ATMOSPHERES.filter((a) => a.featured)
  const galleryAtmospheres = ATMOSPHERES.filter((a) => !a.featured)

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <img
          src="/lux-6.webp"
          alt="Atmosphères LUSSORIA"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 text-center text-white px-4">
          <span className="h-1 w-12 bg-red-600 mb-6 inline-block" />
          <h1 className="text-5xl md:text-7xl font-light mb-6">Atmosphères</h1>
          <p className="text-xl md:text-2xl font-light max-w-2xl mx-auto mb-8">
            Laissez-vous inspirer par des ambiances uniques et raffinées
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="w-full flex flex-col md:flex-row items-start justify-between mb-16 gap-8">
          <div className="md:w-1/2 w-full flex flex-col items-start">
            <span className="h-1 w-12 bg-red-600 mb-6 inline-block" />
            <h2 className="text-4xl md:text-5xl font-light mb-0 leading-tight">
              L'Art de Vivre
            </h2>
          </div>
          <div className="md:w-1/2 w-full flex items-center justify-end">
            <p className="text-lg text-muted-foreground max-w-xl text-right">
              Découvrez comment nos créations s'intègrent harmonieusement dans 
              des espaces de vie soigneusement composés pour inspirer et émerveiller.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Atmospheres - Large */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="space-y-24">
          {featuredAtmospheres.map((atmosphere, idx) => (
            <div
              key={atmosphere.id}
              className="group cursor-pointer"
            >
              <div
                className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${
                  idx % 2 === 1 ? '' : ''
                }`}
              >
                <div className={`lg:col-span-8 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="aspect-[16/10] rounded-sm overflow-hidden relative">
                    <img
                      src={atmosphere.image}
                      alt={atmosphere.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                  </div>
                </div>
                <div className={`lg:col-span-4 ${idx % 2 === 1 ? 'lg:order-1 lg:text-right' : ''}`}>
                  <p className="text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wide">
                    {atmosphere.theme}
                  </p>
                  <h3 className="text-3xl md:text-4xl font-light mb-4">{atmosphere.title}</h3>
                  <p className="text-muted-foreground mb-6">{atmosphere.description}</p>
                  <div className="mb-6">
                    <p className="text-xs font-semibold text-foreground mb-3 uppercase tracking-wide">
                      Pièces Présentées
                    </p>
                    <div className={`flex flex-wrap gap-2 ${idx % 2 === 1 ? 'lg:justify-end' : ''}`}>
                      {atmosphere.pieces.map((piece) => (
                        <span
                          key={piece}
                          className="px-3 py-1 bg-accent text-foreground text-xs rounded-full"
                        >
                          {piece}
                        </span>
                      ))}
                    </div>
                  </div>
                  <span className={`text-sm font-medium inline-flex items-center group-hover:gap-2 transition-all ${idx % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                    Explorer <ArrowRight size={14} className={idx % 2 === 1 ? 'mr-1 lg:rotate-180' : 'ml-1'} />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="border-t border-accent bg-secondary py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="w-full flex flex-col md:flex-row items-start justify-between mb-16 gap-8">
            <div className="md:w-1/2 w-full flex flex-col items-start">
              <span className="h-1 w-12 bg-red-600 mb-6 inline-block" />
              <h2 className="text-4xl md:text-5xl font-light mb-0 leading-tight">
                Galerie d'Inspirations
              </h2>
            </div>
            <div className="md:w-1/2 w-full flex items-center justify-end">
              <p className="text-lg text-muted-foreground max-w-xl text-right">
                Explorez notre collection d'ambiances pour trouver l'inspiration.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {galleryAtmospheres.map((atmosphere) => (
              <div key={atmosphere.id} className="group cursor-pointer">
                <div className="aspect-[4/5] bg-muted mb-6 rounded-sm overflow-hidden relative">
                  <img
                    src={atmosphere.image}
                    alt={atmosphere.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-full group-hover:translate-y-0 transition-transform">
                    <p className="text-sm">{atmosphere.description}</p>
                  </div>
                </div>
                <p className="text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wide">
                  {atmosphere.theme}
                </p>
                <h3 className="text-xl font-light mb-2 group-hover:text-muted-foreground transition-colors">
                  {atmosphere.title}
                </h3>
                <span className="text-sm font-medium inline-flex items-center group-hover:gap-2 transition-all">
                  Voir Plus <ArrowRight size={14} className="ml-1" />
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="w-full flex flex-col md:flex-row items-start justify-between mb-16 gap-8">
          <div className="md:w-1/2 w-full flex flex-col items-start">
            <span className="h-1 w-12 bg-red-600 mb-6 inline-block" />
            <h2 className="text-4xl md:text-5xl font-light mb-0 leading-tight">
              Ambiance en Mouvement
            </h2>
          </div>
          <div className="md:w-1/2 w-full flex items-center justify-end">
            <p className="text-lg text-muted-foreground max-w-xl text-right">
              Vivez l'expérience LUSSORIA à travers nos vidéos immersives.
            </p>
          </div>
        </div>

        <div className="w-full aspect-video bg-black rounded-lg overflow-hidden shadow-lg relative group">
          <iframe
            width="100%"
            height="100%"
            src="https://www.youtube.com/embed/2D1HVDabYNQ?autoplay=0&mute=1"
            title="Vidéo d'ambiance de mobilier de luxe"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="w-full h-full object-cover"
          />
        </div>
        <div className="mt-8 text-center">
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Découvrez l'élégance intemporelle et la chaleur de nos créations, 
            conçues pour sublimer chaque intérieur avec raffinement.
          </p>
        </div>
      </section>

      {/* Room Types */}
      <section className="border-t border-accent bg-secondary py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="w-full flex flex-col md:flex-row items-start justify-between mb-16 gap-8">
            <div className="md:w-1/2 w-full flex flex-col items-start">
              <span className="h-1 w-12 bg-red-600 mb-6 inline-block" />
              <h2 className="text-4xl md:text-5xl font-light mb-0 leading-tight">
                Par Type d'Espace
              </h2>
            </div>
            <div className="md:w-1/2 w-full flex items-center justify-end">
              <p className="text-lg text-muted-foreground max-w-xl text-right">
                Trouvez l'inspiration adaptée à chaque pièce de votre intérieur.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { name: 'Salon', count: '24', image: '/lux-7.webp' },
              { name: 'Chambre', count: '18', image: '/lux-8.webp' },
              { name: 'Salle à Manger', count: '15', image: '/floor-1.webp' },
              { name: 'Bureau', count: '12', image: '/kitchen-2.webp' },
            ].map((room) => (
              <div key={room.name} className="group cursor-pointer text-center">
                <div className="aspect-square bg-muted mb-4 rounded-sm overflow-hidden">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h4 className="text-lg font-medium mb-1">{room.name}</h4>
                <p className="text-sm text-muted-foreground">{room.count} inspirations</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-light mb-8 inline-block border-b-4 border-red-600 pb-1">
            Créez Votre Atmosphère
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-12">
            Nos designers sont prêts à vous aider à créer l'ambiance parfaite 
            pour votre espace, adaptée à votre style de vie.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button className="bg-foreground text-background hover:bg-muted-foreground transition-colors px-8 py-6 text-base">
                Consultation Gratuite <ArrowRight className="ml-2" size={16} />
              </Button>
            </Link>
            <Link href="/products">
              <Button
                variant="outline"
                className="border-foreground text-foreground hover:bg-accent px-8 py-6 text-base bg-transparent"
              >
                Voir les Produits
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
