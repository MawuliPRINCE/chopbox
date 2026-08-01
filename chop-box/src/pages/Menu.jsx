import { useState } from 'react';
import { Search, Plus, ChevronRight } from 'lucide-react';
import { menuCategories, menuItems } from '../data/menuData';

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('burgers');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = menuItems[activeCategory]?.filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.description.toLowerCase().includes(searchQuery.toLowerCase())
  ) || [];

  return (
    <div className="pt-24 min-h-screen bg-primary">
      {/* Hero */}
      <section className="py-16 bg-secondary">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-black text-white mb-4">
            Our <span className="text-accent-yellow">Menu</span>
          </h1>
          <p className="text-secondary-text text-lg mb-8">
            Discover delicious flavors crafted with love
          </p>
          
          {/* Search */}
          <div className="max-w-xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-secondary-text" size={20} />
            <input
              type="text"
              placeholder="Search for your favorite food..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-surface border border-white/10 rounded-xl pl-12 pr-4 py-4 text-white placeholder:text-secondary-text focus:outline-none focus:border-accent-yellow"
            />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="sticky top-20 z-40 bg-primary/95 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex overflow-x-auto gap-4 py-4 scrollbar-hide">
            {menuCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`whitespace-nowrap px-6 py-3 rounded-xl font-semibold transition-all ${
                  activeCategory === category.id
                    ? 'bg-accent-yellow text-primary'
                    : 'bg-surface text-secondary-text hover:text-white'
                }`}
              >
                {category.icon} {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Items */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item) => (
              <div key={item.id} className="card-surface p-4 hover:scale-105 transition-transform duration-300 group">
                <div className="aspect-square rounded-xl overflow-hidden mb-4 relative">
                  <img
                    src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=300&fit=crop"
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {item.popular && (
                    <span className="absolute top-2 right-2 bg-accent-yellow text-primary px-2 py-1 rounded-full text-xs font-bold">
                      Popular
                    </span>
                  )}
                </div>
                <h3 className="text-lg font-bold text-white mb-1">{item.name}</h3>
                <p className="text-secondary-text text-sm mb-3 line-clamp-2">{item.description}</p>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-accent-yellow font-bold text-lg">${item.price}</span>
                    <span className="text-secondary-text text-xs ml-2">{item.calories} cal</span>
                  </div>
                  <button className="bg-accent-yellow text-primary p-2 rounded-lg hover:scale-110 transition-transform">
                    <Plus size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="text-center py-20">
              <p className="text-secondary-text text-xl">No items found matching "{searchQuery}"</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Menu;
