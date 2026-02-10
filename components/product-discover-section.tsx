'use client';
import React, { useState, useRef, useCallback } from 'react';

interface DiscoverProduct {
  image: string;
  description: string;
}

interface ProductDiscoverSectionProps {
  title: string;
  products: DiscoverProduct[];
}

export const ProductDiscoverSection: React.FC<ProductDiscoverSectionProps> = ({ title, products }) => {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  
  // Drag state
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const dragStartX = useRef(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const prev = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrent((c) => (c - 1 + products.length) % products.length);
    setTimeout(() => setIsAnimating(false), 500);
  }, [isAnimating, products.length]);

  const next = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrent((c) => (c + 1) % products.length);
    setTimeout(() => setIsAnimating(false), 500);
  }, [isAnimating, products.length]);

  // Mouse drag handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    if (isAnimating) return;
    setIsDragging(true);
    dragStartX.current = e.clientX;
    setDragOffset(0);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const diff = e.clientX - dragStartX.current;
    setDragOffset(diff);
  };

  const handleMouseUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    
    const threshold = 100; // minimum drag distance to trigger slide change
    if (dragOffset > threshold) {
      prev();
    } else if (dragOffset < -threshold) {
      next();
    }
    setDragOffset(0);
  };

  const handleMouseLeave = () => {
    if (isDragging) {
      handleMouseUp();
    }
  };

  // Touch handlers for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    if (isAnimating) return;
    setIsDragging(true);
    dragStartX.current = e.touches[0].clientX;
    setDragOffset(0);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const diff = e.touches[0].clientX - dragStartX.current;
    setDragOffset(diff);
  };

  const handleTouchEnd = () => {
    handleMouseUp();
  };

  // Calculate transform for smooth sliding - move one item at a time
  // Each item is 50% of container, so we move by (100/products.length)% of slider per item
  const getSlideTransform = () => {
    const slidePercentage = 100 / products.length; // Each slide's width as % of total slider
    const baseTransform = -current * slidePercentage;
    const dragTransform = (dragOffset / (containerRef.current?.offsetWidth || 1)) * 50; // 50% = one item width
    return baseTransform + dragTransform;
  };

  return (
    <section className="w-full py-24 overflow-hidden">
      <div className="text-center mb-12 px-6">
        <h2 className="text-3xl md:text-4xl font-light mb-2 inline-block border-b-4 border-red-600 pb-1">
          {title}
        </h2>
      </div>
      <div className="relative w-full pl-6">
        {/* Carousel Controls */}
        <button
          aria-label="Previous"
          onClick={prev}
          disabled={isAnimating}
          className="absolute left-0 -top-4 rounded-full bg-black w-10 h-10 flex items-center justify-center z-10 shadow-md hover:bg-neutral-800 transition-colors border-4 border-white disabled:opacity-50"
          style={{ left: 'unset', right: '7rem' }}
        >
          {/* Heroicons: Arrow Left */}
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="white" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        </button>
        <button
          aria-label="Next"
          onClick={next}
          disabled={isAnimating}
          className="absolute right-0 -top-4 rounded-full bg-black w-10 h-10 flex items-center justify-center z-10 shadow-md hover:bg-neutral-800 transition-colors border-4 border-white disabled:opacity-50"
          style={{ right: '3.5rem' }}
        >
          {/* Heroicons: Arrow Right */}
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="white" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </button>
        
        {/* Carousel Container */}
        <div 
          ref={containerRef}
          className="overflow-hidden"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseLeave}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
        >
          <div 
            className="flex"
            style={{
              transform: `translateX(${getSlideTransform()}%)`,
              transition: isDragging ? 'none' : 'transform 0.5s cubic-bezier(0.25, 0.1, 0.25, 1)',
              width: `${products.length * 50}%`,
              gap: '2rem',
            }}
          >
            {/* Product Images and Descriptions */}
            {products.map((product, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center select-none flex-shrink-0"
                style={{ width: `calc((100% - ${(products.length - 1) * 2}rem) / ${products.length})` }}
              >
                <div className="aspect-[4/3] w-full bg-muted rounded-sm overflow-hidden mb-4">
                  <img
                    src={product.image}
                    alt={product.description.slice(0, 40)}
                    className="object-cover w-full h-full pointer-events-none"
                    loading="lazy"
                    draggable={false}
                  />
                </div>
                <p className="text-base text-muted-foreground mt-2 text-left w-full">
                  {product.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
