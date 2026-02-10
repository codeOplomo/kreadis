import React from 'react';

interface ProductCategory {
  title: string;
  image: string;
  link: string;
}

interface ProductSectionProps {
  heading: string;
  description: string;
  categories: ProductCategory[];
}

export const ProductSection: React.FC<ProductSectionProps> = ({ heading, description, categories }) => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 flex flex-col md:flex-row gap-12 items-start">
      {/* Left: Heading and Description */}
      <div className="md:w-1/3 w-full mb-8 md:mb-0">
        <div className="h-1 w-12 bg-red-600 mb-4" />
        <h2 className="text-5xl font-light mb-8">{heading}</h2>
        <p className="text-lg text-muted-foreground whitespace-pre-line">{description}</p>
      </div>
      {/* Right: Categories Grid */}
      <div className="md:w-2/3 w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {categories.map((cat) => (
          <a key={cat.title} href={cat.link} className="group cursor-pointer">
            <div className="aspect-square bg-muted mb-4 rounded-sm overflow-hidden flex items-center justify-center">
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="object-cover w-full h-full transition-transform duration-500 ease-in-out scale-110 group-hover:scale-100"
                  loading="lazy"
                />
            </div>
            <div className="text-base font-medium group-hover:text-foreground transition-colors mt-2">
              {cat.title}
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};
