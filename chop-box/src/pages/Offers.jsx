import { Clock, Tag } from 'lucide-react';

const Offers = () => {
  const offers = [
    {
      id: 1,
      title: '20% OFF First Order',
      description: 'New customers get 20% off their first order when they download the app',
      code: 'WELCOME20',
      expiry: 'Ongoing',
      color: 'from-accent-red to-orange-500',
    },
    {
      id: 2,
      title: 'Free Fries Friday',
      description: 'Get free loaded fries with any burger purchase every Friday',
      code: 'FRIESFRIDAY',
      expiry: 'Every Friday',
      color: 'from-accent-yellow to-orange-400',
    },
    {
      id: 3,
      title: 'Family Pack Deal',
      description: 'Save $12 on our Family Pack - 4 burgers, 4 fries, 4 drinks',
      code: 'FAMILY12',
      expiry: 'This Weekend',
      color: 'from-purple-500 to-pink-500',
    },
    {
      id: 4,
      title: 'Happy Hour Special',
      description: '50% off all drinks from 2PM - 5PM daily',
      code: 'HAPPYHOUR',
      expiry: 'Daily 2PM-5PM',
      color: 'from-blue-500 to-cyan-500',
    },
  ];

  return (
    <div className="pt-24 min-h-screen bg-primary">
      {/* Hero */}
      <section className="py-16 bg-secondary">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-black text-white mb-4">
            Exclusive <span className="text-accent-yellow">Offers</span>
          </h1>
          <p className="text-secondary-text text-lg">
            Save big on your favorite meals
          </p>
        </div>
      </section>

      {/* Offers Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
            {offers.map((offer) => (
              <div
                key={offer.id}
                className="card-surface overflow-hidden group hover:scale-105 transition-transform duration-300"
              >
                <div className={`h-2 bg-gradient-to-r ${offer.color}`} />
                <div className="p-8">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-2 text-accent-yellow">
                      <Tag size={20} />
                      <span className="font-bold text-sm">{offer.code}</span>
                    </div>
                    <div className="flex items-center gap-2 text-secondary-text text-sm">
                      <Clock size={16} />
                      <span>{offer.expiry}</span>
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">{offer.title}</h3>
                  <p className="text-secondary-text mb-6">{offer.description}</p>
                  <button className="btn-primary w-full">
                    Use Code
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* App Download CTA */}
      <section className="py-16 bg-gradient-to-r from-accent-yellow to-accent-red">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Get Even More Deals
          </h2>
          <p className="text-white/90 text-lg mb-8">
            Download the Chop Box app for exclusive offers, early access to new menu items, and loyalty rewards
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-white text-primary font-bold px-8 py-4 rounded-xl hover:scale-105 transition-transform">
              App Store
            </button>
            <button className="bg-white text-primary font-bold px-8 py-4 rounded-xl hover:scale-105 transition-transform">
              Google Play
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Offers;
