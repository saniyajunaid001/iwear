import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, User, Heart, Search, Menu, X, ArrowRight, Instagram, Camera } from 'lucide-react';
import { Category, Product } from './types';
import { PRODUCTS, INFLUENCERS } from './constants';
import { cn } from './lib/utils';
import { VirtualTryOn } from './components/VirtualTryOn';

// --- Components ---

function NavBar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 md:px-12 py-8",
      isScrolled ? "bg-iwear-beige/80 backdrop-blur-md border-b border-iwear-border py-4" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-12">
          <a href="/" className="text-2xl font-black italic uppercase tracking-tighter">IWEAR</a>
          <div className="hidden md:flex items-center gap-8 text-[11px] uppercase tracking-widest font-bold opacity-70">
            <a href="#" className="hover:opacity-100 transition-opacity">Sunglasses</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Prescription</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Lenses</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Collections</a>
          </div>
        </div>
        
        <div className="flex items-center gap-6 text-[11px] font-bold tracking-widest uppercase">
          <button onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })} className="hidden sm:block underline decoration-1 underline-offset-4 cursor-pointer">
            Virtual Mirror
          </button>
          <a href="#" className="flex items-center gap-2">
            Cart (0)
          </a>
          <button className="md:hidden p-2">
            <Menu size={24} />
          </button>
        </div>
      </div>
    </nav>
  );
}

function Hero({ onTryOnClick }: { onTryOnClick: () => void }) {
  return (
    <section className="relative min-h-screen w-full grid grid-cols-1 md:grid-cols-12 overflow-hidden border-b border-iwear-border bg-iwear-beige">
      {/* Left Content */}
      <div className="col-span-1 md:col-span-12 lg:col-span-5 p-8 md:p-16 lg:p-24 flex flex-col justify-center gap-8 md:gap-12 relative z-20">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-6 md:space-y-8"
        >
          <div className="flex items-center gap-3">
            <span className="text-[10px] bg-iwear-ink text-white px-3 py-1 font-bold tracking-[0.2em] uppercase rounded-full">
              Nationwide Delivery
            </span>
          </div>
          
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-[0.85] uppercase">
            See it<br/>Before<br/><span className="text-iwear-accent">You</span><br/>Wear it
          </h1>
          
          <p className="text-base md:text-lg font-medium leading-relaxed opacity-70 max-w-sm">
            Premium eyewear meets AI precision. Experience Pakistan's first real-time virtual try-on for the modern generation.
          </p>

          <div className="flex flex-col gap-6">
            <button 
              onClick={onTryOnClick}
              className="bg-iwear-ink text-white px-10 py-6 text-xs md:text-sm font-bold tracking-widest uppercase hover:bg-black transition-all w-max shadow-2xl hover:scale-105 active:scale-95"
            >
              Try On Frames Now
            </button>
            <p className="text-[10px] font-bold tracking-[0.2em] opacity-40 uppercase">Scan face to find your fit</p>
          </div>
        </motion.div>

        {/* Influencer Widget */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex items-center gap-4 p-5 border border-iwear-border w-max bg-white/50 backdrop-blur rounded-sm"
        >
          <div className="w-12 h-12 bg-iwear-ink text-white rounded-full flex items-center justify-center font-bold text-xs ring-4 ring-white">ZA</div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.15em]">Influencer Pick</p>
            <p className="text-xs font-medium italic opacity-70">Zainab's "Modern Modest" Frame</p>
          </div>
        </motion.div>
      </div>
      
      {/* Right Visual */}
      <div className="col-span-1 md:col-span-12 lg:col-span-7 relative h-[60vh] lg:h-auto bg-[#E9E4DE] border-l border-iwear-border overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center p-6 md:p-16">
          <motion.div 
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2 }}
            className="relative w-full h-full border-4 md:border-[16px] border-white shadow-2xl overflow-hidden"
          >
            {/* Simulation Interface Mockup */}
            <div className="absolute inset-0 bg-neutral-200">
               <img 
                 src="https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=1200" 
                 alt="Model showcase" 
                 className="w-full h-full object-cover"
                 referrerPolicy="no-referrer"
               />
            </div>
            
            <div className="absolute inset-0 p-4 md:p-8 flex flex-col justify-between z-10">
               <div className="flex justify-between items-start">
                  <div className="bg-white/95 backdrop-blur px-4 py-2 rounded-full flex items-center gap-2 border border-black/5">
                    <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse shadow-[0_0_8px_red]"></div>
                    <span className="text-[9px] font-black uppercase tracking-tighter">Live AR Tracking</span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <button className="w-10 h-10 bg-black/80 rounded-full flex items-center justify-center text-white text-lg hover:bg-black transition-colors">+</button>
                    <button className="w-10 h-10 bg-black/80 rounded-full flex items-center justify-center text-white text-lg hover:bg-black transition-colors">▢</button>
                  </div>
               </div>
               
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-10 group cursor-pointer">
                  <div className="w-48 h-1 bg-iwear-accent/20 rounded-full blur-xl animate-pulse" />
               </div>
            </div>
          </motion.div>
        </div>

        {/* Decorative Label */}
        <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-4 origin-center rotate-90 hidden md:flex">
          <span className="text-[9px] font-bold tracking-[0.4em] uppercase opacity-40">iwear AR engine v2.0</span>
          <div className="w-12 h-px bg-iwear-ink opacity-20"></div>
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product, onTryOn }: { product: Product; onTryOn: (p?: Product) => void; key?: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="group"
    >
      <div className="relative aspect-[4/5] bg-white overflow-hidden rounded-2xl mb-4 shadow-sm group-hover:shadow-xl transition-all duration-500">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        {product.trending && (
          <div className="absolute top-4 left-4 px-3 py-1 bg-iwear-gold text-white text-[10px] font-bold uppercase tracking-widest rounded-full z-10">
            Trending
          </div>
        )}
        <div className="absolute top-4 right-4 flex flex-col gap-2 translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
          <button className="p-3 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-colors">
            <Heart size={18} />
          </button>
          <button 
            onClick={() => onTryOn(product)}
            className="p-3 bg-iwear-ink text-white rounded-full shadow-lg hover:bg-black transition-colors"
          >
            <Camera size={18} />
          </button>
        </div>
        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-iwear-ink/80 to-transparent">
          <button className="w-full py-3 bg-white text-iwear-ink rounded-lg text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-iwear-accent hover:text-white transition-colors">
            <ShoppingBag size={14} />
            Add to Bag
          </button>
        </div>
      </div>
      <div>
        <div className="flex justify-between items-start">
          <div>
            <p className="text-[9px] uppercase tracking-widest font-black opacity-30 mb-1">{product.category}</p>
            <h3 className="font-serif text-2xl group-hover:text-iwear-accent transition-colors leading-tight">{product.name}</h3>
          </div>
          <p className="font-bold text-sm tracking-tight">Rs. {product.price.toLocaleString()}</p>
        </div>
      </div>
    </motion.div>
  );
}

// --- App Root ---

export default function App() {
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isTryOnOpen, setIsTryOnOpen] = useState(false);

  const filteredProducts = activeCategory === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  const openTryOn = (p?: Product) => {
    if (p) setSelectedProduct(p);
    else if (!selectedProduct) setSelectedProduct(PRODUCTS[0]);
    setIsTryOnOpen(true);
  };

  return (
    <div className="min-h-screen">
      <NavBar />
      
      <main>
        <Hero onTryOnClick={() => openTryOn()} />
        
        {/* Categories Bar */}
        <div className="py-12 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-4 overflow-x-auto pb-4 no-scrollbar">
              {['All', ...Object.values(Category)].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat as any)}
                  className={cn(
                    "whitespace-nowrap px-8 py-3 rounded-full font-medium transition-all",
                    activeCategory === cat 
                      ? "bg-iwear-ink text-white shadow-lg" 
                      : "bg-white border border-iwear-ink/5 hover:border-iwear-ink/40"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <section className="px-6 py-12 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
            {filteredProducts.map((p) => (
              <ProductCard key={p.id} product={p} onTryOn={openTryOn} />
            ))}
          </div>
        </section>

        {/* Influencer Insight */}
        <section className="bg-iwear-ink text-white py-24 px-6 mt-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 skew-x-12 translate-x-1/2" />
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center relative z-10">
            <div>
              <span className="text-iwear-gold font-bold uppercase tracking-[0.3em] text-xs">Community First</span>
              <h2 className="text-4xl md:text-6xl font-serif mt-4 mb-8 leading-tight italic">Curated by the<br/>ones you follow.</h2>
              <p className="text-lg opacity-60 font-light mb-12">
                Discover exclusive collections co-designed with Pakistan's top trendsetters. Shop the looks they love.
              </p>
              <div className="flex gap-4">
                {INFLUENCERS.map(inf => (
                  <div key={inf.id} className="group relative w-16 h-16 rounded-full overflow-hidden border-2 border-iwear-gold/40 cursor-pointer hover:border-iwear-gold transition-all">
                    <img src={inf.image} alt={inf.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all" referrerPolicy="no-referrer" />
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=800" className="rounded-3xl h-80 w-full object-cover" referrerPolicy="no-referrer" />
                <div className="p-6 bg-white/5 backdrop-blur-xl rounded-3xl">
                  <p className="text-xl font-serif">"The Noor Aviators are my go-to for every morning shoot."</p>
                  <p className="text-sm mt-4 text-iwear-gold">@zarastyles</p>
                </div>
              </div>
              <div className="pt-12 space-y-4">
                <div className="p-6 bg-iwear-gold rounded-3xl text-iwear-ink">
                  <h3 className="text-2xl font-serif font-bold">50K+</h3>
                  <p className="text-sm opacity-80 uppercase tracking-widest font-bold">Style Enthusiasts</p>
                </div>
                <img src="https://images.unsplash.com/photo-1512353087810-25dfcd100962?auto=format&fit=crop&q=80&w=800" className="rounded-3xl h-64 w-full object-cover" referrerPolicy="no-referrer" />
              </div>
            </div>
          </div>
        </section>

        {/* Shipping Banner */}
        <section className="py-20 px-6 max-w-7xl mx-auto">
          <div className="bg-[#e8e4db] rounded-[3rem] p-12 md:p-20 relative overflow-hidden flex flex-col md:flex-row items-center gap-12">
             <div className="flex-1 space-y-6">
                <h2 className="text-4xl md:text-5xl font-serif">Across Pakistan,<br/>to your doorstep.</h2>
                <p className="opacity-70">Nationwide delivery within 2-4 business days. Secure payments & Cash on Delivery available.</p>
                <div className="flex items-center gap-8 pt-4">
                  <div>
                    <p className="text-2xl font-serif font-bold">24h</p>
                    <p className="text-[10px] uppercase font-bold opacity-40">Karachi & Lahore</p>
                  </div>
                  <div className="w-px h-10 bg-iwear-ink/10" />
                  <div>
                    <p className="text-2xl font-serif font-bold">72h</p>
                    <p className="text-[10px] uppercase font-bold opacity-40">Other Cities</p>
                  </div>
                </div>
             </div>
             <motion.div 
               whileHover={{ scale: 1.05, rotate: 2 }}
               className="relative w-full md:w-1/3 aspect-square bg-[#d9d5cb] rounded-3xl flex items-center justify-center p-8 overflow-hidden shadow-sm"
             >
                <ShoppingBag size={120} className="text-iwear-ink/10 absolute -top-10 -right-10 rotate-12" />
                <div className="text-center space-y-4 relative z-10">
                  <div className="w-20 h-20 bg-iwear-ink text-white rounded-full flex items-center justify-center mx-auto mb-6">
                    <ArrowRight size={32} />
                  </div>
                  <p className="text-xs font-bold uppercase tracking-widest">Order Now</p>
                </div>
             </motion.div>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t border-iwear-border">
        <div className="h-16 flex items-center justify-between px-6 md:px-12 text-[10px] font-bold tracking-[0.2em] uppercase overflow-x-auto no-scrollbar whitespace-nowrap gap-8">
          <div className="flex gap-8 items-center">
            <span className="opacity-40">Locations</span>
            <span>Karachi</span>
            <span>Lahore</span>
            <span>Islamabad</span>
            <span className="text-iwear-accent px-3 py-1 bg-iwear-accent/5 rounded-full">Express 24h Delivery</span>
          </div>
          <div className="flex gap-8 items-center">
            <a href="#" className="hover:text-iwear-accent">Instagram</a>
            <a href="#" className="hover:text-iwear-accent">TikTok</a>
            <span className="opacity-30">@iwear_pk</span>
          </div>
        </div>
        <div className="py-12 px-6 md:px-12 bg-white flex flex-col md:flex-row justify-between items-center gap-8 border-t border-iwear-border/50">
          <p className="text-2xl font-black tracking-tighter italic uppercase text-iwear-ink">IWEAR</p>
          <div className="flex gap-8 text-[10px] uppercase tracking-widest font-bold opacity-50">
             <a href="#" className="hover:opacity-100">About Our AI</a>
             <a href="#" className="hover:opacity-100">Sustainability</a>
             <a href="#" className="hover:opacity-100">Returns</a>
          </div>
          <p className="text-[9px] uppercase tracking-[0.25em] opacity-30">
            &copy; 2026 IWEAR. Karachi. Pakistan.
          </p>
        </div>
      </footer>

      <AnimatePresence>
        {isTryOnOpen && (
          <VirtualTryOn 
            isOpen={isTryOnOpen}
            onClose={() => setIsTryOnOpen(false)}
            selectedProduct={selectedProduct}
            onSelectProduct={setSelectedProduct}
            products={PRODUCTS}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
