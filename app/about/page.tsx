import { Metadata } from 'next'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'À Propos | LUSSORIA',
  description:
    'Découvrez LUSSORIA et notre engagement envers le design de mobilier italien de luxe.',
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <img
          src="/lux-1.webp"
          alt="LUSSORIA Atelier"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 text-center text-white px-4">
          <span className="h-1 w-12 bg-red-600 mb-6 inline-block" />
          <h1 className="text-5xl md:text-7xl font-light mb-6">Notre Histoire</h1>
          <p className="text-xl md:text-2xl font-light max-w-2xl mx-auto">
            L'excellence artisanale italienne depuis 2010
          </p>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="w-full flex flex-col md:flex-row items-start justify-between mb-16 gap-8">
          <div className="md:w-1/2 w-full flex flex-col items-start">
            <span className="h-1 w-12 bg-red-600 mb-6 inline-block" />
            <h2 className="text-4xl md:text-5xl font-light mb-0 leading-tight">L'Art du Mobilier Italien</h2>
          </div>
          <div className="md:w-1/2 w-full flex items-center justify-end">
            <p className="text-lg text-muted-foreground max-w-xl text-right">
              LUSSORIA incarne la fusion parfaite entre l'artisanat traditionnel italien et le design contemporain minimaliste.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6 text-lg text-muted-foreground">
            <p>
              LUSSORIA a été fondée avec une vision singulière : créer un mobilier 
              d'exception qui célèbre l'héritage de l'artisanat italien tout en 
              embrassant un design contemporain minimaliste.
            </p>
            <p>
              Chaque pièce de notre collection est le fruit d'une collaboration 
              méticuleuse entre maîtres artisans et designers visionnaires, 
              garantissant que chaque détail reflète notre engagement envers l'excellence.
            </p>
            <p>
              Nous croyons que le luxe ne réside pas dans l'excès, mais plutôt 
              dans l'utilisation intelligente de matériaux premium, une construction 
              impeccable et un design intemporel qui transcende les tendances.
            </p>
          </div>
          <div className="aspect-square rounded-sm overflow-hidden">
            <img
              src="/lux-2.webp"
              alt="Artisanat LUSSORIA"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-secondary py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: '15+', label: "Années d'Excellence" },
              { number: '50+', label: 'Partenaires Artisans' },
              { number: '200+', label: 'Collections Design' },
              { number: '10K+', label: 'Clients Satisfaits' },
            ].map((stat) => (
              <div key={stat.label} className="p-8">
                <p className="text-5xl md:text-6xl font-light text-foreground mb-4">
                  {stat.number}
                </p>
                <p className="text-sm text-muted-foreground uppercase tracking-wide">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="w-full flex flex-col md:flex-row items-start justify-between mb-16 gap-8">
          <div className="md:w-1/2 w-full flex flex-col items-start">
            <span className="h-1 w-12 bg-red-600 mb-6 inline-block" />
            <h2 className="text-4xl md:text-5xl font-light mb-0 leading-tight">Nos Valeurs</h2>
          </div>
          <div className="md:w-1/2 w-full flex items-center justify-end">
            <p className="text-lg text-muted-foreground max-w-xl text-right">
              Les principes fondamentaux qui guident chaque création et décision.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {[
            {
              title: 'Artisanat',
              description: "Nous célébrons l'art de la création, honorant les techniques traditionnelles avec une innovation contemporaine.",
              image: '/lux-3.webp',
            },
            {
              title: 'Durabilité',
              description: "L'approvisionnement responsable et la gestion environnementale guident chaque décision que nous prenons.",
              image: '/lux-4.webp',
            },
            {
              title: 'Minimalisme',
              description: 'Nous croyons que moins est plus. Lignes épurées, matériaux premium, formes intemporelles.',
              image: '/lux-5.webp',
            },
            {
              title: 'Authenticité',
              description: "Chaque pièce raconte l'histoire du patrimoine italien, du savoir-faire artisanal et de l'intégrité du design.",
              image: '/lux-6.webp',
            },
          ].map((value) => (
            <div key={value.title} className="group">
              <div className="aspect-square rounded-sm overflow-hidden mb-6">
                <img
                  src={value.image}
                  alt={value.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="text-xl font-medium mb-3">{value.title}</h3>
              <p className="text-sm text-muted-foreground">{value.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section className="border-t border-accent bg-secondary py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="w-full flex flex-col md:flex-row items-start justify-between mb-16 gap-8">
            <div className="md:w-1/2 w-full flex flex-col items-start">
              <span className="h-1 w-12 bg-red-600 mb-6 inline-block" />
              <h2 className="text-4xl md:text-5xl font-light mb-0 leading-tight">Notre Processus</h2>
            </div>
            <div className="md:w-1/2 w-full flex items-center justify-end">
              <p className="text-lg text-muted-foreground max-w-xl text-right">
                De la conception à la livraison, chaque étape est soigneusement orchestrée.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                step: '01',
                title: 'Conception',
                description: 'Nos designers créent des ébauches et des rendus 3D, travaillant étroitement avec vous pour capturer votre vision.',
              },
              {
                step: '02',
                title: 'Fabrication',
                description: 'Les maîtres artisans façonnent chaque pièce à la main dans nos ateliers italiens, utilisant des techniques ancestrales.',
              },
              {
                step: '03',
                title: 'Livraison',
                description: 'Installation en gants blancs et service personnalisé assurent une expérience parfaite du début à la fin.',
              },
            ].map((process) => (
              <div key={process.step} className="relative">
                <span className="text-8xl font-light text-accent/50 absolute -top-4 -left-2">{process.step}</span>
                <div className="pt-16">
                  <h3 className="text-2xl font-light mb-4">{process.title}</h3>
                  <p className="text-muted-foreground">{process.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="w-full flex flex-col md:flex-row items-start justify-between mb-16 gap-8">
          <div className="md:w-1/2 w-full flex flex-col items-start">
            <span className="h-1 w-12 bg-red-600 mb-6 inline-block" />
            <h2 className="text-4xl md:text-5xl font-light mb-0 leading-tight">Notre Équipe</h2>
          </div>
          <div className="md:w-1/2 w-full flex items-center justify-end">
            <p className="text-lg text-muted-foreground max-w-xl text-right">
              Des experts passionnés dédiés à l'excellence et à l'innovation.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            {
              name: 'Marco Bellini',
              role: 'Directeur Créatif',
              image: '/lux-7.webp',
            },
            {
              name: 'Sofia Rossi',
              role: 'Chef Designer',
              image: '/lux-8.webp',
            },
            {
              name: 'Alessandro Conti',
              role: 'Maître Artisan',
              image: '/lux-1.webp',
            },
          ].map((member) => (
            <div key={member.name} className="group">
              <div className="aspect-square rounded-sm overflow-hidden mb-6 bg-muted">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:opacity-80 transition-opacity"
                />
              </div>
              <h3 className="text-xl font-light mb-1">{member.name}</h3>
              <p className="text-sm text-muted-foreground">{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-accent max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-light mb-8 inline-block border-b-4 border-red-600 pb-1">
            Créons Ensemble
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-12">
            Découvrez comment notre équipe peut transformer votre vision en réalité avec un mobilier sur mesure d'exception.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button className="bg-foreground text-background hover:bg-muted-foreground transition-colors px-8 py-6 text-base">
                Nous Contacter <ArrowRight className="ml-2" size={16} />
              </Button>
            </Link>
            <Link href="/projects">
              <Button
                variant="outline"
                className="border-foreground text-foreground hover:bg-accent px-8 py-6 text-base bg-transparent"
              >
                Voir Nos Projets
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
