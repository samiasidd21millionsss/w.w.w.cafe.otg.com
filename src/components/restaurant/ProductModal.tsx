import { useState } from "react";
import { X, Star, Minus, Plus, ShoppingCart } from "lucide-react";
import { MenuItem } from "@/data/menu";
import { useCart } from "@/context/CartContext";

interface ProductModalProps {
  item: MenuItem | null;
  onClose: () => void;
}

export default function ProductModal({ item, onClose }: ProductModalProps) {
  const { addToCart, openCart } = useCart();
  const [crustOption, setCrustOption] = useState<"thin" | "wheat">("thin");
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);

  if (!item) return null;

  const finalPrice = (item.price + (crustOption === "wheat" ? 100 : 0)) * quantity;

  const handleAddToCart = () => {
    setAdding(true);
    addToCart(item, quantity, item.hasCrustOption ? crustOption : undefined);
    setTimeout(() => {
      setAdding(false);
      onClose();
      openCart();
    }, 600);
  };

  return (
    <div
      className="fixed inset-0 z-[80] flex items-end md:items-center justify-center"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-[#0A0805]/80 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative z-10 w-full md:max-w-lg bg-[#231C17] rounded-t-3xl md:rounded-3xl overflow-hidden border border-[#3A2C22] shadow-[0_-8px_60px_rgba(0,0,0,0.6)] max-h-[90vh] overflow-y-auto animate-fade-slide-up">
        {/* Image */}
        <div className="relative h-60 md:h-72 overflow-hidden">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#231C17] via-transparent to-transparent" />
          {/* Amber glow */}
          <div className="absolute inset-0 bg-radial-gradient pointer-events-none" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#1A1410]/80 backdrop-blur-sm border border-[#3A2C22] flex items-center justify-center hover:border-[#C9933A] transition-colors"
          >
            <X className="w-4 h-4 text-[#F5EFE6]" />
          </button>

          {/* Badge */}
          {item.badge && (
            <span className="absolute top-4 left-4 px-2.5 py-1 rounded-full bg-[#E4002B] text-white text-[10px] font-bricolage font-bold">
              {item.badge}
            </span>
          )}

          {/* Rating on image */}
          <div className="absolute bottom-4 left-4 flex items-center gap-1.5 bg-[#1A1410]/80 backdrop-blur-sm px-3 py-1.5 rounded-full border border-[#3A2C22]">
            <Star className="w-3.5 h-3.5 text-[#C9933A] fill-[#C9933A]" />
            <span className="font-bricolage font-bold text-[#F5EFE6] text-sm">{item.rating}</span>
            <span className="font-jakarta text-[#EDD9A3]/50 text-xs">({item.reviews} reviews)</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Title & Price */}
          <div className="flex items-start justify-between gap-4 mb-3">
            <h2 className="font-bricolage font-black text-[#F5EFE6] text-2xl leading-tight">
              {item.name}
            </h2>
            <span className="font-bricolage font-black text-[#F5EFE6] text-2xl whitespace-nowrap">
              Rs. {item.price.toLocaleString()}
            </span>
          </div>

          <p className="font-jakarta text-[#EDD9A3]/60 text-sm leading-relaxed mb-6">
            {item.description}
          </p>

          {/* Crust Options (Pizzas only) */}
          {item.hasCrustOption && (
            <div className="mb-6">
              <h3 className="font-bricolage font-bold text-[#EDD9A3] text-xs uppercase tracking-widest mb-3">
                Choose Crust
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setCrustOption("thin")}
                  className={`p-3 rounded-xl border text-left transition-all duration-200 ${
                    crustOption === "thin"
                      ? "border-[#C9933A] bg-[#C9933A]/10"
                      : "border-[#3A2C22] bg-[#1A1410] hover:border-[#C9933A]/50"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bricolage font-bold text-[#F5EFE6] text-sm">Thin & Crispy</span>
                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                      crustOption === "thin" ? "border-[#C9933A] bg-[#C9933A]" : "border-[#3A2C22]"
                    }`}>
                      {crustOption === "thin" && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                    </div>
                  </div>
                  <span className="font-jakarta text-[#EDD9A3]/40 text-xs">Classic & light</span>
                </button>

                <button
                  onClick={() => setCrustOption("wheat")}
                  className={`p-3 rounded-xl border text-left transition-all duration-200 ${
                    crustOption === "wheat"
                      ? "border-[#C9933A] bg-[#C9933A]/10"
                      : "border-[#3A2C22] bg-[#1A1410] hover:border-[#C9933A]/50"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bricolage font-bold text-[#F5EFE6] text-sm">Whole Wheat</span>
                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                      crustOption === "wheat" ? "border-[#C9933A] bg-[#C9933A]" : "border-[#3A2C22]"
                    }`}>
                      {crustOption === "wheat" && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                    </div>
                  </div>
                  <span className="font-jakarta text-[#EDD9A3]/40 text-xs">+Rs. 100 · Healthier</span>
                </button>
              </div>
            </div>
          )}

          {/* Quantity */}
          <div className="mb-6">
            <h3 className="font-bricolage font-bold text-[#EDD9A3] text-xs uppercase tracking-widest mb-3">
              Quantity
            </h3>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="btn-press w-10 h-10 rounded-full bg-[#1A1410] border border-[#3A2C22] hover:border-[#C9933A]/50 flex items-center justify-center transition-colors"
                disabled={quantity <= 1}
              >
                <Minus className="w-4 h-4 text-[#F5EFE6]" />
              </button>
              <span className="font-bricolage font-black text-[#F5EFE6] text-2xl w-8 text-center">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="btn-press w-10 h-10 rounded-full bg-[#E4002B] hover:bg-[#c8001f] flex items-center justify-center transition-colors shadow-[0_2px_10px_rgba(228,0,43,0.3)]"
              >
                <Plus className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>

          {/* Add to Cart */}
          <button
            onClick={handleAddToCart}
            disabled={adding}
            className="btn-press w-full flex items-center justify-between bg-[#E4002B] hover:bg-[#c8001f] text-white font-bricolage font-black uppercase tracking-wider px-6 py-4 rounded-2xl transition-colors duration-200 shadow-[0_4px_20px_rgba(228,0,43,0.4)] disabled:opacity-70"
          >
            <span className="flex items-center gap-2">
              <ShoppingCart className="w-4 h-4" />
              {adding ? "Adding..." : "Add to Cart"}
            </span>
            <span className="font-bricolage font-black text-lg">
              Rs. {finalPrice.toLocaleString()}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
