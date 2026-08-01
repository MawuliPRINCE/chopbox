import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronRight, Clock, Truck, Star, MapPin, Phone, Image, Share2, Link as LinkIcon } from 'lucide-react';
import { menuCategories, featuredCombos, menuItems } from '../data/menuData';

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  const heroRef = useRef(null);
  const floatingBurgerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-title span', {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power4.out',
      });
      gsap.from('.hero-subtitle', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        delay: 0.6,
        ease: 'power3.out',
      });
      gsap.from('.hero-buttons', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        delay: 0.8,
        ease: 'power3.out',
      });
      if (floatingBurgerRef.current) {
        gsap.to(floatingBurgerRef.current, {
          y: -30,
          duration: 3,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
    }, heroRef);
    return () => ctx.revert();
  }, []);

  const features = [
    { icon: <Truck size={32} />, title: 'Fast Delivery', desc: 'Hot & fresh in 30 minutes or less' },
    { icon: <Star size={32} />, title: 'Fresh Ingredients', desc: 'Locally sourced, always fresh' },
    { icon: <Clock size={32} />, title: 'Affordable Prices', desc: 'Premium quality, fair prices' },
    { icon: <MapPin size={32} />, title: 'Community First', desc: 'Proudly serving our neighborhood' },
  ];

  const reviews = [
    { name: 'Sarah M.', rating: 5, text: 'Best burgers in town! The loaded fries are insane' },
    { name: 'Mike R.', rating: 5, text: 'Fast delivery and always hot. My go-to for lunch!' },
    { name: 'Jessica L.', rating: 5, text: 'The chicken sandwich is perfection. Highly recommend!' },
  ];

  return (
    <div ref={heroRef} className="overflow-hidden">
      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center pt-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-secondary to-primary" />
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-yellow rounded-full blur-[200px]" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-red rounded-full blur-[200px]" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-left">
            <h1 className="hero-title text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white leading-tight mb-6">
              <span className="block">ORDER YOUR</span>
              <span className="block text-accent-yellow">FAVORITE CHOP</span>
            </h1>
            <p className="hero-subtitle text-xl text-secondary-text mb-8 max-w-lg">
              Fresh Burgers • Loaded Fries • Fast Delivery
            </p>
            <div className="hero-buttons flex flex-wrap gap-4">
              <Link to="/menu" className="btn-primary text-lg px-8 py-4">Order Now</Link>
              <Link to="/about" className="btn-secondary text-lg px-8 py-4">Learn More</Link>
            </div>
          </div>
          <div className="relative hidden lg:block">
            <div ref={floatingBurgerRef} className="relative">
              <div className="w-full aspect-square bg-gradient-to-br from-accent-yellow/20 to-accent-red/20 rounded-full flex items-center justify-center">
                <img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&h=600&fit=crop" alt="Delicious Burger" className="w-4/5 h-4/5 object-cover rounded-full shadow-2xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED CATEGORIES */}
      <section className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-16">Explore Our <span className="text-accent-yellow">Menu</span></h2>
          <div className="grid md:grid-cols-3 gap-8">
            {menuCategories.slice(0, 3).map((category) => (
              <Link key={category.id} to={`/menu#${category.id}`} className="group card-surface p-8 hover:scale-105 transition-all duration-300 overflow-hidden">
                <div className="aspect-video rounded-xl overflow-hidden mb-6 bg-surface">
                  <div className="w-full h-full flex items-center justify-center text-6xl">{category.icon}</div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{category.name}</h3>
                <p className="text-secondary-text mb-4">Discover our delicious {category.name.toLowerCase()}</p>
                <span className="inline-flex items-center text-accent-yellow font-semibold group-hover:gap-2 transition-all">Explore <ChevronRight size={20} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED COMBOS */}
      <section className="py-24 bg-primary">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-4">Best-Selling <span className="text-accent-red">Combos</span></h2>
          <p className="text-secondary-text text-center mb-12 text-lg">Save big with our meal deals</p>
          <div className="flex overflow-x-auto gap-6 pb-8 snap-x">
            {featuredCombos.map((combo) => (
              <div key={combo.id} className="min-w-[320px] md:min-w-[380px] card-surface p-6 snap-start hover:scale-105 transition-transform duration-300">
                <div className="relative aspect-square rounded-xl overflow-hidden mb-4 bg-surface">
                  <div className="w-full h-full flex items-center justify-center text-6xl">🍔</div>
                  <span className="absolute top-4 right-4 bg-accent-red text-white px-3 py-1 rounded-full text-sm font-bold">{combo.savings}</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{combo.name}</h3>
                <p className="text-secondary-text text-sm mb-4">{combo.description}</p>
                <div className="flex items-center justify-between">
                  <div><span className="text-2xl font-bold text-accent-yellow">${combo.price}</span><span className="text-secondary-text line-through ml-2">${combo.originalPrice}</span></div>
                  <button className="btn-primary text-sm px-6 py-2">Order</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BRAND STORY */}
      <section className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">More Than <span className="text-accent-yellow">A Meal</span></h2>
              <p className="text-secondary-text text-lg mb-6 leading-relaxed">Chop Box started with a simple mission: serve amazing food that brings people together.</p>
              <p className="text-secondary-text text-lg mb-8 leading-relaxed">Every burger is crafted with care, every fry is cooked to perfection. This isn't just fast food – it's good food, made fast.</p>
              <Link to="/about" className="btn-secondary inline-flex items-center gap-2">Our Story <ChevronRight size={20} /></Link>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-accent-yellow/30 to-accent-red/30 rounded-3xl blur-xl" />
              <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&h=700&fit=crop" alt="Restaurant interior" className="relative rounded-2xl shadow-2xl w-full bg-surface" />
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-24 bg-primary">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-16">Why Choose <span className="text-accent-yellow">Chop Box</span></h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="card-surface p-8 text-center hover:scale-105 hover:-translate-y-2 transition-all duration-300">
                <div className="w-16 h-16 bg-accent-yellow/20 rounded-2xl flex items-center justify-center mx-auto mb-6 text-accent-yellow">{feature.icon}</div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-secondary-text">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CUSTOMER REVIEWS */}
      <section className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-16">What People <span className="text-accent-yellow">Say</span></h2>
          <div className="grid md:grid-cols-3 gap-8">
            {reviews.map((review, index) => (
              <div key={index} className="card-surface p-8">
                <div className="flex gap-1 mb-4">{[...Array(review.rating)].map((_, i) => (<Star key={i} size={20} className="fill-accent-yellow text-accent-yellow" />))}</div>
                <p className="text-secondary-text text-lg mb-6 italic">"{review.text}"</p>
                <p className="text-white font-bold">— {review.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="py-24 bg-surface">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Stay in the <span className="text-accent-yellow">Loop</span></h2>
          <p className="text-secondary-text text-lg mb-8">Get exclusive deals, new menu alerts, and more delivered to your inbox</p>
          <form className="flex flex-col sm:flex-row gap-4">
            <input type="email" placeholder="Enter your email" className="flex-1 bg-primary border border-white/10 rounded-xl px-6 py-4 text-white placeholder:text-secondary-text focus:outline-none focus:border-accent-yellow" />
            <button type="submit" className="btn-primary whitespace-nowrap">Subscribe</button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-primary border-t border-white/10 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-12 h-12 bg-accent-yellow rounded-xl flex items-center justify-center"><span className="text-2xl font-black text-primary">CB</span></div>
                <span className="text-2xl font-bold text-white">CHOP<span className="text-accent-yellow">BOX</span></span>
              </div>
              <p className="text-secondary-text mb-6">Premium fast food made with love and served with pride.</p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-surface rounded-full flex items-center justify-center text-white hover:bg-accent-yellow hover:text-primary transition-colors"><Image size={20} /></a>
                <a href="#" className="w-10 h-10 bg-surface rounded-full flex items-center justify-center text-white hover:bg-accent-yellow hover:text-primary transition-colors"><Share2 size={20} /></a>
                <a href="#" className="w-10 h-10 bg-surface rounded-full flex items-center justify-center text-white hover:bg-accent-yellow hover:text-primary transition-colors"><LinkIcon size={20} /></a>
              </div>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6">Quick Links</h4>
              <ul className="space-y-3">
                <li><Link to="/" className="text-secondary-text hover:text-accent-yellow transition-colors">Home</Link></li>
                <li><Link to="/menu" className="text-secondary-text hover:text-accent-yellow transition-colors">Menu</Link></li>
                <li><Link to="/offers" className="text-secondary-text hover:text-accent-yellow transition-colors">Offers</Link></li>
                <li><Link to="/locations" className="text-secondary-text hover:text-accent-yellow transition-colors">Locations</Link></li>
                <li><Link to="/about" className="text-secondary-text hover:text-accent-yellow transition-colors">About</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6">Contact</h4>
              <ul className="space-y-3 text-secondary-text">
                <li className="flex items-center gap-2"><Phone size={16} /> (555) 123-4567</li>
                <li className="flex items-center gap-2"><MapPin size={16} /> Multiple Locations</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6">Hours</h4>
              <ul className="space-y-3 text-secondary-text">
                <li>Mon - Thu: 10AM - 11PM</li>
                <li>Fri - Sat: 10AM - 12AM</li>
                <li>Sunday: 11AM - 10PM</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 text-center text-secondary-text">
            <p>&copy; {new Date().getFullYear()} Chop Box. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
