import { RotateCcw, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function ReorderBanner() {
  const { lastOrder, addToCart, openCart } = useCart();

  const handleReorder = () => {
    if (lastOrder && lastOrder.length > 0) {
      lastOrder.forEach(({ item, quantity, crustOption }) => {
        addToCart(item, quantity, crustOption);
      });
      openCart();
    } else {
      const menuSection = document.getElementById("menu-section");
      menuSection?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative overflow-hidden bg-[#E4002B] py-14 md:py-16">
      {/* Decorative */}
      <div className="absolute inset-0 noise-texture opacity-20" />
      <div className="absolute -left-20 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-[#c8001f] blur-[60px]" />
      <div className="absolute -right-20 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-[#ff1a3a] blur-[60px]" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
              <RotateCcw className="w-5 h-5 text-white/70" />
              <span className="font-jakarta text-white/70 text-sm font-medium tracking-wider uppercase">
                Quick Reorder
              </span>
            </div>
            <h2 className="font-bricolage font-black text-white text-3xl md:text-5xl tracking-tight leading-none">
              REORDER YOUR
              <br />
              <span className="text-[#FFD4DC]">FAVOURITES</span>
            </h2>
            <p className="font-jakarta text-white/70 text-sm mt-2 max-w-sm">
              {lastOrder
                ? `Bring back your last ${lastOrder.length} item${lastOrder.length > 1 ? "s" : ""} in one tap.`
                : "Browse our menu and place your first order."}
            </p>
          </div>

          <button
            onClick={handleReorder}
            className="btn-press flex items-center gap-3 bg-white text-[#E4002B] font-bricolage font-black text-sm uppercase tracking-widest px-8 py-4 rounded-full hover:bg-[#F5EFE6] transition-colors duration-200 shadow-[0_4px_20px_rgba(0,0,0,0.3)] whitespace-nowrap"
          >
            {lastOrder ? "Reorder Now" : "Explore Menu"}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
