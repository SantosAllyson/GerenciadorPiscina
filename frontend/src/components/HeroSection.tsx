import React from 'react';

interface HeroSectionProps {
  imageUrl: string;
  title: string;
  subtitle: string;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ imageUrl, title, subtitle }) => {
  return (
    <section className="flex flex-col items-center text-center">
      <img
        src={imageUrl}
        alt="Pool venues illustration"
        className="aspect-[1.17] object-contain w-full"
      />
      <h1 className="text-[rgba(52,45,80,1)] text-[32px] font-bold mt-[21px]">
        {title}
      </h1>
      <p className="text-[rgba(105,101,121,1)] text-2xl font-semibold mt-[21px]">
        {subtitle}
      </p>
    </section>
  );
};
