import { Target, Heart, Users, Award } from 'lucide-react';

const About = () => {
  const values = [
    { icon: <Target size={32} />, title: 'Quality First', desc: 'We never compromise on ingredients or taste' },
    { icon: <Heart size={32} />, title: 'Made with Love', desc: 'Every meal is prepared with care and passion' },
    { icon: <Users size={32} />, title: 'Community Driven', desc: 'We are proud to serve our local neighborhoods' },
    { icon: <Award size={32} />, title: 'Excellence', desc: 'Striving for perfection in everything we do' },
  ];

  const team = [
    { name: 'Alex Chen', role: 'Founder & CEO', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&h=300&fit=crop' },
    { name: 'Maria Santos', role: 'Head Chef', image: 'https://images.unsplash.com/photo-1573496359-09a1c8e289f9?w=300&h=300&fit=crop' },
    { name: 'James Wilson', role: 'Operations Director', image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&h=300&fit=crop' },
    { name: 'Sarah Kim', role: 'Marketing Lead', image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop' },
  ];

  return (
    <div className="pt-24 min-h-screen bg-primary">
      {/* Hero */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-black text-white mb-6">
            Our <span className="text-accent-yellow">Story</span>
          </h1>
          <p className="text-secondary-text text-xl max-w-3xl mx-auto leading-relaxed">
            Chop Box began with a simple vision: to create amazing food that brings people together. 
            What started as a small food truck has grown into a beloved local brand, but our commitment 
            to quality and community remains unchanged.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-white mb-6">
                More Than Just <span className="text-accent-yellow">Fast Food</span>
              </h2>
              <p className="text-secondary-text text-lg mb-6 leading-relaxed">
                We believe that fast food doesn't have to mean compromised quality. Every ingredient 
                is carefully selected, every recipe is thoughtfully crafted, and every meal is prepared 
                with the same care we'd give our own families.
              </p>
              <p className="text-secondary-text text-lg mb-8 leading-relaxed">
                From our signature burgers to our loaded fries, everything on our menu is made fresh 
                daily using locally sourced ingredients whenever possible. We're not just feeding you – 
                we're creating experiences that keep you coming back.
              </p>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-accent-yellow/30 to-accent-red/30 rounded-3xl blur-xl" />
              <img
                src="https://images.unsplash.com/photo-1556910103-1c02745a30bf?w=600&h=700&fit=crop"
                alt="Our kitchen"
                className="relative rounded-2xl shadow-2xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-white text-center mb-12">
            Our <span className="text-accent-yellow">Values</span>
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="card-surface p-8 text-center hover:scale-105 transition-transform duration-300">
                <div className="w-16 h-16 bg-accent-yellow/20 rounded-2xl flex items-center justify-center mx-auto mb-6 text-accent-yellow">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{value.title}</h3>
                <p className="text-secondary-text">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-white text-center mb-4">
            Meet The <span className="text-accent-yellow">Team</span>
          </h2>
          <p className="text-secondary-text text-center mb-12 text-lg">
            The passionate people behind Chop Box
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="group text-center">
                <div className="aspect-square rounded-2xl overflow-hidden mb-4">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <h3 className="text-xl font-bold text-white">{member.name}</h3>
                <p className="text-accent-yellow">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-gradient-to-r from-accent-yellow to-accent-red">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { number: '50K+', label: 'Happy Customers' },
              { number: '5', label: 'Locations' },
              { number: '100%', label: 'Fresh Ingredients' },
              { number: '30min', label: 'Avg Delivery Time' },
            ].map((stat, index) => (
              <div key={index}>
                <div className="text-4xl md:text-5xl font-black text-white mb-2">{stat.number}</div>
                <div className="text-white/90 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
