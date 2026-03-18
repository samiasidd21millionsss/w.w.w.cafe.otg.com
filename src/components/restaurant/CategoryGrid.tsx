import { categories, Category } from "@/data/menu";

interface CategoryGridProps {
  activeCategory: string | null;
  onCategoryClick: (categoryId: string) => void;
}

export default function CategoryGrid({ activeCategory, onCategoryClick }: CategoryGridProps) {
  return (
    <section className="py-16 md:py-24 bg-[#1A1410]">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="font-fraunces italic text-[#C9933A] text-sm mb-2 tracking-widest">
            What are you craving?
          </p>
          <h2 className="font-bricolage font-black text-[#F5EFE6] text-3xl md:text-5xl tracking-tight">
            EXPLORE MENU
          </h2>
          <div className="mt-3 w-16 h-0.5 bg-[#C9933A] mx-auto rounded-full" />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat, i) => (
            <CategoryCard
              key={cat.id}
              category={cat}
              index={i}
              isActive={activeCategory === cat.id}
              onClick={() => onCategoryClick(cat.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function CategoryCard({
  category,
  index,
  isActive,
  onClick,
}: {
  category: Category;
  index: number;
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`group relative overflow-hidden rounded-2xl border transition-all duration-200 cursor-pointer card-hover text-left ${
        isActive
          ? "border-[#C9933A] shadow-[0_8px_32px_rgba(201,147,58,0.3)]"
          : "border-[#3A2C22] hover:border-[#C9933A]/50"
      }`}
      style={{
        animation: `fade-slide-up 0.5s ease-out forwards`,
        animationDelay: `${index * 60}ms`,
        opacity: 0,
      }}
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-[#231C17]">
        <img
          src={category.image}
          alt={category.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1410] via-[#1A1410]/20 to-transparent" />

        {/* Active indicator */}
        {isActive && (
          <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-[#E4002B] flex items-center justify-center">
            <span className="text-white text-[8px] font-bold">✓</span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="bg-[#231C17] px-3 py-3">
        <div className="text-lg mb-0.5">{category.icon}</div>
        <p className="font-bricolage font-bold text-[#F5EFE6] text-xs leading-tight group-hover:text-[#C9933A] transition-colors">
          {category.name}
        </p>
        <p className="font-jakarta text-[#EDD9A3]/40 text-[10px] mt-0.5">
          {category.count} items
        </p>
      </div>
    </button>
  );
}
