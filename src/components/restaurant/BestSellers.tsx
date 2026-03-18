import { Star, Plus } from "lucide-react";
import { MenuItem, bestSellers, menuItems } from "@/data/menu";

interface BestSellersProps {
  onItemClick: (item: MenuItem) => void;
}

export default function BestSellers({ onItemClick }: BestSellersProps) {
  const items = bestSellers
    .map((id) => menuItems.find((m) => m.id === id))
    .filter(Boolean) as MenuItem[];

  return (
    <section className="py-16 md:py-20 bg-[#231C17] relative overflow-hidden">
      {/* Decorative glow */}
      <div className="absolute left-1/2 -translate-x-1/2 top-0 w-[600px] h-1 bg-gradient-to-r from-transparent via-[#C9933A]/30 to-transparent" />

      <div className="max-w-[1200px] mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="font-fraunces italic text-[#C9933A] text-sm mb-1 tracking-widest">
              Karachi's Favourites
            </p>
            <h2 className="font-bricolage font-black text-[#F5EFE6] text-3xl md:text-4xl tracking-tight">
              BEST SELLERS
            </h2>
          </div>
          <div className="hidden md:flex items-center gap-1 text-[#EDD9A3]/40 text-xs font-jakarta">
            <span>Scroll to explore</span>
            <span>→</span>
          </div>
        </div>

        {/* Horizontal Scroll */}
        <div className="flex gap-4 overflow-x-auto scroll-snap-x pb-4 scrollbar-hide -mx-4 px-4">
          {items.map((item, i) => (
            <BestSellerCard
              key={item.id}
              item={item}
              index={i}
              onClick={() => onItemClick(item)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function BestSellerCard({
  item,
  index,
  onClick,
}: {
  item: MenuItem;
  index: number;
  onClick: () => void;
}) {
  return (
    <div
      className="scroll-snap-start flex-shrink-0 w-56 md:w-64 group cursor-pointer"
      style={{
        animation: `fade-slide-up 0.5s ease-out forwards`,
        animationDelay: `${index * 80}ms`,
        opacity: 0,
      }}
      onClick={onClick}
    >
      <div className="relative rounded-2xl overflow-hidden bg-[#1A1410] border border-[#3A2C22] hover:border-[#C9933A]/50 transition-all duration-200 hover:shadow-[0_8px_32px_rgba(201,147,58,0.2)] group-hover:-translate-y-1">
        {/* Image */}
        <div className="relative h-44 overflow-hidden">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A1410]/80 to-transparent" />

          {/* Badge */}
          {item.badge && (
            <span className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-[#E4002B] text-white text-[10px] font-bricolage font-bold">
              {item.badge}
            </span>
          )}

          {/* Rating */}
          <div className="absolute bottom-3 right-3 flex items-center gap-1 bg-[#1A1410]/80 backdrop-blur-sm px-2 py-1 rounded-full border border-[#3A2C22]">
            <Star className="w-3 h-3 text-[#C9933A] fill-[#C9933A]" />
            <span className="font-bricolage font-bold text-[#F5EFE6] text-xs">{item.rating}</span>
          </div>
        </div>

        {/* Info */}
        <div className="p-4">
          <h3 className="font-bricolage font-bold text-[#F5EFE6] text-sm leading-tight mb-1 group-hover:text-[#C9933A] transition-colors">
            {item.name}
          </h3>
          <p className="font-jakarta text-[#EDD9A3]/50 text-xs leading-relaxed mb-3 line-clamp-2">
            {item.description}
          </p>
          <div className="flex items-center justify-between">
            <span className="font-bricolage font-black text-[#F5EFE6] text-lg">
              Rs. {item.price.toLocaleString()}
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onClick();
              }}
              className="btn-press w-8 h-8 rounded-full bg-[#E4002B] hover:bg-[#c8001f] flex items-center justify-center transition-colors duration-200 shadow-[0_2px_10px_rgba(228,0,43,0.4)]"
            >
              <Plus className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
