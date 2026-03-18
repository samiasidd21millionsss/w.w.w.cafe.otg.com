import { useState, useEffect } from "react";
import { ShoppingCart, Menu, X, Truck, Store, ShoppingBag, Instagram, Facebook, Youtube } from "lucide-react";
import { useCart } from "@/context/CartContext";

interface HeaderProps {
  orderMode: "delivery" | "pickup" | "merch";
  setOrderMode: (mode: "delivery" | "pickup" | "merch") => void;
}

export default function Header({ orderMode, setOrderMode }: HeaderProps) {
  const { cartCount, openCart } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [badgeAnim, setBadgeAnim] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (cartCount > 0) {
      setBadgeAnim(true);
      const t = setTimeout(() => setBadgeAnim(false), 400);
      return () => clearTimeout(t);
    }
  }, [cartCount]);

  const navLinks = ["Menu", "About", "Contact", "Track Order"];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#1A1410]/95 backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.4)]"
            : "bg-[#1A1410]"
        }`}
      >
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <div className="flex items-center gap-1">
              <span className="font-fraunces italic text-[#C9933A] text-2xl font-bold tracking-tight">Café</span>
              <span className="font-bricolage font-900 text-[#F5EFE6] text-2xl font-black tracking-widest">OTG</span>
            </div>
          </div>

          {/* Order Mode Pills - Desktop */}
          <div className="hidden md:flex items-center bg-[#2A1F18] rounded-full p-1 border border-[#3A2C22]">
            {(["delivery", "pickup", "merch"] as const).map((mode) => {
              const icons = {
                delivery: <Truck className="w-3.5 h-3.5" />,
                pickup: <Store className="w-3.5 h-3.5" />,
                merch: <ShoppingBag className="w-3.5 h-3.5" />,
              };
              return (
                <button
                  key={mode}
                  onClick={() => setOrderMode(mode)}
                  className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bricolage font-semibold uppercase tracking-wider transition-all duration-200 ${
                    orderMode === mode
                      ? "bg-[#E4002B] text-white shadow-md"
                      : "text-[#EDD9A3]/60 hover:text-[#EDD9A3]"
                  }`}
                >
                  {icons[mode]}
                  {mode}
                </button>
              );
            })}
          </div>

          {/* Nav Links - Desktop */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link}
                href="#"
                className="font-jakarta text-sm text-[#EDD9A3]/70 hover:text-[#C9933A] transition-colors duration-200"
              >
                {link}
              </a>
            ))}
          </nav>

          {/* Cart + Hamburger */}
          <div className="flex items-center gap-3">
            <button
              onClick={openCart}
              className="relative btn-press flex items-center justify-center w-10 h-10 rounded-full bg-[#2A1F18] border border-[#3A2C22] hover:border-[#C9933A] transition-all duration-200"
            >
              <ShoppingCart className="w-4.5 h-4.5 text-[#F5EFE6]" strokeWidth={2} />
              {cartCount > 0 && (
                <span
                  className={`absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#E4002B] text-white text-[10px] font-bricolage font-black flex items-center justify-center ${
                    badgeAnim ? "animate-bounce-badge" : ""
                  }`}
                >
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden flex items-center justify-center w-10 h-10 rounded-full bg-[#2A1F18] border border-[#3A2C22] hover:border-[#C9933A] transition-all duration-200"
            >
              <Menu className="w-4.5 h-4.5 text-[#F5EFE6]" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[100] bg-[#1A1410] flex flex-col">
          <div className="flex items-center justify-between px-6 py-5 border-b border-[#3A2C22]">
            <div className="flex items-center gap-1">
              <span className="font-fraunces italic text-[#C9933A] text-2xl font-bold">Café</span>
              <span className="font-bricolage text-[#F5EFE6] text-2xl font-black tracking-widest">OTG</span>
            </div>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="w-10 h-10 rounded-full bg-[#2A1F18] border border-[#3A2C22] flex items-center justify-center"
            >
              <X className="w-5 h-5 text-[#F5EFE6]" />
            </button>
          </div>

          {/* Mode Pills */}
          <div className="px-6 pt-6 flex gap-3">
            {(["delivery", "pickup", "merch"] as const).map((mode) => (
              <button
                key={mode}
                onClick={() => {
                  setOrderMode(mode);
                  setMobileMenuOpen(false);
                }}
                className={`flex-1 py-2.5 rounded-full text-xs font-bricolage font-bold uppercase tracking-wider transition-all duration-200 ${
                  orderMode === mode
                    ? "bg-[#E4002B] text-white"
                    : "bg-[#2A1F18] text-[#EDD9A3]/60 border border-[#3A2C22]"
                }`}
              >
                {mode}
              </button>
            ))}
          </div>

          {/* Nav Links */}
          <nav className="flex flex-col gap-2 px-6 pt-8 flex-1">
            {["Menu", "About", "Contact", "Track Order", "Store Locator", "Careers"].map((link, i) => (
              <a
                key={link}
                href="#"
                onClick={() => setMobileMenuOpen(false)}
                className="py-4 text-2xl font-bricolage font-bold text-[#F5EFE6] hover:text-[#C9933A] transition-colors border-b border-[#2A1F18]"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                {link}
              </a>
            ))}
          </nav>

          {/* Social Icons */}
          <div className="px-6 pb-8 flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-[#2A1F18] border border-[#3A2C22] flex items-center justify-center hover:border-[#C9933A] transition-colors">
              <Instagram className="w-4 h-4 text-[#EDD9A3]" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-[#2A1F18] border border-[#3A2C22] flex items-center justify-center hover:border-[#C9933A] transition-colors">
              <Facebook className="w-4 h-4 text-[#EDD9A3]" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-[#2A1F18] border border-[#3A2C22] flex items-center justify-center hover:border-[#C9933A] transition-colors">
              <Youtube className="w-4 h-4 text-[#EDD9A3]" />
            </a>
          </div>
        </div>
      )}
    </>
  );
}
