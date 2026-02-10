import { Metadata } from 'next'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight, MapPin, Calendar, Building2 } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Projets | LUSSORIA',
  description:
    'Découvrez nos projets de mobilier sur mesure et installations design.',
}

const PROJECTS = [
  {
    id: 1,
    title: 'Résidence Privée Milano',
    location: 'Milan, Italie',
    year: '2025',
    type: 'Résidentiel',
    description: 'Aménagement complet d\'un appartement de 300m² avec mobilier sur mesure en noyer et cuir italien.',
    image: '/lux-1.webp',
    featured: true,
  },
  {
    id: 2,
    title: 'Hôtel Le Marais',
    location: 'Paris, France',
    year: '2024',
    type: 'Hôtellerie',
    description: 'Création de 45 suites avec une collection exclusive de mobilier contemporain.',
    image: '/lux-2.webp',
    featured: false,
  },
  {
    id: 3,
    title: 'Villa Côte d\'Azur',
    location: 'Nice, France',
    year: '2024',
    type: 'Résidentiel',
    description: 'Villa méditerranéenne équipée de pièces artisanales en marbre de Carrare.',
    image: '/lux-3.webp',
    featured: true,
  },
  {
    id: 4,
    title: 'Bureau Exécutif Geneva',
    location: 'Genève, Suisse',
    year: '2024',
    type: 'Commercial',
    description: 'Espace de direction luxueux avec bureau et bibliothèque sur mesure.',
    image: '/lux-4.webp',
    featured: false,
  },
  {
    id: 5,
    title: 'Penthouse Manhattan',
    location: 'New York, USA',
    year: '2023',
    type: 'Résidentiel',
    description: 'Duplex avec vue sur Central Park, meublé entièrement sur mesure.',
    image: '/lux-5.webp',
    featured: true,
  },
  {
    id: 6,
    title: 'Restaurant Étoilé Brussels',
    location: 'Bruxelles, Belgique',
    year: '2023',
    type: 'Restauration',
    description: 'Mobilier exclusif pour un restaurant gastronomique étoilé Michelin.',
    image: '/lux-6.webp',
    featured: false,
  },
]

export default function ProjectsPage() {
  const featuredProjects = PROJECTS.filter((p) => p.featured)
  const otherProjects = PROJECTS.filter((p) => !p.featured)

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <img
          src="/lux-7.webp"
          alt="Projets LUSSORIA"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center text-white px-4">
          <span className="h-1 w-12 bg-red-600 mb-6 inline-block" />
          <h1 className="text-5xl md:text-7xl font-light mb-6">Nos Projets</h1>
          <p className="text-xl md:text-2xl font-light max-w-2xl mx-auto">
            Des créations sur mesure pour des clients d'exception
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="w-full flex flex-col md:flex-row items-start justify-between mb-16 gap-8">
          <div className="md:w-1/2 w-full flex flex-col items-start">
            <span className="h-1 w-12 bg-red-600 mb-6 inline-block" />
            <h2 className="text-4xl md:text-5xl font-light mb-0 leading-tight">
              Réalisations d'Exception
            </h2>
          </div>
          <div className="md:w-1/2 w-full flex items-center justify-end">
            <p className="text-lg text-muted-foreground max-w-xl text-right">
              Des résidences privées aux hôtels de luxe, découvrez comment nous 
              transformons les espaces avec un mobilier sur mesure unique.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center mb-16">
          {[
            { number: '150+', label: 'Projets Réalisés' },
            { number: '25', label: 'Pays' },
            { number: '98%', label: 'Clients Satisfaits' },
            { number: '15', label: 'Prix Design' },
          ].map((stat) => (
            <div key={stat.label} className="p-6 border border-accent rounded-sm">
              <p className="text-4xl md:text-5xl font-light text-foreground mb-2">
                {stat.number}
              </p>
              <p className="text-sm text-muted-foreground uppercase tracking-wide">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Projects */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="space-y-24">
          {featuredProjects.map((project, idx) => (
            <div
              key={project.id}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                idx % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              <div className={idx % 2 === 1 ? 'lg:order-2' : ''}>
                <div className="aspect-[4/3] rounded-sm overflow-hidden group">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
              <div className={idx % 2 === 1 ? 'lg:order-1' : ''}>
                <div className="flex flex-wrap gap-4 mb-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <MapPin size={14} /> {project.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar size={14} /> {project.year}
                  </span>
                  <span className="flex items-center gap-1">
                    <Building2 size={14} /> {project.type}
                  </span>
                </div>
                <h3 className="text-3xl md:text-4xl font-light mb-4">{project.title}</h3>
                <p className="text-lg text-muted-foreground mb-6">{project.description}</p>
                <Button
                  variant="outline"
                  className="border-foreground text-foreground hover:bg-accent bg-transparent"
                >
                  Voir le Projet <ArrowRight className="ml-2" size={16} />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects Grid */}
      <section className="border-t border-accent bg-secondary py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="w-full flex flex-col md:flex-row items-start justify-between mb-16 gap-8">
            <div className="md:w-1/2 w-full flex flex-col items-start">
              <span className="h-1 w-12 bg-red-600 mb-6 inline-block" />
              <h2 className="text-4xl md:text-5xl font-light mb-0 leading-tight">
                Autres Réalisations
              </h2>
            </div>
            <div className="md:w-1/2 w-full flex items-center justify-end">
              <p className="text-lg text-muted-foreground max-w-xl text-right">
                Explorez notre portfolio complet de projets à travers le monde.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {otherProjects.map((project) => (
              <div key={project.id} className="group cursor-pointer">
                <div className="aspect-[4/3] bg-muted mb-6 rounded-sm overflow-hidden relative">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                </div>
                <div className="flex flex-wrap gap-3 mb-2 text-xs text-muted-foreground">
                  <span>{project.location}</span>
                  <span>•</span>
                  <span>{project.year}</span>
                </div>
                <h3 className="text-xl font-light mb-2 group-hover:text-muted-foreground transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">{project.type}</p>
                <span className="text-sm font-medium inline-flex items-center group-hover:gap-2 transition-all">
                  Découvrir <ArrowRight size={14} className="ml-1" />
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="w-full flex flex-col md:flex-row items-start justify-between mb-16 gap-8">
          <div className="md:w-1/2 w-full flex flex-col items-start">
            <span className="h-1 w-12 bg-red-600 mb-6 inline-block" />
            <h2 className="text-4xl md:text-5xl font-light mb-0 leading-tight">
              Notre Approche
            </h2>
          </div>
          <div className="md:w-1/2 w-full flex items-center justify-end">
            <p className="text-lg text-muted-foreground max-w-xl text-right">
              Un processus collaboratif du concept à la réalisation.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            {
              step: '01',
              title: 'Consultation',
              description: 'Nous analysons vos besoins, votre espace et votre vision esthétique.',
            },
            {
              step: '02',
              title: 'Conception',
              description: 'Nos designers créent des propositions sur mesure avec rendus 3D.',
            },
            {
              step: '03',
              title: 'Fabrication',
              description: 'Artisans experts donnent vie au projet dans nos ateliers italiens.',
            },
            {
              step: '04',
              title: 'Installation',
              description: 'Service en gants blancs avec installation professionnelle sur site.',
            },
          ].map((process) => (
            <div key={process.step} className="relative group">
              <span className="text-6xl font-light text-accent/50 group-hover:text-red-600/30 transition-colors">
                {process.step}
              </span>
              <h3 className="text-xl font-light mb-3 mt-4">{process.title}</h3>
              <p className="text-sm text-muted-foreground">{process.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="border-t border-accent bg-secondary py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="h-1 w-12 bg-red-600 mb-8 inline-block" />
          <blockquote className="text-2xl md:text-3xl font-light mb-8 leading-relaxed">
            "LUSSORIA a transformé notre vision en une réalité qui dépasse toutes 
            nos attentes. Leur attention aux détails et leur engagement envers 
            l'excellence sont incomparables."
          </blockquote>
          <div>
            <p className="font-medium">Jean-Pierre Dubois</p>
            <p className="text-sm text-muted-foreground">Propriétaire, Villa Côte d'Azur</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="h-1 w-12 bg-red-600 mb-6 inline-block" />
            <h2 className="text-4xl md:text-5xl font-light mb-6">
              Votre Projet Sur Mesure
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              Que vous ayez un projet résidentiel, commercial ou hôtelier, notre 
              équipe est prête à donner vie à votre vision avec un mobilier 
              d'exception créé spécialement pour vous.
            </p>
            <ul className="space-y-4 mb-8">
              {[
                'Consultation design gratuite',
                'Propositions personnalisées',
                'Fabrication artisanale italienne',
                'Installation et service après-vente',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="text-red-600 font-light mt-1">•</span>
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
            <Link href="/contact">
              <Button className="bg-foreground text-background hover:bg-muted-foreground transition-colors">
                Démarrer un Projet <ArrowRight className="ml-2" size={16} />
              </Button>
            </Link>
          </div>
          <div className="aspect-square rounded-sm overflow-hidden">
            <img
              src="/lux-8.webp"
              alt="Projet sur mesure"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  )
}
