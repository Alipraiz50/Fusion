"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { 
  ShoppingBag, ArrowRight, Play, Menu, X, 
  Search, Heart, Star, ArrowUpRight 
} from 'lucide-react';

// --- DATA ---
const CATEGORIES = ["All", "New Arrivals", "Best Sellers", "Accessories", "Footwear"];

const PRODUCTS = [
  { 
    id: 1, 
    name: "Oxford Wool Coat", 
    price: "$349.00", 
    category: "New Arrivals", 
    img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800&auto=format&fit=crop", 
    rating: 4.9 
  },
  { 
    id: 2, 
    name: "Vanguard Runners", 
    price: "$189.00", 
    category: "Footwear", 
    img: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?q=80&w=800&auto=format&fit=crop", 
    rating: 4.7 
  },
  { 
    id: 2, 
    name: "Vanguard Runners", 
    price: "$189.00", 
    category: "Footwear", 
    img: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?q=80&w=800&auto=format&fit=crop", 
    rating: 4.7 
  },
  { 
    id: 4, 
    name: "Obsidian Chronograph", 
    price: "$450.00", 
    category: "Accessories", 
    img: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?q=80&w=800&auto=format&fit=crop", 
    rating: 5.0 
  },
  { 
    id: 5, 
    name: "Urban Tech Hoodie", 
    price: "$95.00", 
    category: "New Arrivals", 
    img: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=800&auto=format&fit=crop", 
    rating: 4.5 
  },
  { 
    id: 6, 
    name: "Aviator Classic", 
    price: "$160.00", 
    category: "Accessories", 
    img: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=800&auto=format&fit=crop", 
    rating: 4.6 
  },
  { 
    id: 7, 
    name: "Italian Leather Bag", 
    price: "$299.00", 
    category: "Best Sellers", 
    img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=800&auto=format&fit=crop", 
    rating: 4.9 
  },
  { 
    id: 8, 
    name: "Chelsea Suede Boot", 
    price: "$210.00", 
    category: "Footwear", 
    img: "https://images.unsplash.com/photo-1620138546344-7b2c38516edf?q=80&w=800&auto=format&fit=crop", 
    rating: 4.8 
  },
];

// --- ANIMATIONS ---
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: "easeOut" } 
  }
};

const stagger: Variants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1, 
    transition: { staggerChildren: 0.1 } 
  }
};

// --- COMPONENTS ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled 
        ? 'bg-white/90 backdrop-blur-md py-4 shadow-sm border-b border-gray-100' 
        : 'bg-white/50 backdrop-blur-sm py-4 md:py-6'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 flex justify-between items-center">
        <div className="text-2xl font-serif font-bold tracking-wider text-black relative z-50">
          FUSION<span className="text-blue-600">.</span>
        </div>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-10 text-sm font-bold uppercase tracking-widest text-gray-600">
          {["New", "Men", "Women", "Accessories", "Editorial"].map((item) => (
            <a key={item} href="#" className="hover:text-black transition relative group">
              {item}
              <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-black transition-all group-hover:w-full"></span>
            </a>
          ))}
        </div>

        <div className="flex items-center space-x-6 relative z-50">
          <Search className="w-5 h-5 text-gray-600 hover:text-black cursor-pointer transition hidden sm:block" />
          <div className="relative group cursor-pointer">
            <ShoppingBag className="w-5 h-5 text-gray-600 hover:text-black transition" />
            <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">2</span>
          </div>
          <button className="md:hidden p-1" onClick={() => setMobileMenu(!mobileMenu)}>
            {mobileMenu ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenu && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: '100vh' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden fixed top-0 left-0 w-full bg-white pt-24 px-6 overflow-hidden z-40"
          >
            <div className="flex flex-col space-y-6 text-center">
              {["New Arrivals", "Men", "Women", "Accessories", "Editorial"].map(item => (
                <a key={item} href="#" className="text-2xl font-serif text-black py-2 border-b border-gray-100" onClick={() => setMobileMenu(false)}>
                  {item}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-[100svh] flex items-center pt-20 pb-10 bg-gray-50 overflow-hidden">
      {/* Subtle Background Graphic */}
      <div className="absolute right-0 top-0 w-2/3 md:w-1/2 h-full bg-white/50 skew-x-12 transform translate-x-20 pointer-events-none"></div>

      <div className="max-w-[1400px] mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Text Section */}
        <div className="lg:col-span-5 order-2 lg:order-1">
          <motion.div variants={stagger} initial="hidden" animate="visible">
            <motion.div variants={fadeInUp} className="flex items-center gap-2 mb-6">
              <span className="h-px w-12 bg-black"></span>
              <span className="text-xs md:text-sm font-bold tracking-widest uppercase text-gray-500">Spring Collection 2025</span>
            </motion.div>
            
            <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-black leading-[0.95] mb-6 md:mb-8">
              Refined <br/> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-400 italic pr-2">Elegance</span> <br/> 
              Daily.
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-gray-600 text-base md:text-lg mb-8 md:mb-10 max-w-md leading-relaxed font-medium">
              Experience the perfect fusion of comfort and high fashion. Designed in Milan, worn worldwide.
            </motion.p>
            
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <button className="bg-black text-white px-8 md:px-10 py-4 rounded-full font-bold hover:bg-gray-800 transition duration-300 flex items-center justify-center shadow-xl hover:shadow-2xl transform hover:-translate-y-1">
                Shop Now <ArrowRight className="ml-2 w-4 h-4" />
              </button>
              <button className="px-8 md:px-10 py-4 rounded-full font-bold text-black border border-gray-200 hover:border-black transition bg-white justify-center">
                View Lookbook
              </button>
            </motion.div>
          </motion.div>
        </div>

        {/* Image Section */}
        <div className="lg:col-span-7 relative h-[50vh] lg:h-[800px] w-full order-1 lg:order-2">
           {/* Large Background Text */}
           <h2 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] lg:text-[18vw] font-serif font-bold text-gray-200/50 select-none z-0 leading-none pointer-events-none">
            FUSION
          </h2>

          {/* Floating Images - Responsive Positioning */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="absolute right-0 lg:right-10 top-0 lg:top-10 w-[55%] lg:w-[400px] h-[80%] lg:h-[580px] z-10"
          >
            <div className="relative w-full h-full rounded-3xl lg:rounded-[2rem] overflow-hidden shadow-2xl">
              {/* USING STANDARD IMG TAG TO BYPASS NEXT.JS CONFIG */}
              <img 
                src="https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?q=80&w=800&auto=format&fit=crop" 
                alt="Male Fashion" 
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="absolute left-0 lg:left-20 bottom-0 lg:bottom-20 w-[50%] lg:w-[340px] h-[60%] lg:h-[450px] z-20"
          >
             <div className="relative w-full h-full rounded-3xl lg:rounded-[2rem] overflow-hidden shadow-2xl border-4 lg:border-8 border-gray-50">
              {/* USING STANDARD IMG TAG TO BYPASS NEXT.JS CONFIG */}
              <img 
                src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop" 
                alt="Female Fashion" 
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Marquee = () => {
  return (
    <div className="bg-black py-4 md:py-5 overflow-hidden whitespace-nowrap border-y border-gray-800">
      <motion.div 
        animate={{ x: ["0%", "-100%"] }}
        transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
        className="inline-block text-white font-serif text-xl md:text-2xl italic tracking-widest pl-4"
      >
        NEW SEASON ARRIVALS • FREE GLOBAL SHIPPING • SUSTAINABLE FABRICS • NEW SEASON ARRIVALS • FREE GLOBAL SHIPPING • SUSTAINABLE FABRICS • 
      </motion.div>
    </div>
  );
};

const ProductSection = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts = activeCategory === "All" 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <section className="py-16 md:py-24 px-6 bg-white">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div className="w-full md:w-auto">
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-black mb-3">
              Curated Collection
            </h2>
            <p className="text-gray-500">Timeless pieces for the modern individual.</p>
          </div>
          
          {/* Filter Buttons - Scrollable on mobile */}
          <div className="w-full md:w-auto overflow-x-auto pb-2 md:pb-0 mt-6 md:mt-0">
            <div className="flex gap-2 min-w-max">
              {CATEGORIES.map(cat => (
                <button 
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2 rounded-full text-sm font-bold transition-all border whitespace-nowrap ${
                    activeCategory === cat 
                    ? 'bg-black text-white border-black' 
                    : 'bg-white text-gray-600 border-gray-200 hover:border-black hover:text-black'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
        >
          <AnimatePresence>
            {filteredProducts.map((product) => (
              <motion.div 
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                key={product.id} 
                className="group cursor-pointer"
              >
                {/* Image Card */}
                <div className="relative h-[350px] md:h-[420px] bg-gray-100 rounded-xl overflow-hidden mb-5">
                  {/* USING STANDARD IMG TAG */}
                  <img 
                    src={product.img} 
                    alt={product.name} 
                    className="absolute inset-0 w-full h-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  
                  {/* Hover Actions */}
                  <div className="hidden md:flex absolute top-4 right-4 flex-col gap-2 translate-x-10 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition duration-300">
                    <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-black hover:text-white transition">
                      <Heart className="w-5 h-5" />
                    </button>
                    <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-black hover:text-white transition">
                      <ShoppingBag className="w-5 h-5" />
                    </button>
                  </div>
                  
                  {/* Mobile Quick Add */}
                  <div className="absolute top-4 right-4 flex md:hidden flex-col gap-2">
                    <button className="w-8 h-8 bg-white/90 rounded-full flex items-center justify-center shadow-md">
                      <Heart className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="absolute bottom-0 left-0 w-full bg-white/90 backdrop-blur p-4 translate-y-0 md:translate-y-full md:group-hover:translate-y-0 transition duration-300 border-t border-gray-100">
                    <div className="flex justify-between items-center">
                        <span className="text-xs font-bold uppercase tracking-wider">Add to Cart</span>
                        <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>

                {/* Product Info */}
                <div>
                  <div className="flex justify-between items-start">
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition font-serif line-clamp-1">{product.name}</h3>
                    <span className="font-medium text-gray-900">{product.price}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1 mb-2 uppercase tracking-wide">{product.category}</p>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-3 h-3 ${i < Math.floor(product.rating) ? 'text-black fill-black' : 'text-gray-200'}`} />
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        <div className="text-center mt-16">
           <button className="inline-block border-b border-black pb-1 text-lg font-serif italic hover:text-gray-600 transition">
             Discover More
           </button>
        </div>
      </div>
    </section>
  );
};

const Editorial = () => {
  return (
    <section className="py-16 md:py-20 bg-gray-50">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center">
            <div className="order-2 lg:order-1 space-y-6 md:space-y-8">
                <h2 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold leading-none">
                    The Art of <br/> <span className="italic text-gray-500">Simplicity</span>
                </h2>
                <p className="text-lg md:text-xl text-gray-600 leading-relaxed border-l-2 border-black pl-6">
                    We believe that true luxury lies in the details. Our latest editorial explores the intersection of minimalistic architecture and fluid fashion design.
                </p>
                <div className="grid grid-cols-2 gap-8">
                    <div>
                        <p className="text-3xl md:text-4xl font-bold mb-1">01.</p>
                        <p className="text-xs md:text-sm text-gray-500 uppercase tracking-wider">Concept</p>
                    </div>
                    <div>
                        <p className="text-3xl md:text-4xl font-bold mb-1">02.</p>
                        <p className="text-xs md:text-sm text-gray-500 uppercase tracking-wider">Creation</p>
                    </div>
                </div>
                <button className="bg-black text-white px-8 py-3 rounded-full font-bold hover:bg-blue-600 transition w-full md:w-auto">
                    Read the Story
                </button>
            </div>

            <div className="order-1 lg:order-2 relative h-[400px] md:h-[600px] rounded-2xl overflow-hidden shadow-2xl">
                {/* USING STANDARD IMG TAG */}
                <img 
                    src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=1200"
                    alt="Editorial Fashion"
                    className="absolute inset-0 w-full h-full object-cover hover:scale-105 transition duration-700"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/10 group hover:bg-black/20 transition pointer-events-none">
                    <div className="w-16 h-16 md:w-20 md:h-20 bg-white/30 backdrop-blur rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition pointer-events-auto">
                        <Play className="w-6 h-6 md:w-8 md:h-8 text-white fill-white ml-1" />
                    </div>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

const Newsletter = () => {
    return (
        <section className="py-16 md:py-24 bg-black text-white text-center px-6 relative overflow-hidden">
            <div className="max-w-2xl mx-auto relative z-10">
                <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Join the Community</h2>
                <p className="text-gray-400 mb-8 px-4">Sign up for early access to drops and exclusive offers.</p>
                <div className="flex flex-col sm:flex-row gap-3 px-4 md:px-0">
                    <input type="email" placeholder="Your email address" className="flex-1 px-6 py-4 rounded-full bg-white/10 border border-gray-800 text-white focus:outline-none focus:border-white transition placeholder:text-gray-500" />
                    <button className="px-8 py-4 rounded-full bg-white text-black font-bold hover:bg-gray-200 transition">Subscribe</button>
                </div>
            </div>
        </section>
    )
}

const Footer = () => {
  return (
    <footer className="bg-white pt-16 md:pt-20 pb-10 px-6 border-t border-gray-200">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 mb-16">
        <div className="col-span-1 sm:col-span-2 md:col-span-1">
          <h2 className="text-3xl font-serif font-bold mb-6">FUSION.</h2>
          <p className="text-gray-500 text-sm leading-relaxed">
            Elevating everyday essentials through craftsmanship and contemporary design.
          </p>
        </div>
        <div>
            <h4 className="font-bold mb-4">Shop</h4>
            <ul className="space-y-2 text-sm text-gray-600">
                <li className="hover:text-black cursor-pointer">New Arrivals</li>
                <li className="hover:text-black cursor-pointer">Men</li>
                <li className="hover:text-black cursor-pointer">Women</li>
            </ul>
        </div>
        <div>
            <h4 className="font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-gray-600">
                <li className="hover:text-black cursor-pointer">About</li>
                <li className="hover:text-black cursor-pointer">Sustainability</li>
                <li className="hover:text-black cursor-pointer">Contact</li>
            </ul>
        </div>
        <div>
            <h4 className="font-bold mb-4">Social</h4>
            <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-black hover:text-white transition cursor-pointer">IG</div>
                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-black hover:text-white transition cursor-pointer">TW</div>
            </div>
        </div>
      </div>
      <div className="max-w-[1400px] mx-auto border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400">
        <p>© 2025 FUSION Inc.</p>
        <div className="flex gap-4">
            <span>Privacy</span>
            <span>Terms</span>
        </div>
      </div>
    </footer>
  );
};

export default function Home() {
  return (
    <main className="bg-white min-h-screen text-gray-900 selection:bg-black selection:text-white">
      <Navbar />
      <Hero />
      <Marquee />
      <ProductSection />
      <Editorial />
      <Newsletter />
      <Footer />
    </main>
  );
}