import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { heroSlides, MenuItem } from "@/data/menu";

interface HeroSliderProps {
  onOrderNow: (item: MenuItem) => void;
  menuItems: MenuItem[];
}

export default function HeroSlider({ onOrderNow, menuItems }: HeroSliderProps) {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [direction, setDirection] = useState<"next" | "prev">("next");

  const goTo = useCallback(
    (index: number, dir: "next" | "prev" = "next") => {
      if (animating) return;
      setDirection(dir);
      setAnimating(true);
      setTimeout(() => {
        setCurrent(index);
        setAnimating(false);
      }, 300);
    },
    [animating]
  );

  const goNext = useCallback(() => {
    goTo((current + 1) % heroSlides.length, "next");
  }, [current, goTo]);

  const goPrev = useCallback(() => {
    goTo((current - 1 + heroSlides.length) % heroSlides.length, "prev");
  }, [current, goTo]);

  useEffect(() => {
    const timer = setInterval(goNext, 4000);
    return () => clearInterval(timer);
  }, [goNext]);

  const slide = heroSlides[current];
  const menuItem = menuItems.find((m) => m.id === slide.itemId);

  return (
    <section className="relative w-full h-[540px] md:h-[620px] overflow-hidden bg-[#1A1410]">
      {/* Background Image with zoom */}
      <div
        key={current}
        className={`absolute inset-0 transition-opacity duration-500 ${
          animating ? "opacity-0" : "opacity-100"
        }`}
      >
        <img
          src={slide.image}
          alt={slide.subheadline}
          className="w-full h-full object-cover animate-zoom-in-slow"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1A1410] via-[#1A1410]/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1410] via-transparent to-transparent" />
        {/* Amber radial glow behind food */}
        <div className="absolute right-1/4 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-[#C9933A]/10 blur-[80px] pointer-events-none" />
      </div>

      {/* Noise texture */}
      <div className="absolute inset-0 noise-texture pointer-events-none" />

      {/* Content */}
      <div
        className={`relative z-10 max-w-[1200px] mx-auto px-6 md:px-10 h-full flex flex-col justify-center transition-all duration-500 ${
          animating
            ? direction === "next"
              ? "-translate-x-8 opacity-0"
              : "translate-x-8 opacity-0"
            : "translate-x-0 opacity-100"
        }`}
      >
        <div className="max-w-xl">
          <span className="inline-block mb-3 px-3 py-1 rounded-full bg-[#C9933A]/20 border border-[#C9933A]/40 text-[#C9933A] text-xs font-jakarta font-semibold tracking-wider">
            {slide.tag}
          </span>
          <p className="font-fraunces italic text-[#C9933A] text-lg md:text-xl font-light mb-1">
            {slide.headline}
          </p>
          <h1 className="font-bricolage font-black text-[#F5EFE6] text-4xl md:text-6xl leading-none mb-4 tracking-tight">
            {slide.subheadline}
          </h1>
          <p className="font-jakarta text-[#EDD9A3]/70 text-sm md:text-base mb-6 max-w-md leading-relaxed">
            {slide.description}
          </p>

          {/* Price */}
          <div className="flex items-baseline gap-3 mb-8">
            <span className="font-bricolage font-black text-[#F5EFE6] text-3xl">
              Rs. {slide.price.toLocaleString()}
            </span>
            <span className="font-jakarta text-[#EDD9A3]/40 text-lg line-through">
              Rs. {slide.originalPrice.toLocaleString()}
            </span>
            <span className="px-2 py-0.5 bg-[#E4002B] text-white text-xs font-bricolage font-bold rounded">
              SAVE Rs. {(slide.originalPrice - slide.price).toLocaleString()}
            </span>
          </div>

          <button
            onClick={() => menuItem && onOrderNow(menuItem)}
            className="btn-press inline-flex items-center gap-2 bg-[#E4002B] hover:bg-[#c8001f] text-white font-bricolage font-bold text-sm uppercase tracking-widest px-8 py-4 rounded-full transition-colors duration-200 shadow-[0_4px_20px_rgba(228,0,43,0.4)]"
          >
            {slide.cta}
          </button>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={goPrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#1A1410]/60 border border-[#3A2C22] hover:border-[#C9933A] flex items-center justify-center transition-all duration-200 backdrop-blur-sm"
      >
        <ChevronLeft className="w-5 h-5 text-[#F5EFE6]" />
      </button>
      <button
        onClick={goNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#1A1410]/60 border border-[#3A2C22] hover:border-[#C9933A] flex items-center justify-center transition-all duration-200 backdrop-blur-sm"
      >
        <ChevronRight className="w-5 h-5 text-[#F5EFE6]" />
      </button>

      {/* Dot Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {heroSlides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i, i > current ? "next" : "prev")}
            className={`rounded-full transition-all duration-300 ${
              i === current
                ? "w-8 h-2 bg-[#E4002B]"
                : "w-2 h-2 bg-[#EDD9A3]/30 hover:bg-[#EDD9A3]/60"
            }`}
          />
        ))}
      </div>

      {/* Slide Counter */}
      <div className="absolute bottom-6 right-6 z-20 font-bricolage text-xs text-[#EDD9A3]/40">
        {current + 1} / {heroSlides.length}
      </div>
    </section>
  );
}
