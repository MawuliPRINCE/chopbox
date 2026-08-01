import { MapPin, Phone, Clock, ChevronRight } from 'lucide-react';

const Locations = () => {
  const locations = [
    {
      id: 1,
      city: 'Downtown',
      address: '123 Main Street, City Center',
      phone: '(555) 123-4567',
      hours: { weekday: '10AM - 11PM', weekend: '10AM - 12AM' },
      image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&h=300&fit=crop',
    },
    {
      id: 2,
      city: 'Westside',
      address: '456 Oak Avenue, West District',
      phone: '(555) 234-5678',
      hours: { weekday: '10AM - 12AM', weekend: '10AM - 1AM' },
      image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=400&h=300&fit=crop',
    },
    {
      id: 3,
      city: 'Eastside',
      address: '789 Pine Road, East Village',
      phone: '(555) 345-6789',
      hours: { weekday: '10AM - 11PM', weekend: '11AM - 11PM' },
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop',
    },
    {
      id: 4,
      city: 'Northgate',
      address: '321 Elm Boulevard, North Hills',
      phone: '(555) 456-7890',
      hours: { weekday: '10AM - 11PM', weekend: '10AM - 12AM' },
      image: 'https://images.unsplash.com/photo-1554118805-11a36bae9821?w=400&h=300&fit=crop',
    },
  ];

  return (
    <div className="pt-24 min-h-screen bg-primary">
      {/* Hero */}
      <section className="py-16 bg-secondary">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-black text-white mb-4">
            Our <span className="text-accent-yellow">Locations</span>
          </h1>
          <p className="text-secondary-text text-lg">
            Find a Chop Box near you
          </p>
        </div>
      </section>

      {/* Locations Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
            {locations.map((location) => (
              <div
                key={location.id}
                className="card-surface overflow-hidden group hover:scale-105 transition-transform duration-300"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={location.image}
                    alt={location.city}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-white mb-4">{location.city}</h3>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex items-start gap-3 text-secondary-text">
                      <MapPin size={20} className="text-accent-yellow flex-shrink-0 mt-0.5" />
                      <span>{location.address}</span>
                    </div>
                    <div className="flex items-center gap-3 text-secondary-text">
                      <Phone size={20} className="text-accent-yellow flex-shrink-0" />
                      <span>{location.phone}</span>
                    </div>
                    <div className="flex items-start gap-3 text-secondary-text">
                      <Clock size={20} className="text-accent-yellow flex-shrink-0 mt-0.5" />
                      <div>
                        <span className="block">Mon-Fri: {location.hours.weekday}</span>
                        <span className="block">Sat-Sun: {location.hours.weekend}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button className="flex-1 btn-primary text-sm py-3">Call Now</button>
                    <button className="flex-1 btn-secondary text-sm py-3 inline-flex items-center justify-center gap-2">
                      Directions <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery Areas */}
      <section className="py-16 bg-secondary">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-white text-center mb-8">
            Delivery Areas
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {['City Center', 'West District', 'East Village', 'North Hills', 'South Bay', 'Downtown', 'Midtown', 'Uptown'].map((area) => (
              <div key={area} className="card-surface p-4 text-center">
                <MapPin size={24} className="text-accent-yellow mx-auto mb-2" />
                <p className="text-white font-medium">{area}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Locations;
