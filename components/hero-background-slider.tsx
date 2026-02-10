"use client"
import { useEffect, useRef, useState } from 'react'

const heroSlides = [
  {
    type: 'image',
    src: '/floor-1.webp',
    alt: 'Marble background',
    accroche: 'Parquet sur Mesure',
    link: '/collections/tables',
    linkLabel: 'Découvrez plus',
  },
  {
    type: 'youtube',
    videoId: '2D1HVDabYNQ',
    alt: 'Luxury video',
    accroche: 'Élégance Artisanale',
    link: '/about',
    linkLabel: 'Découvrez plus',
  },
  {
    type: 'image',
    src: '/kitchen.webp',
    alt: 'Luxury furniture',
    accroche: 'Design Contemporain',
    link: '/collections',
    linkLabel: 'Découvrez plus',
  },
]

export function HeroBackgroundSlider() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [prevSlide, setPrevSlide] = useState(0)
  const [isSliding, setIsSliding] = useState(false)
  const [progress, setProgress] = useState(0)
  const progressRef = useRef<NodeJS.Timeout | null>(null)
  const slideTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  // Animate progress bar
  useEffect(() => {
    if (isSliding) return;

    let animationFrame: number | null = null;
    let start: number | null = null;
    const duration = 6000;

    function animate(ts: number) {
      if (start === null) start = ts;
      const elapsed = ts - start;
      const currentProgress = Math.min(elapsed / duration, 1);
      setProgress(currentProgress);
      
      if (elapsed < duration) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        // Progress complete, trigger slide transition
        setPrevSlide(currentSlide);
        setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
        setIsSliding(true);
      }
    }

    setProgress(0);
    animationFrame = requestAnimationFrame(animate);

    return () => {
      if (animationFrame) cancelAnimationFrame(animationFrame);
    };
  }, [currentSlide, isSliding]);

  // Handle slide transition after sliding starts
  useEffect(() => {
    if (!isSliding) return;

    const timeout = setTimeout(() => {
      setIsSliding(false);
    }, 700);

    return () => clearTimeout(timeout);
  }, [isSliding]);

  return (
    <>
      <div className="absolute inset-0 bg-muted transition-colors duration-700" />
      {/* Sliding backgrounds */}
      <div className="absolute inset-0 w-full h-full z-0 pointer-events-none overflow-hidden">
        {/* Previous slide (slide out left) */}
        {isSliding && (
          <div
            className="absolute inset-0 w-full h-full transition-transform duration-700"
            style={{
              transform: isSliding ? 'translateX(-100%)' : 'translateX(0)',
              zIndex: 1,
            }}
          >
            {heroSlides[prevSlide].type === 'image' ? (
              <img
                src={heroSlides[prevSlide].src}
                alt={heroSlides[prevSlide].alt}
                className="w-full h-full object-cover"
                style={{ pointerEvents: 'none' }}
              />
            ) : heroSlides[prevSlide].type === 'youtube' ? (
              <iframe
                className="w-full h-full object-cover"
                src={`https://www.youtube.com/embed/${heroSlides[prevSlide].videoId}?autoplay=1&mute=1&loop=1&playlist=${heroSlides[prevSlide].videoId}&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1`}
                allow="autoplay; encrypted-media"
                allowFullScreen
                style={{ pointerEvents: 'none', border: 'none', width: '100%', height: '100%', objectFit: 'cover', transform: 'scale(1.5)' }}
              />
            ) : (
              <video
                className="w-full h-full object-cover"
                autoPlay
                loop
                muted
                playsInline
                poster={(heroSlides[prevSlide] as any).poster}
                style={{ pointerEvents: 'none' }}
              >
                <source src={heroSlides[prevSlide].src} type="video/mp4" />
              </video>
            )}
          </div>
        )}
        {/* Current slide (slide in from right) */}
        <div
          className="absolute inset-0 w-full h-full transition-transform duration-700"
          style={{
            transform: isSliding ? 'translateX(0)' : 'translateX(0)',
            zIndex: 2,
            animation: isSliding ? 'slideInHero 0.7s cubic-bezier(0.4,0,0.2,1)' : undefined,
          }}
        >
          {heroSlides[currentSlide].type === 'image' ? (
            <img
              src={heroSlides[currentSlide].src}
              alt={heroSlides[currentSlide].alt}
              className="w-full h-full object-cover"
              style={{ pointerEvents: 'none' }}
            />
          ) : heroSlides[currentSlide].type === 'youtube' ? (
            <iframe
              className="w-full h-full object-cover"
              src={`https://www.youtube.com/embed/${heroSlides[currentSlide].videoId}?autoplay=1&mute=1&loop=1&playlist=${heroSlides[currentSlide].videoId}&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1`}
              allow="autoplay; encrypted-media"
              allowFullScreen
              style={{ pointerEvents: 'none', border: 'none', width: '100%', height: '100%', objectFit: 'cover', transform: 'scale(1.5)' }}
            />
          ) : (
            <video
              className="w-full h-full object-cover"
              autoPlay
              loop
              muted
              playsInline
              poster={(heroSlides[currentSlide] as any).poster}
              style={{ pointerEvents: 'none' }}
            >
              <source src={heroSlides[currentSlide].src} type="video/mp4" />
            </video>
          )}
        </div>
      </div>
      {/* Dark overlay for text contrast */}
      <div className="absolute inset-0 bg-black/40 z-5 pointer-events-none" />
      {/* Accroche and link center content with smooth animation */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
        <h1
          key={currentSlide + '-accroche'}
          className={
            "font-[family-name:var(--font-montserrat)] text-white text-5xl md:text-7xl font-bold mb-8 leading-tight drop-shadow-lg tracking-wide transition-all duration-700 ease-out opacity-0 translate-y-8 animate-heroTextIn"
          }
          style={{
            animation: 'heroTextIn 0.7s cubic-bezier(0.4,0,0.2,1)',
            animationFillMode: 'forwards',
          }}
        >
          {heroSlides[currentSlide].accroche}
        </h1>
        <a
          key={currentSlide + '-link'}
          href={heroSlides[currentSlide].link}
          className={
            "font-[family-name:var(--font-montserrat)] text-white text-2xl font-bold relative group tracking-wide transition-all duration-700 ease-out opacity-0 translate-y-8 animate-heroTextIn"
          }
          style={{
            textShadow: '0 2px 16px rgba(0,0,0,0.18)',
            animation: 'heroTextIn 0.9s 0.1s cubic-bezier(0.4,0,0.2,1)',
            animationFillMode: 'forwards',
          }}
        >
          {heroSlides[currentSlide].linkLabel}
          <span className="block h-1 mt-1 bg-red-600 w-full scale-x-100 transition-transform duration-500" />
        </a>
      </div>
      {/* Animated indicator progress bars bottom right (moved slightly lower) */}
      <div className="absolute bottom-12 right-8 flex items-center gap-3 z-10">
        {heroSlides.map((slide, idx) => {
          // Determine if this slide has already been shown (is "past")
          const isPast = idx < currentSlide;
          const isCurrent = idx === currentSlide;
          
          return (
            <div
              key={idx}
              className={
                `h-2 w-14 rounded-full bg-white/70 overflow-hidden relative` +
                (isCurrent ? ' scale-x-110 shadow-lg' : '')
              }
              style={{
                border: isCurrent ? 'none' : '1px solid #e5e7eb',
                opacity: isCurrent ? 1 : 0.7,
                background: 'rgba(255,255,255,0.7)',
              }}
            >
              {/* Progress fill */}
              <div
                className="absolute left-0 top-0 h-full bg-red-600"
                style={{
                  width: isCurrent
                    ? `${progress * 100}%`
                    : '0%',
                  transition: isCurrent && !isSliding
                    ? 'width 0.1s linear'
                    : 'width 0.3s ease-out',
                }}
              />
            </div>
          );
        })}
      </div>
      {/* Keyframes for sliding and text animation */}
      <style jsx>{`
        @keyframes slideInHero {
          0% {
            transform: translateX(100%);
          }
          100% {
            transform: translateX(0);
          }
        }
        @keyframes heroTextIn {
          0% {
            opacity: 0;
            transform: translateY(32px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </>
  )
}