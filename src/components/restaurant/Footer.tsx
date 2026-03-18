import { Instagram, Facebook, Youtube, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  const quickLinks = [
    "About Us",
    "Privacy Policy",
    "Careers",
    "Contact Us",
    "Store Locator",
    "Track Order",
    "Terms & Conditions",
  ];

  return (
    <footer className="bg-[#0F0C09] border-t border-[#2A1F18]">
      {/* Main Footer */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-1 mb-4">
              <span className="font-fraunces italic text-[#C9933A] text-3xl font-bold">Café</span>
              <span className="font-bricolage text-[#F5EFE6] text-3xl font-black tracking-widest">OTG</span>
            </div>
            <p className="font-jakarta text-[#EDD9A3]/50 text-sm leading-relaxed mb-6 max-w-xs">
              Your favourite late-night pizza, calzone & sheesha destination in Karachi. Open till 4 AM.
            </p>

            {/* Contact Info */}
            <div className="space-y-2 mb-6">
              <div className="flex items-center gap-2 text-[#EDD9A3]/40 text-xs font-jakarta">
                <MapPin className="w-3.5 h-3.5 text-[#C9933A]/60 flex-shrink-0" />
                <span>Kings Street, Scheme 33, Karachi</span>
              </div>
              <div className="flex items-center gap-2 text-[#EDD9A3]/40 text-xs font-jakarta">
                <Phone className="w-3.5 h-3.5 text-[#C9933A]/60 flex-shrink-0" />
                <span>0309 0004285</span>
              </div>
              <div className="flex items-center gap-2 text-[#EDD9A3]/40 text-xs font-jakarta">
                <Mail className="w-3.5 h-3.5 text-[#C9933A]/60 flex-shrink-0" />
                <span>hello@cafeotg.pk</span>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex gap-3">
              {[
                { icon: Instagram, label: "Instagram" },
                { icon: Facebook, label: "Facebook" },
                { icon: Youtube, label: "YouTube" },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-[#231C17] border border-[#3A2C22] flex items-center justify-center hover:border-[#C9933A] hover:bg-[#C9933A]/10 transition-all duration-200"
                >
                  <Icon className="w-4 h-4 text-[#EDD9A3]" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bricolage font-bold text-[#C9933A] text-xs uppercase tracking-widest mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="font-jakarta text-[#EDD9A3]/50 text-sm hover:text-[#C9933A] transition-colors duration-200"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Menu Categories */}
          <div>
            <h3 className="font-bricolage font-bold text-[#C9933A] text-xs uppercase tracking-widest mb-5">
              Our Menu
            </h3>
            <ul className="space-y-3">
              {["Pizzas", "Calzones", "Sheesha", "Drinks", "Combos & Deals", "Everyday Value"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="font-jakarta text-[#EDD9A3]/50 text-sm hover:text-[#C9933A] transition-colors duration-200"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* App Download */}
          <div>
            <h3 className="font-bricolage font-bold text-[#C9933A] text-xs uppercase tracking-widest mb-5">
              Order Online
            </h3>
            <p className="font-jakarta text-[#EDD9A3]/40 text-sm mb-5 leading-relaxed">
              Download our app for faster ordering and exclusive deals.
            </p>
            <div className="space-y-3">
              {/* App Store Badge */}
              <a
                href="#"
                className="flex items-center gap-3 bg-[#231C17] border border-[#3A2C22] hover:border-[#C9933A]/50 rounded-xl px-4 py-3 transition-all duration-200 group"
              >
                <div className="text-2xl">🍎</div>
                <div>
                  <div className="font-jakarta text-[#EDD9A3]/50 text-[10px]">Download on the</div>
                  <div className="font-bricolage font-bold text-[#F5EFE6] text-sm group-hover:text-[#C9933A] transition-colors">App Store</div>
                </div>
              </a>
              {/* Google Play Badge */}
              <a
                href="#"
                className="flex items-center gap-3 bg-[#231C17] border border-[#3A2C22] hover:border-[#C9933A]/50 rounded-xl px-4 py-3 transition-all duration-200 group"
              >
                <div className="text-2xl">▶️</div>
                <div>
                  <div className="font-jakarta text-[#EDD9A3]/50 text-[10px]">Get it on</div>
                  <div className="font-bricolage font-bold text-[#F5EFE6] text-sm group-hover:text-[#C9933A] transition-colors">Google Play</div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#2A1F18] py-5">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="font-jakarta text-[#EDD9A3]/30 text-xs">
            © {new Date().getFullYear()} Cafe OTG. All rights reserved. Made with ❤️ in Karachi.
          </p>
          <div className="flex items-center gap-4">
            {["Privacy Policy", "Terms", "Cookies"].map((item) => (
              <a key={item} href="#" className="font-jakarta text-[#EDD9A3]/30 text-xs hover:text-[#EDD9A3]/60 transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
