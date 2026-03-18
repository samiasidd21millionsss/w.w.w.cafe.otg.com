import { X, Minus, Plus, ShoppingCart, Trash2, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CartDrawer() {
  const { cartItems, cartTotal, isCartOpen, closeCart, updateQuantity, removeFromCart, clearCart } = useCart();

  const deliveryFee = cartTotal > 0 ? 150 : 0;
  const total = cartTotal + deliveryFee;

  return (
    <>
      {/* Overlay */}
      {isCartOpen && (
        <div
          className="fixed inset-0 z-[70] bg-[#0A0805]/70 backdrop-blur-sm"
          onClick={closeCart}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md z-[75] bg-[#231C17] border-l border-[#3A2C22] flex flex-col transition-transform duration-300 ${
          isCartOpen ? "translate-x-0" : "translate-x-full"
        }`}
        style={{
          boxShadow: isCartOpen ? "-8px 0 40px rgba(0,0,0,0.5)" : "none",
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#3A2C22] bg-[#1A1410]">
          <div className="flex items-center gap-3">
            <ShoppingCart className="w-5 h-5 text-[#C9933A]" />
            <h2 className="font-bricolage font-black text-[#F5EFE6] text-lg">
              YOUR CART
            </h2>
            {cartItems.length > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-[#E4002B] text-white text-xs font-bricolage font-bold">
                {cartItems.reduce((s, i) => s + i.quantity, 0)}
              </span>
            )}
          </div>
          <button
            onClick={closeCart}
            className="w-9 h-9 rounded-full bg-[#231C17] border border-[#3A2C22] flex items-center justify-center hover:border-[#C9933A] transition-colors"
          >
            <X className="w-4 h-4 text-[#F5EFE6]" />
          </button>
        </div>

        {/* Content */}
        {cartItems.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 px-6">
            <div className="text-6xl">🛒</div>
            <h3 className="font-bricolage font-bold text-[#F5EFE6] text-xl text-center">
              Your cart is empty
            </h3>
            <p className="font-jakarta text-[#EDD9A3]/40 text-sm text-center max-w-[200px]">
              Add some delicious items from our menu
            </p>
            <button
              onClick={closeCart}
              className="btn-press mt-2 px-6 py-3 bg-[#E4002B] hover:bg-[#c8001f] text-white font-bricolage font-bold text-sm uppercase tracking-wider rounded-full transition-colors"
            >
              Browse Menu
            </button>
          </div>
        ) : (
          <>
            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto py-4 px-6 space-y-3">
              {cartItems.map((cartItem) => {
                const crustExtra = cartItem.crustOption === "wheat" ? 100 : 0;
                const itemPrice = cartItem.item.price + crustExtra;
                return (
                  <div
                    key={`${cartItem.item.id}-${cartItem.crustOption}`}
                    className="bg-[#1A1410] rounded-2xl border border-[#3A2C22] p-4 flex gap-3"
                  >
                    {/* Image */}
                    <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                      <img
                        src={cartItem.item.image}
                        alt={cartItem.item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h4 className="font-bricolage font-bold text-[#F5EFE6] text-sm leading-tight">
                            {cartItem.item.name}
                          </h4>
                          {cartItem.crustOption && (
                            <p className="font-jakarta text-[#EDD9A3]/40 text-xs mt-0.5">
                              {cartItem.crustOption === "wheat" ? "Whole Wheat Crust (+Rs. 100)" : "Thin & Crispy"}
                            </p>
                          )}
                        </div>
                        <button
                          onClick={() => removeFromCart(cartItem.item.id)}
                          className="flex-shrink-0 w-6 h-6 rounded-full bg-[#231C17] flex items-center justify-center hover:bg-[#E4002B]/20 transition-colors"
                        >
                          <Trash2 className="w-3 h-3 text-[#EDD9A3]/40 hover:text-[#E4002B]" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        {/* Stepper */}
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateQuantity(cartItem.item.id, cartItem.quantity - 1)}
                            className="w-7 h-7 rounded-full bg-[#231C17] border border-[#3A2C22] flex items-center justify-center hover:border-[#C9933A]/50 transition-colors"
                          >
                            <Minus className="w-3 h-3 text-[#F5EFE6]" />
                          </button>
                          <span className="font-bricolage font-black text-[#F5EFE6] text-sm w-5 text-center">
                            {cartItem.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(cartItem.item.id, cartItem.quantity + 1)}
                            className="w-7 h-7 rounded-full bg-[#E4002B] flex items-center justify-center hover:bg-[#c8001f] transition-colors"
                          >
                            <Plus className="w-3 h-3 text-white" />
                          </button>
                        </div>
                        <span className="font-bricolage font-black text-[#F5EFE6] text-sm">
                          Rs. {(itemPrice * cartItem.quantity).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Footer */}
            <div className="px-6 pb-6 pt-4 border-t border-[#3A2C22] bg-[#1A1410] space-y-3">
              {/* Summary */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-jakarta text-[#EDD9A3]/60 text-sm">Subtotal</span>
                  <span className="font-bricolage font-bold text-[#F5EFE6] text-sm">Rs. {cartTotal.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-jakarta text-[#EDD9A3]/60 text-sm">Delivery Fee</span>
                  <span className="font-bricolage font-bold text-[#F5EFE6] text-sm">Rs. {deliveryFee}</span>
                </div>
                <div className="h-px bg-[#3A2C22]" />
                <div className="flex items-center justify-between">
                  <span className="font-bricolage font-black text-[#F5EFE6] text-base">Total</span>
                  <span className="font-bricolage font-black text-[#C9933A] text-xl">Rs. {total.toLocaleString()}</span>
                </div>
              </div>

              {/* Actions */}
              <button className="btn-press w-full flex items-center justify-between bg-[#E4002B] hover:bg-[#c8001f] text-white font-bricolage font-black text-sm uppercase tracking-widest px-6 py-4 rounded-2xl transition-colors shadow-[0_4px_20px_rgba(228,0,43,0.4)]">
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => { clearCart(); closeCart(); }}
                className="w-full text-center font-jakarta text-[#EDD9A3]/40 text-xs hover:text-[#EDD9A3]/70 transition-colors py-1"
              >
                Clear cart
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}
