import React, { useState, useEffect } from 'react';
import { Link } from '@inertiajs/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/Components/ui/button';

interface Slide {
  image: string;
  title: string;
  subtitle: string;
  ctaLink: string; // Menambahkan link fleksibel per slide
}

const slides: Slide[] = [
  {
    image: 'https://images.unsplash.com/photo-1610048616223-4499c1afc20b?q=80&w=1080&auto=format&fit=crop',
    title: 'New Collection 2025',
    subtitle: 'Discover the latest trends',
    ctaLink: 'products.women' // Nama route Laravel
  },
  {
    image: 'https://images.unsplash.com/photo-1736786931979-dd4fe2dc304b?q=80&w=1080&auto=format&fit=crop',
    title: 'Minimalist Elegance',
    subtitle: 'Timeless pieces for every occasion',
    ctaLink: 'products.men'
  },
  {
    image: 'https://images.unsplash.com/photo-1572804013427-4d7ca7268217?q=80&w=1080&auto=format&fit=crop',
    title: 'Bold & Beautiful',
    subtitle: 'Make a statement with red',
    ctaLink: 'products.sale'
  }
];

export default function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-play slide
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000); // Sedikit diperlambat jadi 6 detik agar user sempat baca
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  // Helper aman untuk route() jika global type belum sempurna
  const getHref = (routeName: string) => {
    try {
        // @ts-ignore
        return route(routeName);
    } catch (e) {
        return '#'; // Fallback jika route error
    }
  };

  return (
    <div className="relative h-[600px] w-full overflow-hidden bg-gray-900 group">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          {/* Background Image with Zoom Effect */}
          <div className="absolute inset-0 overflow-hidden">
             <img
               src={slide.image}
               alt={slide.title}
               className={`w-full h-full object-cover transition-transform duration-[6000ms] ease-out ${
                 index === currentSlide ? 'scale-110' : 'scale-100'
               }`}
             />
             <div className="absolute inset-0 bg-black/40" />
          </div>

          {/* Text Content */}
          <div className="relative z-20 h-full flex flex-col items-center justify-center text-white px-4 text-center">
            <h1 className={`text-5xl md:text-7xl font-bold mb-4 tracking-wide transition-all duration-700 transform ${
                index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}>
              {slide.title}
            </h1>
            <p className={`text-xl md:text-2xl mb-8 transition-all duration-700 delay-100 transform ${
                index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}>
              {slide.subtitle}
            </p>
            
            <div className={`transition-all duration-700 delay-200 transform ${
                index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}>
                <Link href={getHref(slide.ctaLink)}>
                  <Button 
                    size="lg"
                    className="bg-red-600 hover:bg-red-700 text-white px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-red-900/20 transition-all hover:scale-105"
                  >
                    Shop Collection
                  </Button>
                </Link>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Buttons (Hidden on mobile, show on hover desktop) */}
      <button
        onClick={prevSlide}
        className="hidden md:block absolute left-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-white/10 hover:bg-white/30 text-white backdrop-blur-md transition-all opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-8 h-8" />
      </button>

      <button
        onClick={nextSlide}
        className="hidden md:block absolute right-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-white/10 hover:bg-white/30 text-white backdrop-blur-md transition-all opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0"
        aria-label="Next slide"
      >
        <ChevronRight className="w-8 h-8" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === currentSlide 
                ? 'bg-red-600 w-8' 
                : 'bg-white/50 w-2 hover:bg-white hover:w-4'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}