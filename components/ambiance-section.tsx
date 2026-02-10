import React from 'react';

interface AmbianceSectionProps {
  heading: string;
  description: string;
  videoSrc: string;
  videoAlt?: string;
  belowText: string;
}

export const AmbianceSection: React.FC<AmbianceSectionProps> = ({
  heading,
  description,
  videoSrc,
  videoAlt,
  belowText,
}) => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-24 flex flex-col items-center">
      {/* Top Text Section - split left/right */}
      <div className="w-full flex flex-col md:flex-row items-start justify-between mb-16 gap-8">
        <div className="md:w-1/2 w-full flex flex-col items-start">
          <span className="h-1 w-12 bg-red-600 mb-6 inline-block" />
          <h2 className="text-5xl md:text-6xl font-light mb-0 leading-tight">{heading}</h2>
        </div>
        <div className="md:w-1/2 w-full flex items-center justify-end">
          <p className="text-base md:text-lg text-muted-foreground max-w-xl text-right">{description}</p>
        </div>
      </div>
      {/* Video Section */}
      <div className="w-full flex justify-center mb-10">
        <div className="w-full max-w-4xl aspect-video bg-black rounded-lg overflow-hidden shadow-lg">
          <video
            src={videoSrc}
            poster=""
            controls
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
            aria-label={videoAlt || heading}
          />
        </div>
      </div>
      {/* Below Video Text */}
      <div className="w-full flex justify-center mt-2">
        <div className="border-l-4 border-neutral-800 pl-6 max-w-4xl w-full">
          <p className="text-lg md:text-xl text-muted-foreground text-left">{belowText}</p>
        </div>
      </div>
    </section>
  );
};
