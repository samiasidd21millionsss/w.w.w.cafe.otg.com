import { useState, useMemo } from "react";
import { CartProvider } from "@/context/CartContext";
import Header from "@/components/restaurant/Header";
import HeroSlider from "@/components/restaurant/HeroSlider";
import CategoryGrid from "@/components/restaurant/CategoryGrid";
import BestSellers from "@/components/restaurant/BestSellers";
import ReorderBanner from "@/components/restaurant/ReorderBanner";
import MenuSection from "@/components/restaurant/MenuSection";
import ProductModal from "@/components/restaurant/ProductModal";
import CartDrawer from "@/components/restaurant/CartDrawer";
import Footer from "@/components/restaurant/Footer";
import { MenuItem, menuItems } from "@/data/menu";

function CafeOTGApp() {
  const [orderMode, setOrderMode] = useState<"delivery" | "pickup" | "merch">("delivery");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  const filteredItems = useMemo(() => {
    if (!activeCategory) return menuItems;
    if (activeCategory === "everyday") {
      return menuItems.filter((m) => m.category === "combos" || m.price <= 500);
    }
    return menuItems.filter((m) => m.category === activeCategory);
  }, [activeCategory]);

  const handleCategoryClick = (categoryId: string) => {
    setActiveCategory(activeCategory === categoryId ? null : categoryId);
    setTimeout(() => {
      document.getElementById("menu-section")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const handleItemClick = (item: MenuItem) => {
    setSelectedItem(item);
  };

  return (
    <div className="min-h-screen bg-[#1A1410]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <Header orderMode={orderMode} setOrderMode={setOrderMode} />
      <div className="h-16" />
      <main>
        <HeroSlider onOrderNow={handleItemClick} menuItems={menuItems} />
        <CategoryGrid activeCategory={activeCategory} onCategoryClick={handleCategoryClick} />
        <BestSellers onItemClick={handleItemClick} />
        <ReorderBanner />
        <MenuSection items={filteredItems} activeCategory={activeCategory} onItemClick={handleItemClick} />
      </main>
      <Footer />
      <CartDrawer />
      {selectedItem && (
        <ProductModal item={selectedItem} onClose={() => setSelectedItem(null)} />
      )}
    </div>
  );
}

function Home() {
  return (
    <CartProvider>
      <CafeOTGApp />
    </CartProvider>
  );
}

export default Home;
