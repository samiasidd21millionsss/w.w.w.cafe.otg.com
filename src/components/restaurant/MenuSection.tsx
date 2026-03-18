import { Star, Plus, SlidersHorizontal } from "lucide-react";
import { MenuItem } from "@/data/menu";

interface MenuSectionProps {
  items: MenuItem[];
  activeCategory: string | null;
  onItemClick: (item: MenuItem) => void;
}

const categoryLabels: Record<string, string> = {
  pizza: "Pizzas",
  calzone: "Calzones",
  sheesha: "Sheesha",
  drinks: "Drinks",
  combos: "Combos & Deals",
};

export default function MenuSection({ items, activeCategory, onItemClick }: MenuSectionProps) {
  return (
    <section id="menu-section" className="py-16 md:py-24 bg-[#1A1410]">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="font-fraunces italic text-[#C9933A] text-sm mb-1 tracking-widest">
              Made fresh daily
            </p>
            <h2 className="font-bricolage font-black text-[#F5EFE6] text-3xl md:text-4xl tracking-tight">
              {activeCategory ? categoryLabels[activeCategory] || "OUR MENU" : "OUR MENU"}
            </h2>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#231C17] border border-[#3A2C22] text-[#EDD9A3]/60 text-xs font-jakarta">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>{items.length} items</span>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {items.map((item, i) => (
            <MenuItemCard key={item.id} item={item} index={i} onClick={() => onItemClick(item)} />
          ))}
        </div>

        {items.length === 0 && (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🍽️</div>
            <p className="font-bricolage font-bold text-[#EDD9A3]/40 text-lg">
              No items found in this category
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

function MenuItemCard({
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
      className="group cursor-pointer"
      style={{
        animation: `fade-slide-up 0.5s ease-out forwards`,
        animationDelay: `${index * 60}ms`,
        opacity: 0,
      }}
      onClick={onClick}
    >
      <div className="h-full rounded-2xl overflow-hidden bg-[#231C17] border border-[#3A2C22] hover:border-[#C9933A]/50 transition-all duration-200 hover:shadow-[0_8px_32px_rgba(201,147,58,0.15)] group-hover:-translate-y-1 flex flex-col">
        {/* Image */}
        <div className="relative h-48 overflow-hidden">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#231C17]/60 to-transparent" />

          {item.badge && (
            <span className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bricolage font-bold ${
              item.badge === "Best Seller" ? "bg-[#E4002B] text-white" :
              item.badge === "Popular" ? "bg-[#E4002B] text-white" :
              item.badge === "Chef's Choice" ? "bg-[#C9933A] text-[#1A1410]" :
              item.badge === "Premium" ? "bg-[#C9933A] text-[#1A1410]" :
              "bg-[#231C17] text-[#EDD9A3] border border-[#C9933A]/40"
            }`}>
              {item.badge}
            </span>
          )}

          {/* Rating overlay */}
          <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-[#1A1410]/80 backdrop-blur-sm px-2 py-1 rounded-full border border-[#3A2C22]">
            <Star className="w-3 h-3 text-[#C9933A] fill-[#C9933A]" />
            <span className="font-bricolage font-bold text-[#F5EFE6] text-xs">{item.rating}</span>
            <span className="font-jakarta text-[#EDD9A3]/40 text-[10px]">({item.reviews})</span>
          </div>
        </div>

        {/* Info */}
        <div className="p-4 flex flex-col flex-1">
          <h3 className="font-bricolage font-bold text-[#F5EFE6] text-sm leading-tight mb-1.5 group-hover:text-[#C9933A] transition-colors">
            {item.name}
          </h3>
          <p className="font-jakarta text-[#EDD9A3]/50 text-xs leading-relaxed flex-1 line-clamp-2 mb-4">
            {item.description}
          </p>

          <div className="flex items-center justify-between">
            <div>
              <span className="font-bricolage font-black text-[#F5EFE6] text-xl">
                Rs. {item.price.toLocaleString()}
              </span>
              {item.hasCrustOption && (
                <p className="font-jakarta text-[#EDD9A3]/30 text-[10px] mt-0.5">
                  +100 Whole Wheat
                </p>
              )}
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onClick();
              }}
              className="btn-press flex items-center gap-1.5 bg-[#E4002B] hover:bg-[#c8001f] text-white text-xs font-bricolage font-bold px-3 py-2 rounded-full transition-colors duration-200 shadow-[0_2px_10px_rgba(228,0,43,0.3)]"
            >
              <Plus className="w-3.5 h-3.5" />
              Add
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
