import { useState, useEffect, createContext, useContext } from "react";
import { BrowserRouter, Routes, Route, Link, useParams, useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { 
  ShoppingBag, 
  MapPin, 
  Menu, 
  X, 
  Star, 
  Share2, 
  Phone, 
  MessageCircle, 
  Clock,
  Truck,
  Instagram,
  Facebook,
  ExternalLink
} from "lucide-react";
import { PRODUCTS, DELIVERY_ZONES, PICKUP_ADDRESS } from "./constants";
import { Product, CartItem, OrderMode } from "./types";

// --- Context & State ---
const AppContext = createContext<{
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (productId: string) => void;
  orderMode: OrderMode;
  setOrderMode: (mode: OrderMode) => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
} | null>(null);

const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
};

// --- Helper Components ---
const Button = ({ 
  children, 
  variant = "primary", 
  className = "", 
  ...props 
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "outline" | "gold" }) => {
  const variants = {
    primary: "bg-gold text-velvet font-bold uppercase tracking-widest text-[12px] hover:brightness-110",
    secondary: "bg-cream text-velvet font-bold uppercase tracking-widest text-[12px] hover:bg-cream/90",
    outline: "border border-gold text-gold font-bold uppercase tracking-widest text-[10px] hover:bg-gold/10",
    gold: "bg-gold text-velvet font-bold uppercase tracking-widest text-[12px] shadow-lg hover:brightness-110"
  };
  return (
    <button 
      className={`px-8 py-4 transition-all duration-300 flex items-center justify-center gap-2 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

// --- Page Components ---

// --- Page Wrappers & Transitions ---
const PageLayout = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.6, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);

const Breadcrumbs = ({ items }: { items: { label: string; path?: string }[] }) => (
  <nav className="flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] font-bold text-cream/30 mb-8">
    <Link to="/" className="hover:text-gold transition-colors">Home</Link>
    {items.map((item, i) => (
      <div key={i} className="flex items-center gap-3">
        <span>/</span>
        {item.path ? (
          <Link to={item.path} className="hover:text-gold transition-colors">{item.label}</Link>
        ) : (
          <span className="text-gold">{item.label}</span>
        )}
      </div>
    ))}
  </nav>
);

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };
    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (['A', 'BUTTON', 'INPUT', 'TEXTAREA'].includes(target.tagName) || target.closest('button') || target.closest('a')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseover', onMouseOver);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', onMouseOver);
    };
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 w-8 h-8 pointer-events-none z-[9999] hidden lg:block"
      animate={{
        x: position.x - 16,
        y: position.y - 16,
        scale: isHovering ? 2 : 1,
      }}
      transition={{ type: "spring", stiffness: 500, damping: 28, mass: 0.5 }}
    >
      <div className={`w-full h-full rounded-full border border-gold ${isHovering ? 'bg-gold/10' : 'bg-transparent'} transition-colors`} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-1 bg-gold rounded-full" />
    </motion.div>
  );
};

// --- Page Components ---

const About = () => (
  <PageLayout>
    <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline 
          className="w-full h-full object-cover opacity-50"
        >
          <source src="https://res.cloudinary.com/dopxnugqn/video/upload/v1776367363/From_KlickPin_CF_Chic_entryway_organization_ideas_that_are_worth_saving_if_you_love_elegant_details_and_creative_inspiration_for_anyone_planning_a_beautiful_refresh_-_Pin-1106618939681020162_gva1z2.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-velvet/80 via-transparent to-velvet" />
      </div>
      <div className="relative z-10 text-center space-y-4">
        <h1 className="text-7xl md:text-9xl font-display text-gradient-gold leading-none italic">Our Story</h1>
        <p className="text-gold tracking-[0.4em] uppercase text-xs font-black">Crafting the Dream since 2004</p>
      </div>
    </section>

    <div className="pb-32 max-w-7xl mx-auto px-6 space-y-32 mt-20">
      <div className="grid lg:grid-cols-2 gap-24 items-center">
        <div className="space-y-10">
          <Breadcrumbs items={[{ label: 'Our Philosophy' }]} />
          <h1 className="text-7xl md:text-9xl font-display text-gradient-gold leading-none italic">The Artisan<br/>Secret.</h1>
          <p className="text-xl text-cream/70 font-light leading-relaxed max-w-xl">
            Born on Hibiscus Drive and inspired by the rhythmic soul of Jamaica, Chocolate Dreams is a testament to the pursuit of sensory perfection. 
          </p>
          <div className="grid grid-cols-2 gap-12 pt-10 border-t border-white/5">
            <div className="space-y-4">
              <span className="text-gold font-bold tracking-[0.3em] uppercase text-xs">Origin</span>
              <p className="text-sm font-light text-cream/50 leading-relaxed italic">Handcrafted with premium Jamaican beans and imported refinements.</p>
            </div>
            <div className="space-y-4">
              <span className="text-gold font-bold tracking-[0.3em] uppercase text-xs">Aesthetic</span>
              <p className="text-sm font-light text-cream/50 leading-relaxed italic">Where luxury melt meets cinematic presentation.</p>
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="aspect-[3/4] rounded-[5rem] overflow-hidden border border-gold/20 shadow-lux">
            <img src="https://res.cloudinary.com/dopxnugqn/image/upload/v1776368312/ChatGPT_Image_Apr_16_2026_02_40_51_PM_jaguf6.png" className="w-full h-full object-cover" alt="The Boutique Experience" referrerPolicy="no-referrer" />
          </div>
          <div className="absolute -bottom-10 -left-10 glass-morphism p-12 rounded-[3.5rem] max-w-xs border-gold/30">
            <p className="font-display italic text-2xl text-gold">"We don't just sell chocolate. We deliver dreams."</p>
          </div>
        </div>
      </div>

      <div className="space-y-20 pt-20 border-t border-white/5">
        <div className="text-center space-y-6">
          <h2 className="text-5xl md:text-7xl font-display text-gradient-gold italic">Visit the Boutique</h2>
          <p className="text-cream/50 max-w-2xl mx-auto font-light leading-relaxed">Experience the alchemy of chocolate in person. Our flagship boutique is located in the heart of Kingston.</p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-stretch">
          <div className="w-full h-[500px] lg:h-auto rounded-[4rem] overflow-hidden border border-gold/20 shadow-lux grayscale contrast-125 hover:grayscale-0 transition-all duration-1000">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3793.5828741348123!2d-76.78155188511475!3d18.03042108785191!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8edb3f06022059c9%3A0x52d80b9d7412cd22!2sChocolate%20Dreams!5e0!3m2!1sen!2sjm!4v1713290000000!5m2!1sen!2sjm" 
              className="w-full h-full border-0" 
              allowFullScreen={true}
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="glass-morphism rounded-[4rem] p-12 border-gold/20 shadow-lux space-y-10 flex flex-col justify-center">
            <div className="space-y-4">
              <span className="text-gold font-bold tracking-[0.4em] uppercase text-xs">The Flagship Boutique</span>
              <h3 className="text-4xl font-display italic">9 Hibiscus Drive</h3>
              <p className="text-cream/70 font-light leading-relaxed text-lg">
                Tucked away in the serene surroundings of Kingston, our flagship boutique is the birthplace of our artisanal creations. Come experience the aroma and alchemy of chocolate.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-8 py-8 border-y border-white/5">
              <div className="space-y-4">
                <span className="text-gold font-bold tracking-[0.3em] uppercase text-[10px]">Opening Hours</span>
                <div className="text-xs space-y-3 text-cream/50 font-light">
                  <p className="flex justify-between border-b border-white/5 pb-2"><span>Mon - Fri:</span> <span className="text-cream">9 AM - 6 PM</span></p>
                  <p className="flex justify-between border-b border-white/5 pb-2"><span>Saturday:</span> <span className="text-cream">9 AM - 5 PM</span></p>
                  <div className="flex justify-between">
                    <span>Sunday:</span> 
                    <span className="bg-ruby/20 text-ruby px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-widest">Closed</span>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <span className="text-gold font-bold tracking-[0.3em] uppercase text-[10px]">Quick Contact</span>
                <div className="text-xs space-y-4 text-cream/50 font-light">
                  <p className="flex items-center gap-3"><Phone className="w-4 h-4 text-gold" /> +1 (876) 927-9574</p>
                  <p className="flex items-center gap-3"><MapPin className="w-4 h-4 text-gold" /> Kingston, Jamaica</p>
                  <div className="flex items-center gap-1 text-gold pt-2">
                    <Star className="w-3 h-3 fill-current" />
                    <Star className="w-3 h-3 fill-current" />
                    <Star className="w-3 h-3 fill-current" />
                    <Star className="w-3 h-3 fill-current" />
                    <Star className="w-3 h-3 fill-current" />
                    <span className="ml-2 text-[10px] text-cream/60">4.7 / 5.0</span>
                  </div>
                </div>
              </div>
            </div>

            <p className="text-sm italic text-cream/40 leading-relaxed font-light border-l-2 border-gold/20 pl-6">
              "A hidden gem for chocolate lovers. The artisan craftsmanship in every piece is unmatched in Kingston. Their dipped strawberries are mandatory." — Google Review
            </p>
            
            <Button variant="gold" className="w-full py-6 text-sm tracking-widest uppercase transition-all shadow-xl group" onClick={() => window.open('https://www.google.com/maps/place/9+Hibiscus+Dr,+Kingston,+Jamaica/@18.0304211,-76.7815519,17z/')}>
              Get Directions
            </Button>
          </div>
        </div>

        <div className="space-y-12">
          <div className="text-center space-y-4">
            <span className="text-gold font-bold tracking-[0.4em] uppercase text-xs">Interactive Experience</span>
            <h2 className="text-5xl md:text-7xl font-display italic leading-tight">Flip Through Our History</h2>
          </div>
          <div className="w-full h-[800px] rounded-[3rem] overflow-hidden border border-gold/20 shadow-2xl relative bg-velvet">
            <iframe 
              src="https://businessviewcaribbean.com/brochures/nov-2020/chocolate-dreams/4/" 
              className="w-full h-full border-0" 
              allowFullScreen={true}
              loading="lazy"
            />
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-16 text-center">
        <div className="space-y-6">
          <div className="w-20 h-20 bg-gold/10 rounded-full flex items-center justify-center mx-auto text-gold border border-gold/20 shadow-xl">01</div>
          <h3 className="text-2xl font-display uppercase tracking-widest text-gold">Precision</h3>
          <p className="text-cream/50 font-light italic leading-relaxed">Temperatures monitored to the single degree for the perfect signature snap.</p>
        </div>
        <div className="space-y-6">
          <div className="w-20 h-20 bg-gold/10 rounded-full flex items-center justify-center mx-auto text-gold border border-gold/20 shadow-xl">02</div>
          <h3 className="text-2xl font-display uppercase tracking-widest text-gold">Passion</h3>
          <p className="text-cream/50 font-light italic leading-relaxed">Every strawberry is hand-selected and triple-checked for boutique quality.</p>
        </div>
        <div className="space-y-6">
          <div className="w-20 h-20 bg-gold/10 rounded-full flex items-center justify-center mx-auto text-gold border border-gold/20 shadow-xl">03</div>
          <h3 className="text-2xl font-display uppercase tracking-widest text-gold">Prestige</h3>
          <p className="text-cream/50 font-light italic leading-relaxed">Delivered in velvet-lined boxes designed for the ultimate unboxing ritual.</p>
        </div>
      </div>
    </div>
  </PageLayout>
);

const Events = () => (
  <PageLayout>
    <div className="pt-48 pb-32 max-w-7xl mx-auto px-6 space-y-32">
      <div className="text-center space-y-8">
        <Breadcrumbs items={[{ label: 'Events & Experiences' }]} />
        <h1 className="text-7xl md:text-9xl font-display text-gradient-gold leading-none">Bespoke<br/>Experiences.</h1>
        <p className="text-xl text-cream/70 font-light leading-relaxed max-w-3xl mx-auto italic">
          From high-society weddings to corporate galas, we bring the theater of live artisanal chocolate to your most prestigious gatherings.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-12">
        <div className="relative group overflow-hidden rounded-[4rem] border border-gold/10 h-[600px] shadow-lux">
          <img src="https://images.unsplash.com/photo-1549007953-2f2dc0b24019?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" alt="Chocolate Fountain" referrerPolicy="no-referrer" />
          <div className="absolute inset-0 bg-gradient-to-t from-velvet via-velvet/20 to-transparent p-12 flex flex-col justify-end space-y-6">
             <h3 className="text-4xl font-display italic">Fountain Hire</h3>
             <p className="text-cream/70 font-light leading-relaxed">Continuous cascades of premium Jamaican dark or milk chocolate, served with gourmet dippings.</p>
             <Link to="/contact"><Button variant="gold" className="w-fit">Inquire Now</Button></Link>
          </div>
        </div>
        <div className="relative group overflow-hidden rounded-[4rem] border border-gold/10 h-[600px] shadow-lux">
          <img src="https://images.unsplash.com/photo-1544967082-d9d25d867d66?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" alt="Corporate Gifting" referrerPolicy="no-referrer" />
          <div className="absolute inset-0 bg-gradient-to-t from-velvet via-velvet/20 to-transparent p-12 flex flex-col justify-end space-y-6">
             <h3 className="text-4xl font-display italic">Corporate Curation</h3>
             <p className="text-cream/70 font-light leading-relaxed">Impress your most valued partners with bespoke hampers and personalized branding experiences.</p>
             <Link to="/contact"><Button variant="gold" className="w-fit">Bulk Orders</Button></Link>
          </div>
        </div>
        <div className="relative group overflow-hidden rounded-[4rem] border border-gold/10 h-[600px] shadow-lux">
          <img src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" alt="Event Catering" referrerPolicy="no-referrer" />
          <div className="absolute inset-0 bg-gradient-to-t from-velvet via-gold/10 to-transparent p-12 flex flex-col justify-end space-y-6 border-gold/30">
             <h3 className="text-4xl font-display italic">Event Catering</h3>
             <p className="text-cream/70 font-light leading-relaxed">Full-service boutique dessert stations and professional brand ambassadors for your gala or wedding.</p>
             <Link to="/contact"><Button variant="secondary" className="w-full py-6">Book Our Team</Button></Link>
          </div>
        </div>
      </div>
    </div>
  </PageLayout>
);

const Contact = () => {
    const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('sending');
        setTimeout(() => setStatus('sent'), 1500);
    };

    return (
        <PageLayout>
            <div className="pt-48 pb-32 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-24">
                <div className="space-y-12">
                   <Breadcrumbs items={[{ label: 'Concierge' }]} />
                   <h1 className="text-7xl md:text-8xl font-display text-gradient-gold leading-none italic">The High-Touch<br/>Service.</h1>
                   <p className="text-xl text-cream/70 font-light leading-relaxed max-w-xl">
                    For custom gifting, event bookings, or urgent boutique inquiries, our digital concierge is standing by.
                   </p>
                   
                   <div className="space-y-8">
                     <div className="flex items-center gap-6 group cursor-pointer" onClick={() => window.open('https://wa.me/18765550123')}>
                        <div className="w-20 h-20 bg-[#25D366]/10 rounded-full flex items-center justify-center text-[#25D366] border border-[#25D366]/20 group-hover:bg-[#25D366] group-hover:text-white transition-all shadow-xl"><MessageCircle className="w-8 h-8" /></div>
                        <div>
                            <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-cream/40 m-1">Direct Line</h4>
                            <p className="text-xl font-bold text-gold">+1 (876) 555-0123</p>
                        </div>
                     </div>
                     <div className="flex items-center gap-6 group cursor-pointer">
                        <div className="w-20 h-20 bg-gold/10 rounded-full flex items-center justify-center text-gold border border-gold/20 group-hover:bg-gold group-hover:text-velvet transition-all shadow-xl"><MapPin className="w-8 h-8" /></div>
                        <div>
                            <h4 className="text-[10px] uppercase tracking-[0.4em] font-bold text-cream/40 m-1">Visit Boutique</h4>
                            <p className="text-xl font-bold text-gold">{PICKUP_ADDRESS}</p>
                        </div>
                     </div>
                   </div>
                </div>

                <div className="glass-morphism p-12 md:p-20 rounded-[4rem] border-gold/20 shadow-lux relative overflow-hidden">
                    {status === 'sent' ? (
                        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center space-y-6 py-20">
                            <Star className="w-20 h-20 mx-auto text-gold animate-pulse" />
                            <h2 className="text-4xl font-display italic">Message Received</h2>
                            <p className="text-cream/50 text-lg">A brand strategist will reply to your request shortly.</p>
                            <Button variant="outline" onClick={() => setStatus('idle')}>Send Another Inquiry</Button>
                        </motion.div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-10">
                            <h2 className="text-4xl font-display italic leading-none border-b border-white/5 pb-8">Concierge Request</h2>
                            <div className="grid md:grid-cols-2 gap-10">
                                <div className="space-y-2">
                                    <label className="text-[9px] uppercase tracking-[0.4em] font-bold text-cream/30 pl-2">Full Name</label>
                                    <input required type="text" className="w-full bg-transparent border-b border-white/10 py-4 focus:border-gold outline-none transition-colors" placeholder="Reginald Sterling" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[9px] uppercase tracking-[0.4em] font-bold text-cream/30 pl-2">Email Address</label>
                                    <input required type="email" className="w-full bg-transparent border-b border-white/10 py-4 focus:border-gold outline-none transition-colors" placeholder="concierge@luxury.com" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-[9px] uppercase tracking-[0.4em] font-bold text-cream/30 pl-2">Inquiry Type</label>
                                <select className="w-full bg-transparent border-b border-white/10 py-4 focus:border-gold outline-none transition-colors appearance-none cursor-pointer">
                                    <option className="bg-velvet">Bespoke Gifting</option>
                                    <option className="bg-velvet">Event Fountain Rental</option>
                                    <option className="bg-velvet">Corporate Bulk Orders</option>
                                    <option className="bg-velvet">General Boutique Inquiry</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-[9px] uppercase tracking-[0.4em] font-bold text-cream/30 pl-2">Message</label>
                                <textarea required rows={4} className="w-full bg-transparent border border-white/10 rounded-2xl p-6 focus:border-gold outline-none transition-colors" placeholder="Tell us about your dream order..." />
                            </div>
                            <Button variant="gold" className="w-full py-6 text-xl tracking-[0.2em]" type="submit" disabled={status === 'sending'}>
                                {status === 'sending' ? 'Transmitting...' : 'Submit to Concierge'}
                            </Button>
                        </form>
                    )}
                </div>
            </div>
        </PageLayout>
    );
};

const FAQ = () => (
  <PageLayout>
    <div className="pt-48 pb-32 max-w-4xl mx-auto px-6 space-y-24">
      <div className="text-center space-y-8">
        <Breadcrumbs items={[{ label: 'Concierge Support' }, { label: 'FAQ' }]} />
        <h1 className="text-7xl md:text-9xl font-display text-gradient-gold leading-none italic">Dreamer's FAQ.</h1>
      </div>

      <div className="space-y-16">
        {[
          { q: "What parishes do you deliver to?", a: "Currently, we provide priority hand-delivery to Kingston, St. Andrew, and St. Catherine. Our mission is to expand to Montego Bay and Ocho Rios by late 2026. You can vote for your parish in the 'Expansion Voting' section on our home page." },
          { q: "How much notice is needed for custom cakes?", a: "To ensure absolute perfection, we require a minimum of 72 hours for bespoke cake orders. Seasonal drops like Mother's Day often book out 2 weeks in advance." },
          { q: "Is pickup available same-day?", a: "Yes, for our standard truffles and dipped strawberries listed in 'The Signature Menu'. Average prep time is 2-4 hours at our 9 Hibiscus Drive boutique." },
          { q: "Do you offer corporate branding?", a: "Yes, we provide custom logo-engraved chocolates and proprietary ribbon colors for our corporate prestige partners. Please use the concierge form for bulk inquiries." }
        ].map((item, i) => (
          <div key={i} className="space-y-6 group">
            <h3 className="text-3xl font-display italic text-gold group-hover:text-cream transition-colors pr-10 relative">
               {item.q}
            </h3>
            <p className="text-cream/50 font-light leading-relaxed text-lg border-l-2 border-gold/10 pl-8">{item.a}</p>
          </div>
        ))}
      </div>
    </div>
  </PageLayout>
);

const Home = () => {
  const { setOrderMode, orderMode } = useApp();
  const [votes, setVotes] = useState<Record<string, number>>({});

  useEffect(() => {
    fetch("/api/votes").then(res => res.json()).then(setVotes).catch(() => {});
    
    // Simple WS for real-time updates
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const socket = new WebSocket(`${protocol}//${window.location.host}`);
    socket.onmessage = (event) => {
      try {
        const msg = JSON.parse(event.data);
        if (msg.type === "VOTE_UPDATE" || msg.type === "INITIAL_VOTES") {
          setVotes(msg.data);
        }
      } catch (err) {}
    };
    return () => socket.close();
  }, []);

  const handleVote = async (area: string) => {
    await fetch("/api/votes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ area })
    });
  };

  return (
    <div className="space-y-24">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <video 
            autoPlay 
            muted 
            loop 
            playsInline 
            className="w-full h-full object-cover opacity-40 scale-105"
          >
            <source src="https://res.cloudinary.com/dopxnugqn/video/upload/v1776367361/From_KlickPin_CF_Steal_these_18_Cozy_wedding_hair_ideas_that_are_trending_right_now_and_still_timeless_enough_to_save_for_later_for_busy_people_who_still_want_-_Pin-56787645305286816_1_hpbzcb.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-velvet/60 via-velvet/40 to-velvet" />
        </div>
        
        <div className="relative z-10 text-center max-w-5xl px-4 space-y-4">
          <p className="uppercase text-[11px] tracking-[6px] text-gold font-bold">Premium Gifting Excellence</p>
          <motion.h1 
            initial={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-7xl md:text-[100px] font-display leading-[0.9] text-gradient-gold"
          >
            Made to Melt<br/>Hearts.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-lg md:text-xl text-cream/80 font-light max-w-lg mx-auto leading-relaxed"
          >
            From the heart of Jamaica, we craft artisan desserts that turn moments into memories. Experience luxury chocolate reimagined.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link to="/shop"><Button variant="gold" className="text-lg px-10">Order Now</Button></Link>
            <Link to="/gifts"><Button variant="outline" className="text-lg px-10">Send a Gift</Button></Link>
          </motion.div>
        </div>
      </section>

      {/* Trust Strip */}
      <div className="bg-gold py-5 overflow-hidden whitespace-nowrap border-y border-gold/20 shadow-xl">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="flex gap-16 text-[10px] font-black tracking-[4px] text-velvet uppercase"
        >
          {Array(10).fill(null).map((_, i) => (
            <span key={i} className="flex items-center gap-6">
              <span>✓ Freshly Prepared</span>
              <span>✦ Luxury Packaging</span>
              <span>⚡ Same-Day Delivery</span>
              <span>❦ Authentic Jamaican Craft</span>
            </span>
          ))}
        </motion.div>
      </div>

      {/* Order Block */}
      <section id="ordering-section" className="max-w-3xl mx-auto px-4 -mt-24 relative z-20">
        <div className="glass-morphism rounded shadow-2xl p-10 space-y-10 border-gold/30">
          <div className="flex bg-velvet p-1 rounded-full border border-gold/10">
            <button 
              onClick={() => setOrderMode("delivery")}
              className={`flex-1 py-3 rounded-full transition-all text-[11px] uppercase tracking-widest font-bold ${orderMode === "delivery" ? "bg-gold text-velvet" : "text-cream/50 hover:text-gold"}`}
            >
              Delivery
            </button>
            <button 
              onClick={() => setOrderMode("pickup")}
              className={`flex-1 py-3 rounded-full transition-all text-[11px] uppercase tracking-widest font-bold ${orderMode === "pickup" ? "bg-gold text-velvet" : "text-cream/50 hover:text-gold"}`}
            >
              Pickup
            </button>
          </div>
          
          <div className="grid md:grid-cols-2 gap-10">
            <div className="space-y-2">
              <label className="text-[9px] uppercase tracking-widest text-cream/40 pl-1">Location</label>
              <div className="relative">
                <input 
                  type="text" 
                  readOnly
                  value={orderMode === "delivery" ? "Kingston, St. Andrew & St. Catherine" : PICKUP_ADDRESS}
                  className="w-full bg-transparent border-b border-white/20 py-3 text-sm focus:border-gold outline-none transition-colors"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[9px] uppercase tracking-widest text-cream/40 pl-1">Preferred Time</label>
              <div className="relative">
                <input 
                  type="text" 
                  defaultValue="Today, 4:00 PM"
                  className="w-full bg-transparent border-b border-white/20 py-3 text-sm focus:border-gold outline-none transition-colors"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Signature Collections */}
      <section className="max-w-7xl mx-auto px-6 space-y-16">
        <div className="text-center space-y-6">
          <h2 className="text-5xl md:text-7xl font-display leading-[0.9]">The Signature Collections</h2>
          <p className="text-cream/60 max-w-2xl mx-auto text-lg font-light leading-relaxed">
            From velvet truffles to rare ruby desserts, every piece is a handcrafted testament to indulgence.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {PRODUCTS.slice(0, 3).map((product) => (
            <motion.div 
              key={product.id}
              whileHover={{ y: -15 }}
              className="group relative h-[600px] overflow-hidden rounded-[3rem] cursor-pointer gloss-reflection shadow-lux"
            >
              <Link to={`/product/${product.slug}`} className="block h-full">
                <img 
                  src={product.image} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  alt={product.name}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-velvet/95 via-velvet/10 to-transparent" />
                <div className="absolute bottom-0 left-0 p-10 space-y-4">
                  <div className="flex gap-2">
                    {product.tags.map(tag => (
                      <span key={tag} className="bg-gold/10 text-gold px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase border border-gold/20">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-3xl font-display">{product.name}</h3>
                  <p className="text-cream/70 line-clamp-2 text-sm font-light italic leading-relaxed">{product.description}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Mother's Day Special */}
      <section className="bg-ruby/5 border-y border-ruby/20 py-32 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-ruby/5 blur-[120px] rounded-full translate-x-1/2" />
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center relative z-10">
          <div className="space-y-8">
            <span className="text-ruby font-bold tracking-widest uppercase text-sm flex items-center gap-3">
              <span className="w-12 h-px bg-ruby" /> Upcoming Celebration
            </span>
            <h2 className="text-6xl md:text-8xl font-display italic leading-[0.8] tracking-tight">
              Melt Her Heart This Mother’s Day
            </h2>
            <p className="text-cream/80 text-xl font-light leading-relaxed max-w-xl">
              Show gratitude with our exclusive Mother's Day hampers featuring gold-leaf strawberries and rare ruby velvet truffles.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 pt-4">
              <Button onClick={() => window.location.href = "/shop"} variant="gold" className="px-12 py-5 text-xl">Explore Collection</Button>
              <Button variant="outline" className="px-12 py-5 text-xl">Pre-order Now</Button>
            </div>
          </div>
          <div className="relative group">
            <motion.div 
              whileHover={{ scale: 1.02, rotate: -1 }}
              transition={{ duration: 0.6 }}
              className="relative shadow-lux"
            >
              <img 
                src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=1200" 
                className="rounded-[4rem] border border-ruby/30"
                alt="Mothers Day Special"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-10 -left-10 glass-morphism p-10 rounded-[2.5rem] border-ruby/40 text-ruby shadow-2xl">
                <p className="font-display text-4xl italic">Limited Edition</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Press - Business View */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-20 items-center bg-cocoa/30 p-12 md:p-20 rounded-[5rem] border border-white/5 shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 blur-[100px] rounded-full -mr-32 -mt-32" />
          <div className="space-y-10 relative z-10">
            <span className="text-gold font-bold tracking-[0.4em] uppercase text-xs">Featured Press</span>
            <h2 className="text-5xl md:text-7xl font-display italic leading-tight">Business View<br/>Magazine.</h2>
            <p className="text-lg text-cream/70 font-light leading-relaxed">
              Explore our 2020 feature in Business View Caribbean, where we detail our journey of artisanal mastery and the soul of Jamaican confectionery.
            </p>
            <a 
              href="https://businessviewcaribbean.com/brochures/nov-2020/chocolate-dreams/4/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block"
            >
              <Button variant="outline" className="px-10 py-6 text-sm gap-4 group/btn">
                Read Full Story
                <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </Button>
            </a>
          </div>
          <div className="relative aspect-video lg:aspect-square rounded-[3rem] overflow-hidden border border-gold/10 group-hover:rotate-1 transition-transform duration-700 shadow-2xl">
            <img src="https://images.unsplash.com/photo-1544928147-79a2dbc1f389?auto=format&fit=crop&q=80&w=1000" className="w-full h-full object-cover brightness-75 group-hover:brightness-100 transition-all" alt="Magazine Preview" />
            <div className="absolute inset-0 flex items-center justify-center bg-velvet/40 backdrop-blur-sm opacity-100 group-hover:opacity-0 transition-all duration-500">
              <span className="text-gold font-display italic text-2xl border-b-2 border-gold/50 pb-2">Digital Brochure</span>
            </div>
          </div>
        </div>
      </section>

      {/* Voting Section */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="bg-cocoa/10 rounded-[4rem] p-12 md:p-24 border border-white/5 space-y-16 text-center">
          <div className="space-y-6">
            <h2 className="text-5xl md:text-7xl font-display leading-[0.8]">Where Should We Melt Next?</h2>
            <p className="text-cream/60 text-lg font-light max-w-xl mx-auto">
              We're growing! Vote for the next parish to receive direct Chocolate Dreams delivery.
            </p>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {Object.entries(votes).map(([area, count]) => (
              <button 
                key={area}
                onClick={() => handleVote(area)}
                className="glass-morphism py-12 rounded-[2.5rem] flex flex-col items-center justify-center gap-4 hover:bg-gold/20 hover:border-gold/50 transition-all group relative overflow-hidden"
              >
                <span className="text-2xl font-display italic group-hover:text-gold transition-colors">{area}</span>
                <span className="text-gold font-bold tracking-widest uppercase text-xs">{count} Votes</span>
                <div className="absolute inset-0 bg-gold/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            ))}
          </div>
          
          <p className="text-cream/40 text-sm tracking-widest uppercase py-4">Real-time Public Voting Sheet</p>
        </div>
      </section>

      {/* Special Creations & Social Proof */}
      <section className="max-w-7xl mx-auto px-6 pb-32 space-y-20">
        <div className="flex flex-col md:flex-row justify-between items-baseline gap-8">
          <div className="space-y-4">
            <h2 className="text-5xl font-display leading-none">Limited Drops</h2>
            <p className="text-cream/60 text-lg">One-of-a-kind sensory experiences available for a restricted time.</p>
          </div>
          <Link to="/shop" className="text-gold text-lg font-medium underline underline-offset-8 hover:no-underline">View all specialities</Link>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-16">
          {PRODUCTS.filter(p => p.isSpecial).map(product => (
            <div key={product.id} className="space-y-10 bg-velvet/30 p-10 rounded-[3.5rem] border border-white/5 shadow-lux">
              <div className="aspect-[4/3] overflow-hidden rounded-[2.5rem] relative group">
                <img 
                  src={product.image} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                  alt={product.name}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-6 right-6 flex gap-3">
                  <button className="p-4 glass-morphism rounded-full hover:bg-gold/30 transition-all text-gold">
                    <Share2 className="w-6 h-6" />
                  </button>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-4xl font-display italic leading-none">{product.name}</h3>
                  <div className="flex text-gold">
                    {Array(5).fill(null).map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                  </div>
                </div>
                <p className="text-cream/70 text-lg font-light leading-relaxed">{product.description}</p>
              </div>
              <div className="pt-8 border-t border-white/5 space-y-6">
                 <div className="flex justify-between items-center">
                   <p className="text-xs font-bold tracking-[0.2em] uppercase text-gold">Customer Impressions</p>
                   <span className="text-cream/40 text-sm">124 Comments</span>
                 </div>
                 <div className="space-y-4">
                   <div className="bg-velvet/50 p-6 rounded-[1.5rem] border border-white/5 italic font-light relative">
                     <p className="text-cream/90 leading-relaxed">"The color alone is cinematic. But the taste... it's a completely parallel frequency of indulgence. Highly recommended for anniversary gifting."</p>
                     <p className="text-xs text-gold not-italic font-bold tracking-widest uppercase mt-4">— Julian V.</p>
                   </div>
                 </div>
                 <div className="flex gap-4">
                   <Button variant="outline" className="flex-1 py-4">Add Remark</Button>
                   <Button variant="gold" className="flex-1 py-4">Order Limited Drop</Button>
                 </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

const ProductDetail = () => {
  const { slug } = useParams();
  const product = PRODUCTS.find(p => p.slug === slug) || PRODUCTS[0];
  const { addToCart } = useApp();
  const [qty, setQty] = useState(1);

  return (
    <div className="max-w-7xl mx-auto px-6 py-40">
      <Breadcrumbs items={[{ label: 'Menu', path: '/shop' }, { label: product.name }]} />
      <div className="grid lg:grid-cols-2 gap-24">
        <div className="space-y-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="aspect-square rounded-[4rem] overflow-hidden border border-white/10 shadow-lux"
        >
          <img src={product.image} className="w-full h-full object-cover" alt={product.name} referrerPolicy="no-referrer" />
        </motion.div>
        
        <div className="grid grid-cols-3 gap-6">
          <div className="glass-morphism p-6 rounded-3xl text-center space-y-2">
            <Clock className="w-6 h-6 mx-auto text-gold" />
            <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-cream/40">Freshness</p>
            <p className="text-sm font-semibold">{product.prepTime}</p>
          </div>
          <div className="glass-morphism p-6 rounded-3xl text-center space-y-2">
            <ShoppingBag className="w-6 h-6 mx-auto text-gold" />
            <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-cream/40">Mode</p>
            <p className="text-sm font-semibold">Any</p>
          </div>
          <div className="glass-morphism p-6 rounded-3xl text-center space-y-2">
            <Star className="w-6 h-6 mx-auto text-gold" />
            <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-cream/40">Review</p>
            <p className="text-sm font-semibold">Pristine</p>
          </div>
        </div>
      </div>
      
      <div className="space-y-10">
        <div className="space-y-6">
          <div className="flex gap-2">
             {product.tags.map(tag => (
               <span key={tag} className="text-gold/50 text-xs font-bold tracking-widest uppercase">#{tag.replace(' ', '')}</span>
             ))}
          </div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-display italic leading-none tracking-tight"
          >
            {product.name}
          </motion.h1>
          <p className="text-4xl font-light text-gold">$ {product.price.toLocaleString()}</p>
          <p className="text-cream/70 text-xl font-light leading-relaxed max-w-xl">{product.description}</p>
        </div>

        <div className="space-y-8 pt-12 border-t border-white/10">
          <div className="flex flex-col sm:flex-row items-center gap-8">
            <div className="flex items-center bg-cocoa/40 border border-white/10 rounded-full h-16 w-full sm:w-auto">
              <button 
                onClick={() => setQty(Math.max(1, qty - 1))}
                className="w-16 h-full flex items-center justify-center text-2xl hover:text-gold transition-all"
              >
                -
              </button>
              <span className="w-12 text-center text-xl font-medium">{qty}</span>
              <button 
                onClick={() => setQty(qty + 1)}
                className="w-16 h-full flex items-center justify-center text-2xl hover:text-gold transition-all"
              >
                +
              </button>
            </div>
            <Button 
              onClick={() => addToCart({ productId: product.id, quantity: qty, price: product.price, name: product.name, image: product.image })}
              variant="gold" 
              className="flex-1 h-16 text-xl"
            >
              Add to Collection
            </Button>
          </div>
          
          <div className="flex items-center gap-4 text-cream/40">
             <Clock className="w-5 h-5" />
             <p className="text-sm italic">Each piece is crafted on demand. Estimated delivery: {product.prepTime}.</p>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/10 space-y-6">
          <h4 className="text-xs font-bold tracking-[0.3em] uppercase text-gold">Complete the Experience</h4>
          <div className="grid grid-cols-2 gap-6">
            <div className="glass-morphism p-6 rounded-3xl flex items-center gap-4 hover:bg-gold/5 transition-all cursor-pointer border-white/5">
               <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-gold"><Phone className="w-6 h-6" /></div>
               <p className="text-sm font-semibold">Custom Gift Note</p>
            </div>
            <div className="glass-morphism p-6 rounded-3xl flex items-center gap-4 hover:bg-gold/5 transition-all cursor-pointer border-white/5">
               <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-gold"><MessageCircle className="w-6 h-6" /></div>
               <p className="text-sm font-semibold">High-Touch Inquiry</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);
};

const Shop = () => {
  const { addToCart } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const catParam = searchParams.get("cat") || "all";
  
  const [filter, setFilter] = useState(catParam);

  useEffect(() => {
    setFilter(catParam);
  }, [catParam]);

  const categories = ["all", "boxes", "strawberries", "cakes", "fountain", "gifts"];
  const filtered = filter === "all" ? PRODUCTS : PRODUCTS.filter(p => p.category === filter);

  return (
    <div className="space-y-16 pb-20">
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <video 
            autoPlay 
            muted 
            loop 
            playsInline 
            className="w-full h-full object-cover opacity-50"
          >
            <source src="https://res.cloudinary.com/dopxnugqn/video/upload/v1776367952/From_KlickPin_CF_Cake_Compilation_Video___Food_photography_cake_Dessert_photography_Chocolate_cake_video_-_Pin-327636941650612854_tkp0jv.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-velvet/80 via-transparent to-velvet" />
        </div>
        <div className="relative z-10 text-center space-y-6 px-6">
          <h1 className="text-7xl md:text-[100px] font-display text-gradient-gold leading-none">The Menu</h1>
          <p className="text-cream/60 text-lg md:text-2xl font-light tracking-[0.2em] uppercase">Artisan Excellence. Delivered Fresh.</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 space-y-16">
        <div className="flex flex-wrap justify-center gap-4">
        {categories.map(cat => (
          <button 
            key={cat}
            onClick={() => setSearchParams({ cat })}
            className={`px-8 py-3 rounded-full border transition-all text-[10px] font-bold uppercase tracking-[1px] ${filter === cat ? "bg-gold text-velvet border-gold" : "border-white/10 text-cream/40 hover:border-gold/50"}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
        {filtered.map(product => (
          <motion.div layout key={product.id} className="group space-y-8">
            <Link to={`/product/${product.slug}`} className="block aspect-[4/5] rounded-[3.5rem] overflow-hidden border border-white/5 relative shadow-lux">
              <img src={product.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" alt={product.name} referrerPolicy="no-referrer" />
              {product.isSpecial && (
                <div className="absolute top-8 left-8 bg-ruby text-white text-[10px] font-black uppercase tracking-[0.3em] px-6 py-3 rounded-full shadow-2xl">
                  Limited Drop
                </div>
              )}
            </Link>
            <div className="space-y-4 px-4 text-center">
              <div className="space-y-1">
                <h3 className="text-3xl font-display italic">{product.name}</h3>
                <p className="text-gold font-light text-xl">$ {product.price.toLocaleString()}</p>
              </div>
              <Button 
                onClick={() => addToCart({ productId: product.id, quantity: 1, price: product.price, name: product.name, image: product.image })}
                variant="outline" 
                className="w-full text-[10px] font-bold py-4 uppercase tracking-[0.2em]"
              >
                Add to Collection
              </Button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </div>
);
};

const Checkout = () => {
    const { cart, orderMode } = useApp();
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    const handleWhatsAppOrder = () => {
        const message = `Hello Chocolate Dreams! I'd like to place an order:\n\nMode: ${orderMode.toUpperCase()}\nItems:\n${cart.map(i => `- ${i.name} (x${i.quantity})`).join('\n')}\n\nTotal: $${total.toLocaleString()}\n\nPlease let me know the next steps!`;
        window.open(`https://wa.me/18765550123?text=${encodeURIComponent(message)}`, '_blank');
    };

    return (
        <div className="pt-48 pb-20 max-w-6xl mx-auto px-6 space-y-16">
            <h1 className="text-7xl md:text-[80px] font-display text-gradient-gold text-center leading-none">Checkout</h1>
            
            <div className="grid lg:grid-cols-2 gap-20">
                <div className="space-y-12">
                    <div className="bg-cocoa p-12 rounded border border-gold/20 space-y-10 shadow-lux">
                        <h3 className="text-2xl font-display uppercase tracking-widest border-b border-white/5 pb-6">Your Order</h3>
                        <div className="space-y-6">
                            {cart.map(item => (
                                <div key={item.productId} className="flex justify-between items-center text-lg">
                                    <div className="flex items-center gap-4">
                                      <img src={item.image} className="w-16 h-16 rounded-xl object-cover border border-white/5" alt="" />
                                      <span className="text-cream/70 font-light">{item.name} × {item.quantity}</span>
                                    </div>
                                    <span className="font-medium">$ {(item.price * item.quantity).toLocaleString()}</span>
                                </div>
                            ))}
                        </div>
                        <div className="flex justify-between text-4xl font-display italic pt-8 border-t border-white/5">
                            <span>Total</span>
                            <span className="text-gold">$ {total.toLocaleString()}</span>
                        </div>
                    </div>
                    
                    <div className="bg-cocoa/20 p-12 rounded-[3rem] border border-white/5 space-y-6 shadow-lux">
                         <h3 className="text-2xl font-display italic">Fulfillment Details</h3>
                         <div className="flex items-center gap-4 text-gold">
                            {orderMode === "delivery" ? <Truck className="w-8 h-8" /> : <MapPin className="w-8 h-8" />}
                            <span className="uppercase tracking-[0.3em] text-xs font-black">{orderMode} Mode</span>
                         </div>
                         <p className="text-lg text-cream/50 font-light leading-relaxed">
                            {orderMode === "delivery" ? "Currently serving Kingston, St. Andrew, & St. Catherine parishes." : `Boutique Pickup: ${PICKUP_ADDRESS}`}
                         </p>
                    </div>
                </div>

                <div className="space-y-12">
                    <div className="bg-cream p-12 md:p-16 rounded-[4rem] text-velvet space-y-10 shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-2 bg-gold" />
                        <h2 className="text-4xl md:text-5xl font-display italic leading-none">Finalize Purchase</h2>
                        <div className="space-y-6">
                            <Button variant="primary" className="w-full py-6 text-xl bg-cocoa text-cream shadow-xl">Complete Digital Checkout</Button>
                            <div className="relative flex items-center justify-center py-4">
                                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-velvet/10"></div></div>
                                <span className="relative bg-cream px-6 text-[10px] font-black uppercase tracking-[0.3em] text-velvet/40 italic">Signature Flow</span>
                            </div>
                            <Button onClick={handleWhatsAppOrder} variant="primary" className="w-full py-6 bg-[#25D366] text-white hover:bg-[#128C7E] text-xl shadow-xl">
                                <MessageCircle className="w-6 h-6" /> WhatsApp Concierge Inquiry
                            </Button>
                        </div>
                        <p className="text-[10px] text-center text-velvet/50 uppercase tracking-[0.3em] font-black leading-relaxed">
                            A brand strategist will guide your custom gifting requirements via WhatsApp immediately after confirmation.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

// --- App Shell ---
export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orderMode, setOrderMode] = useState<OrderMode>("delivery");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const addToCart = (newItem: CartItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.productId === newItem.productId);
      if (existing) {
        return prev.map(i => i.productId === newItem.productId ? { ...i, quantity: i.quantity + newItem.quantity } : i);
      }
      return [...prev, newItem];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (pid: string) => {
    setCart(prev => prev.filter(i => i.productId !== pid));
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <AppContext.Provider value={{ cart, addToCart, removeFromCart, orderMode, setOrderMode, isCartOpen, setIsCartOpen }}>
      <BrowserRouter>
        <div className="min-h-screen selection:bg-gold selection:text-velvet">
          <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-7xl px-8 py-3 flex justify-between items-center bg-velvet/80 border border-gold/20 backdrop-blur-xl rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.1)] transition-all duration-500">
            <Link to="/" className="group">
              <img 
                src="https://res.cloudinary.com/dopxnugqn/image/upload/q_auto/f_auto/v1776368312/ChatGPT_Image_Apr_16_2026_02_41_06_PM_uoswc6.png" 
                className="h-10 md:h-14 w-auto object-contain group-hover:brightness-110 group-hover:opacity-100 transition-all opacity-80" 
                alt="Chocolate Dreams Logo" 
                referrerPolicy="no-referrer"
              />
            </Link>
            
            <div className="hidden lg:flex items-center gap-10 text-[11px] font-bold uppercase tracking-[1px] text-cream/70">
              <Link to="/shop" className="hover:text-gold transition-all">Shop</Link>
              <Link to="/shop?cat=gifts" className="hover:text-gold transition-all">Gifts</Link>
              <Link to="/events" className="hover:text-gold transition-all">Events</Link>
              <button 
                onClick={() => document.getElementById('ordering-section')?.scrollIntoView({ behavior: 'smooth' })} 
                className="hover:text-gold transition-all"
              >
                Pickup & Delivery
              </button>
              <Link to="/about" className="hover:text-gold transition-all">About</Link>
            </div>
            
            <div className="flex items-center gap-8">
              <button 
                onClick={() => setIsCartOpen(true)}
                className="relative group p-2"
              >
                <ShoppingBag className="w-7 h-7 group-hover:text-gold transition-all" />
                {cart.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-gold text-velvet text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-black">
                    {cart.reduce((a, b) => a + b.quantity, 0)}
                  </span>
                )}
              </button>
              <button onClick={() => setIsMenuOpen(true)} className="lg:hidden">
                <Menu className="w-7 h-7" />
              </button>
            </div>
          </nav>

          <AnimatePresence>
            {isCartOpen && (
              <>
                <motion.div 
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  onClick={() => setIsCartOpen(false)}
                  className="fixed inset-0 bg-velvet/80 z-[100] backdrop-blur-xl"
                />
                <motion.div 
                  initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
                  transition={{ type: "spring", damping: 30, stiffness: 300 }}
                  className="fixed top-0 right-0 bottom-0 w-full max-w-xl bg-cocoa z-[101] shadow-2xl flex flex-col border-l border-white/10"
                >
                  <div className="p-12 border-b border-white/5 flex justify-between items-center">
                    <h2 className="text-4xl font-display italic">Your Collection</h2>
                    <button onClick={() => setIsCartOpen(false)} className="p-3 hover:bg-white/5 rounded-full"><X className="w-8 h-8" /></button>
                  </div>
                  
                  <div className="flex-1 overflow-y-auto p-12 space-y-10">
                    {cart.length === 0 ? (
                      <div className="text-center py-24 space-y-6">
                        <ShoppingBag className="w-20 h-20 mx-auto text-cream/10" />
                        <p className="text-cream/50 text-xl font-light">Your basket is waiting for a sweet arrival.</p>
                        <Button variant="outline" className="px-10" onClick={() => setIsCartOpen(false)}>Begin Shopping</Button>
                      </div>
                    ) : (
                      cart.map((item) => (
                        <div key={item.productId} className="flex gap-8 group">
                          <div className="w-24 h-24 rounded-2xl overflow-hidden border border-white/10">
                            <img src={item.image} className="w-full h-full object-cover" alt={item.name} referrerPolicy="no-referrer" />
                          </div>
                          <div className="flex-1 space-y-2">
                            <div className="flex justify-between">
                              <h4 className="text-xl font-display italic">{item.name}</h4>
                              <button onClick={() => removeFromCart(item.productId)} className="text-ruby"><X className="w-5 h-5" /></button>
                            </div>
                            <div className="flex justify-between items-baseline">
                              <p className="text-gold font-medium">{item.quantity} × $ {item.price.toLocaleString()}</p>
                              <p className="text-cream/40 text-sm italic">Prep: 2h</p>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                  
                  {cart.length > 0 && (
                    <div className="p-12 bg-velvet/80 border-t border-white/5 space-y-8 backdrop-blur-lg">
                      <div className="flex justify-between text-3xl font-display italic">
                        <span>Subtotal</span>
                        <span className="text-gold">$ {cartTotal.toLocaleString()}</span>
                      </div>
                      <div className="grid grid-cols-1 gap-6">
                        <Link to="/checkout" className="w-full" onClick={() => setIsCartOpen(false)}>
                          <Button variant="gold" className="w-full py-5 text-xl">Confirm Delivery Order</Button>
                        </Link>
                        <div className="grid grid-cols-1 gap-4">
                           <Button 
                              onClick={() => {
                                const message = `I'm interested in an inquiry for the following items:\n${cart.map(i => `- ${i.name}`).join('\n')}`;
                                window.open(`https://wa.me/18765550123?text=${encodeURIComponent(message)}`, '_blank');
                              }}
                              variant="outline" 
                              className="w-full py-5 text-lg gap-4 group"
                           >
                              <MessageCircle className="w-6 h-6 text-gold group-hover:scale-110 transition-transform" /> 
                              High-Touch VIP Inquiry
                           </Button>
                           <p className="text-center text-[10px] text-cream/30 tracking-[0.25em] uppercase leading-relaxed">
                            A concierge will reach out via WhatsApp for custom gifting instructions.
                           </p>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              </>
            )}
          </AnimatePresence>

          <main className="pb-32">
            <CustomCursor />
            <AnimatePresence mode="wait">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/shop" element={<PageLayout><Shop /></PageLayout>} />
                <Route path="/gifts" element={<PageLayout><Shop /></PageLayout>} /> 
                <Route path="/checkout" element={<PageLayout><Checkout /></PageLayout>} />
                <Route path="/product/:slug" element={<PageLayout><ProductDetail /></PageLayout>} />
                <Route path="/about" element={<About />} />
                <Route path="/events" element={<Events />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/faq" element={<FAQ />} />
                <Route path="/delivery" element={<FAQ />} />
                <Route path="*" element={<Home />} />
              </Routes>
            </AnimatePresence>
          </main>

          <div className="fixed bottom-10 left-10 right-10 z-40 lg:hidden">
            <div className="glass-morphism rounded-full p-2.5 flex items-center justify-between shadow-2xl border-white/20">
               <button 
                onClick={() => setIsCartOpen(true)}
                className="bg-cocoa p-4 rounded-full flex items-center gap-4 border border-white/10 shadow-lg"
               >
                 <ShoppingBag className="w-6 h-6 text-gold" />
                 <span className="font-bold text-lg">$ {cartTotal.toLocaleString()}</span>
               </button>
               <Link to="/" className="flex-1 text-center font-bold text-xs uppercase tracking-widest text-cream/70">Menu</Link>
               <Link to="/checkout" className="group">
                <Button variant="gold" className="py-4 px-8 text-sm uppercase tracking-tighter">Order</Button>
               </Link>
            </div>
          </div>

          <footer className="bg-cocoa border-t border-gold/20 pt-32 pb-20 mt-32 relative overflow-hidden">
             <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-4 gap-20">
                <div className="space-y-10 lg:col-span-1">
                   <img 
                     src="https://res.cloudinary.com/dopxnugqn/image/upload/q_auto/f_auto/v1776368312/ChatGPT_Image_Apr_16_2026_02_41_06_PM_uoswc6.png" 
                     className="h-20 w-auto object-contain brightness-110" 
                     alt="Chocolate Dreams Footer Logo" 
                     referrerPolicy="no-referrer"
                   />
                   <p className="text-cream/60 font-light leading-relaxed text-lg max-w-sm">
                      Handcrafted artisan desserts from the heart of Jamaica. Reimagining moment through luxury chocolate.
                   </p>
                   <div className="flex gap-8">
                      <a href="https://www.instagram.com/chocolatedreamsjm" target="_blank" rel="noopener noreferrer">
                        <Instagram className="w-6 h-6 text-cream/30 hover:text-gold transition-all" />
                      </a>
                      <a href="https://www.facebook.com/ChocolateDreamsJAMAICA" target="_blank" rel="noopener noreferrer">
                        <Facebook className="w-6 h-6 text-cream/30 hover:text-gold transition-all" />
                      </a>
                   </div>
                </div>
                
                <div className="space-y-8">
                   <h4 className="text-xs font-bold tracking-[0.4em] uppercase text-gold">The Menu</h4>
                   <ul className="space-y-5 text-cream/50 font-light tracking-wide">
                      <li><Link to="/shop?cat=boxes" className="hover:text-gold">Artisan Boxes</Link></li>
                      <li><Link to="/shop?cat=strawberries" className="hover:text-gold">Dipped Selections</Link></li>
                      <li><Link to="/events" className="hover:text-gold">Fountain Rentals</Link></li>
                      <li><Link to="/shop?cat=gifts" className="hover:text-gold">Corporate High-Touch</Link></li>
                   </ul>
                </div>

                <div className="space-y-8">
                   <h4 className="text-xs font-bold tracking-[0.4em] uppercase text-gold">Concierge</h4>
                   <ul className="space-y-5 text-cream/50 font-light tracking-wide">
                      <li><Link to="/about" className="hover:text-gold">Our Philosophy</Link></li>
                      <li><Link to="/contact" className="hover:text-gold">WhatsApp Inquiries</Link></li>
                      <li><Link to="/delivery" className="hover:text-gold">Delivery Zones</Link></li>
                      <li><Link to="/faq" className="hover:text-gold">Gifting FAQ</Link></li>
                   </ul>
                </div>

                <div className="space-y-8 bg-cocoa/10 p-10 rounded-[2.5rem] border border-white/5">
                   <h4 className="text-xs font-bold tracking-[0.4em] uppercase text-gold">Visit Our Boutique</h4>
                   <div className="space-y-4 text-cream/60">
                      <p className="font-medium text-cream">{PICKUP_ADDRESS}</p>
                      <p className="text-sm font-light">Open Daily: 9am — 7pm</p>
                      <p className="text-sm font-light">Custom consults by request.</p>
                   </div>
                   <Button variant="outline" className="w-full text-xs font-black">Get Directions</Button>
                </div>
             </div>
             
             <div className="max-w-7xl mx-auto px-8 mt-32 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] text-cream/30 font-bold uppercase tracking-[0.4em]">
                <p>© 2026 Chocolate Dreams Jamaica. Produced by Luxury Melt.</p>
                <div className="flex gap-12">
                   <Link to="/terms">Terms of Indulgence</Link>
                   <Link to="/privacy">Data Privacy</Link>
                </div>
             </div>
          </footer>
        </div>
      </BrowserRouter>
    </AppContext.Provider>
  );
}
