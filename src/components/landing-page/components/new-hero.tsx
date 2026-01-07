'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

interface HeroSlide {
  id: number;
  images: string[];
  title: string;
  subtitle: string;
}

const slides: HeroSlide[] = [
  {
    id: 1,
    images: [
      'https://images.pexels.com/photos/3774898/pexels-photo-3774898.jpeg',
      'https://images.pexels.com/photos/6899433/pexels-photo-6899433.jpeg',
      'https://images.pexels.com/photos/3771045/pexels-photo-3771045.jpeg',
      'https://images.pexels.com/photos/5591663/pexels-photo-5591663.jpeg',
      'https://images.pexels.com/photos/3774903/pexels-photo-3774903.jpeg',
      'https://images.pexels.com/photos/6899260/pexels-photo-6899260.jpeg',
      'https://images.pexels.com/photos/4587986/pexels-photo-4587986.jpeg',
      'https://images.pexels.com/photos/5530927/pexels-photo-5530927.jpeg',
    ],
    title: 'the painting is the excuse.',
    subtitle: 'the night out is the point.',
  },
];

export default function NewHero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [viewersCount, setViewersCount] = useState(40);

  useEffect(() => {
    // Simulate live viewer count updates
    const interval = setInterval(() => {
      setViewersCount(prev => {
        const change = Math.floor(Math.random() * 10) - 5;
        return Math.max(20, Math.min(100, prev + change));
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrentSlide(prev => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide(prev => (prev - 1 + slides.length) % slides.length);
  };

  const currentData = slides[currentSlide];

  return (
    <section className="relative overflow-hidden bg-primary min-h-screen flex flex-col">
      {/* Wave decoration at top */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[534px] h-[105px] pointer-events-none z-10">
        <img
          src="/assets/hero/image.png"
          alt=""
          className="w-full h-full object-cover"
          style={{ filter: 'brightness(0.95)' }}
        />
      </div>

      {/* Spacer after wave decoration */}
      <div className="h-[134px]" />

      {/* Hero Content - Card overlays image rows */}
      <div className="relative w-full px-4 mb-17 md:mb-20">
        {/* Background: Infinite Scrolling Image Rows - Positioned absolutely */}
        <div className="absolute inset-0 left-1/2 -translate-x-1/2 w-screen space-y-4 md:space-y-5 lg:space-y-6 pointer-events-none">
          {/* Top Row - Infinite scroll RIGHT to LEFT */}
          <div className="overflow-hidden">
            <div className="flex gap-4 md:gap-5 lg:gap-6 animate-infinite-scroll-rtl">
              {/* First set of images */}
              {currentData.images.slice(0, 4).map((img, index) => (
                <div
                  key={`top-1-${index}`}
                  className="relative rounded-[20px] md:rounded-[24px] overflow-hidden flex-shrink-0"
                  style={{ width: '416px', height: '340px' }}
                >
                  <img
                    src={img}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
              {/* Duplicate set for seamless loop */}
              {currentData.images.slice(0, 4).map((img, index) => (
                <div
                  key={`top-2-${index}`}
                  className="relative rounded-[20px] md:rounded-[24px] overflow-hidden flex-shrink-0"
                  style={{ width: '416px', height: '340px' }}
                >
                  <img
                    src={img}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
              {/* Third set for extra smooth loop */}
              {currentData.images.slice(0, 4).map((img, index) => (
                <div
                  key={`top-3-${index}`}
                  className="relative rounded-[20px] md:rounded-[24px] overflow-hidden flex-shrink-0"
                  style={{ width: '416px', height: '340px' }}
                >
                  <img
                    src={img}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Row - Infinite scroll LEFT to RIGHT */}
          <div className="overflow-hidden ml-[110px]">
            <div className="flex gap-4 md:gap-5 lg:gap-6 animate-infinite-scroll-ltr">
              {/* First set of images */}
              {currentData.images.slice(4, 8).map((img, index) => (
                <div
                  key={`bottom-1-${index}`}
                  className="relative rounded-[20px] md:rounded-[24px] overflow-hidden flex-shrink-0"
                  style={{ width: '416px', height: '340px' }}
                >
                  <img
                    src={img}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
              {/* Duplicate set for seamless loop */}
              {currentData.images.slice(4, 8).map((img, index) => (
                <div
                  key={`bottom-2-${index}`}
                  className="relative rounded-[20px] md:rounded-[24px] overflow-hidden flex-shrink-0"
                  style={{ width: '416px', height: '340px' }}
                >
                  <img
                    src={img}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
              {/* Third set for extra smooth loop */}
              {currentData.images.slice(4, 8).map((img, index) => (
                <div
                  key={`bottom-3-${index}`}
                  className="relative rounded-[20px] md:rounded-[24px] overflow-hidden flex-shrink-0"
                  style={{ width: '416px', height: '340px' }}
                >
                  <img
                    src={img}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Foreground: Main Card - Overlays the images */}
        <div className="container mx-auto relative z-10">
          <div className="mx-auto max-w-4xl pt-16 md:pt-20 lg:pt-24">
            <div
              className="bg-white rounded-[17px] p-8 md:p-12 lg:p-16 shadow-[0px_22.63px_30.17px_rgba(8,35,48,0.12)]"
              style={{ backdropFilter: 'blur(8px)' }}
            >
              {/* Avatar Group Badge */}
              <div className="flex justify-center mb-8">
                <div
                  className="inline-flex items-center gap-[5.62px] px-4 py-2 rounded-[70px] bg-[#f2f2f2]"
                  style={{ backdropFilter: 'blur(8.44px)' }}
                >
                  <div className="flex -space-x-2">
                    <img
                      src="https://i.pravatar.cc/40?u=user1"
                      alt=""
                      className="w-5 h-5 rounded-full border-2 border-white"
                    />
                    <img
                      src="https://i.pravatar.cc/40?u=user2"
                      alt=""
                      className="w-5 h-5 rounded-full border-2 border-white"
                    />
                    <img
                      src="https://i.pravatar.cc/40?u=user3"
                      alt=""
                      className="w-5 h-5 rounded-full border-2 border-white"
                    />
                  </div>
                  <span className="text-[11.25px] font-medium text-[#080808] font-['Instrument_Sans',sans-serif]">
                    Join 10 million Happy Painters
                  </span>
                </div>
              </div>

              {/* Hero Title */}
              <h1 className="text-center mb-8 md:mb-10">
                <span className="block text-4xl md:text-5xl lg:text-[50px] leading-tight md:leading-[67px] font-normal text-black primary-font">
                  {currentData.title}
                </span>
                <span className="block text-4xl md:text-5xl lg:text-[50px] leading-tight md:leading-[67px] font-normal text-black primary-font">
                  {currentData.subtitle}
                </span>
              </h1>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-[18px]">
                <button className="bg-primary text-white font-bold text-[18px] px-10 py-3.5 rounded-full hover:scale-105 transition-transform shadow-md">
                  Find Events Near Me
                </button>
                <button className="bg-white text-primary font-bold text-[18px] px-10 py-3.5 rounded-full border-2 border-primary hover:bg-primary hover:text-white hover:scale-105 transition-all shadow-md">
                  Buy a Gift Pass
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="h-[145px]" />
      {/* Bottom Section */}
      <div className="w-full p-12">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 max-w-6xl mx-auto">
          {/* Navigation Arrows */}
          <div className="flex items-center gap-3 order-2 md:order-1">
            <button
              onClick={prevSlide}
              className="w-12 h-12 rounded-full bg-white flex items-center justify-center hover:scale-110 transition-transform shadow-md"
              aria-label="Previous slide"
            >
              <img
                src="/assets/hero/arrow-left.svg"
                alt=""
                className="w-5 h-5"
              />
            </button>
            <button
              onClick={nextSlide}
              className="w-12 h-12 rounded-full bg-white flex items-center justify-center hover:scale-110 transition-transform shadow-md"
              aria-label="Next slide"
            >
              <img
                src="/assets/hero/arrow-right.svg"
                alt=""
                className="w-5 h-5"
              />
            </button>
          </div>

          {/* Description Text */}
          <div className="text-center md:text-left flex-1 order-1 md:order-2">
            <p className="text-white text-[20px] leading-[30px] font-normal max-w-2xl mx-auto md:mx-0 secondary-font">
              Join us at a local bar or restaurant. We&apos;ll guide you
              step-by-step to create a painting you might even hang on your
              wall.
            </p>
          </div>

          {/* Live Viewers Indicator */}
          <div className="order-3">
            <div className="inline-flex items-center gap-[6px] px-6 py-4 rounded-full bg-white shadow-[0px_24px_32px_rgba(8,35,48,0.12)]">
              <span className="w-[9px] h-[9px] rounded-full bg-[#f8549c] animate-pulse"></span>
              <span className="text-[#080808] text-base font-medium whitespace-nowrap">
                {viewersCount} people viewing event nearby
              </span>
            </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}