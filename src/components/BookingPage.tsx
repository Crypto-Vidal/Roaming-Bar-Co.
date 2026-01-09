import React, { useState, useEffect } from 'react';
import {
  Check,
  Martini,
  Wine,
  Gem,
  Droplets,
  Snowflake,
  X
} from 'lucide-react';

/* --- COMPONENT: BOOKING MODAL (The "Closer") --- */
const BookingModal = ({ isOpen, onClose, total, selectionCount, packageTitle }: {
  isOpen: boolean;
  onClose: () => void;
  total: number;
  selectionCount: number;
  packageTitle: string;
}) => {
  // Prevent scrolling on the body when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end md:items-center justify-center p-0 md:p-4">
      {/* Dark Backdrop with Blur */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* The Modal Card */}
      <div className="relative bg-slate-900 border-t md:border border-yellow-500/30 w-full max-w-md md:rounded-2xl rounded-t-2xl shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-10 duration-300">

        {/* Header */}
        <div className="bg-slate-950 p-6 border-b border-slate-800 flex justify-between items-center">
          <div>
            <h3 className="text-xl font-serif text-white">Secure Your Date</h3>
            <p className="text-sm text-yellow-500">You're almost done!</p>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-white transition-colors bg-slate-800 rounded-full hover:bg-slate-700">
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">

          {/* Order Summary Mini-Card */}
          <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700 flex justify-between items-center mb-6">
            <div>
              <p className="text-white font-medium">{packageTitle}</p>
              <p className="text-xs text-slate-400">
                {selectionCount === 0 ? 'No extra add-ons' : `${selectionCount} extra add-ons selected`}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-slate-400 uppercase">Est. Total</p>
              <p className="text-xl font-serif text-yellow-500">${total.toLocaleString()}</p>
            </div>
          </div>

          {/* Form Fields */}
          <div className="space-y-4">
            <div>
              <label className="block text-xs uppercase text-slate-500 font-bold mb-1">Full Name</label>
              <input type="text" className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white focus:border-yellow-500 focus:outline-none transition-colors" placeholder="Jane Doe" />
            </div>

            <div>
              <label className="block text-xs uppercase text-slate-500 font-bold mb-1">Event Date</label>
              <input type="date" className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white focus:border-yellow-500 focus:outline-none transition-colors" />
            </div>

            <div className="grid grid-cols-2 gap-4">
               <div>
                <label className="block text-xs uppercase text-slate-500 font-bold mb-1">Guest Count</label>
                <input type="number" className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white focus:border-yellow-500 focus:outline-none transition-colors" placeholder="75" />
              </div>
              <div>
                <label className="block text-xs uppercase text-slate-500 font-bold mb-1">Zip Code</label>
                <input type="text" className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white focus:border-yellow-500 focus:outline-none transition-colors" placeholder="55401" />
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase text-slate-500 font-bold mb-1">Email Address</label>
              <input type="email" className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-white focus:border-yellow-500 focus:outline-none transition-colors" placeholder="jane@example.com" />
            </div>
          </div>

          <button className="w-full bg-yellow-500 hover:bg-yellow-400 text-black font-bold py-4 rounded-lg mt-4 transition-all transform active:scale-[0.98] shadow-lg shadow-yellow-500/20">
            Send Inquiry
          </button>

          <p className="text-center text-xs text-slate-500 mt-2">
            No payment required today. We'll check availability and confirm.
          </p>
        </div>
      </div>
    </div>
  );
};

/* --- MAIN PAGE COMPONENT --- */
const BookingPage = () => {
  // State
  const [selectedPackage, setSelectedPackage] = useState('signature');
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Data
  const packages = [
    {
      id: 'base',
      title: 'Base Package',
      price: 750,
      duration: '2 hours',
      icon: <Martini className="w-8 h-8 mb-4 text-yellow-500" />,
      features: ['Professional Bartender', 'Full Bar Setup & Teardown', '5-Drink Menu Included'],
      isPopular: false
    },
    {
      id: 'signature',
      title: 'Signature Package',
      price: 1200,
      duration: '3 hours',
      icon: <Wine className="w-8 h-8 mb-4 text-yellow-900" />,
      features: ['Everything in Base, plus:', 'Bartender', 'Shopping Guide & Setup'],
      isPopular: true
    },
    {
      id: 'premium',
      title: 'Premium Package',
      price: 1800,
      duration: '4 hours',
      icon: <Gem className="w-8 h-8 mb-4 text-yellow-500" />,
      features: ['Everything in Signature, plus:', 'Hydration Stn.', 'Bar Lighting', 'Framed Menu'],
      isPopular: false
    }
  ];

  const addons = [
    {
      id: 'mocktail',
      title: 'Craft Mocktail Station',
      desc: '2 Signature non-alcoholic creations with fresh juices and garnishes.',
      price: 250,
      priceLabel: 'flat fee',
      image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=600',
    },
    {
      id: 'glassware',
      title: 'Real Glassware Upgrade',
      desc: 'Upgrade from premium tossware to real crystal glassware (Wine/Rocks/Coupes).',
      price: 300,
      priceLabel: 'est. for 75 guests',
      image: 'https://images.unsplash.com/photo-1572116469696-958721b7d6ca?auto=format&fit=crop&q=80&w=600',
    },
    {
      id: 'hydration',
      title: 'Hydration Station',
      desc: 'Self-serve infused water dispenser (Cucumber/Mint) for guests.',
      price: 100,
      priceLabel: 'flat fee',
      isIconCard: true,
      icon: <Droplets className="w-10 h-10 text-yellow-500" />
    },
    {
      id: 'bartender',
      title: 'Additional Bartender',
      desc: 'Recommended for events with 75+ guests for seamless service.',
      price: 300,
      priceLabel: 'flat fee',
      image: 'https://images.unsplash.com/photo-1574096079513-d82599602950?auto=format&fit=crop&q=80&w=600',
    },
    {
      id: 'coffee',
      title: 'Coffee & Tea Station',
      desc: 'Urns of hot coffee & hot water, cream, sugars, and cups for end-of-night.',
      price: 200,
      priceLabel: 'flat fee',
      image: 'https://images.unsplash.com/photo-1517701604599-bb29b5c7dd8b?auto=format&fit=crop&q=80&w=600',
    },
    {
      id: 'fresh',
      title: 'Fresh Mixer Package',
      desc: 'Replace standard mixers with fresh-squeezed juices and craft sodas.',
      price: 150,
      priceLabel: 'est. upgrade',
      image: 'https://images.unsplash.com/photo-1615887023516-9b6e5d53675f?auto=format&fit=crop&q=80&w=600',
    },
    {
      id: 'ice',
      title: 'Ice Concierge Service',
      desc: 'We provide & transport up to 200lbs of ice.',
      price: 100,
      priceLabel: 'flat fee',
      isIconCard: true,
      icon: <Snowflake className="w-10 h-10 text-yellow-500" />
    },
    {
      id: 'extra_hour',
      title: 'Extra Hour of Service',
      desc: 'Keep the party going. Includes staff time and standard service.',
      price: 150,
      priceLabel: '/ hour',
      image: 'https://images.unsplash.com/photo-1566737236500-c8ac43014a67?auto=format&fit=crop&q=80&w=600',
    }
  ];

  // Logic
  const handleAddonToggle = (id: string) => {
    if (selectedAddons.includes(id)) {
      setSelectedAddons(selectedAddons.filter(item => item !== id));
    } else {
      setSelectedAddons([...selectedAddons, id]);
    }
  };

  const calculateTotal = () => {
    const packagePrice = packages.find(p => p.id === selectedPackage)?.price || 0;
    const addonsPrice = addons
      .filter(addon => selectedAddons.includes(addon.id))
      .reduce((sum, addon) => sum + addon.price, 0);
    return packagePrice + addonsPrice;
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans pb-32">

      {/* 1. HERO SECTION */}
      <div className="relative h-[400px] w-full flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1574096079513-d82599602950?auto=format&fit=crop&q=80&w=1200')",
            filter: 'blur(4px)',
            transform: 'scale(1.1)'
          }}
        />
        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10 text-center px-4 max-w-2xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-serif text-white mb-4 tracking-wide">
            Elevate Your Celebration
          </h1>
          <p className="text-lg text-slate-300 font-light">
            Professional mobile bartending packages designed for unforgettable experiences.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 -mt-10 relative z-20">

        {/* 2. PACKAGES SECTION */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              onClick={() => setSelectedPackage(pkg.id)}
              className={`
                relative p-8 rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col
                ${selectedPackage === pkg.id
                  ? 'bg-slate-900 border-yellow-500 shadow-[0_0_30px_rgba(234,179,8,0.15)] transform md:-translate-y-2'
                  : 'bg-slate-900/80 border-slate-800 hover:border-yellow-500/50 hover:bg-slate-900'}
              `}
            >
              {pkg.isPopular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-yellow-500 text-black text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">
                  Most Popular
                </div>
              )}

              <div className="flex justify-center">{pkg.icon}</div>
              <h3 className="text-2xl font-serif text-center text-white mb-2">{pkg.title}</h3>
              <div className="text-center mb-6">
                <span className="text-3xl font-bold text-yellow-500">${pkg.price.toLocaleString()}</span>
                <span className="text-slate-400 text-sm"> / {pkg.duration}</span>
              </div>

              <div className="space-y-4 mb-8 flex-grow">
                <p className="text-xs uppercase tracking-widest text-slate-500 font-bold text-center">Inclusions</p>
                {pkg.features.map((feat, i) => (
                  <div key={i} className="flex items-start gap-3">
                     <Check className="w-5 h-5 text-yellow-500 shrink-0" />
                     <span className="text-sm text-slate-300">{feat}</span>
                  </div>
                ))}
              </div>

              <button
                className={`w-full py-3 rounded-lg font-bold transition-all
                  ${selectedPackage === pkg.id
                    ? 'bg-yellow-500 text-black'
                    : 'bg-transparent border border-yellow-500 text-yellow-500 hover:bg-yellow-500/10'}
                `}
              >
                {selectedPackage === pkg.id ? 'Selected' : `Select ${pkg.title.split(' ')[0]}`}
              </button>
            </div>
          ))}
        </div>

        {/* 3. ADD-ONS HEADER */}
        <div className="text-center mb-10">
          <h2 className="text-3xl font-serif text-white mb-2">Enhance Your Experience</h2>
          <p className="text-slate-400">Customize your bar with premium upgrades.</p>
        </div>

        {/* 4. ADD-ONS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {addons.map((addon) => {
            const isSelected = selectedAddons.includes(addon.id);
            return (
              <div
                key={addon.id}
                onClick={() => handleAddonToggle(addon.id)}
                className={`
                  group relative overflow-hidden rounded-2xl bg-slate-900 border transition-all duration-300 cursor-pointer
                  ${isSelected
                    ? 'border-yellow-500 shadow-[0_0_20px_rgba(234,179,8,0.1)]'
                    : 'border-slate-800 hover:border-yellow-500/50'}
                `}
              >
                {/* Image Section with Zoom Effect */}
                {!addon.isIconCard ? (
                  <div className="h-48 overflow-hidden relative">
                    <img
                      src={addon.image}
                      alt={addon.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent opacity-90" />
                  </div>
                ) : (
                  <div className="h-24 bg-slate-800/50 flex items-center justify-center">
                    {addon.icon}
                  </div>
                )}

                {/* Content */}
                <div className={`p-6 ${!addon.isIconCard ? '-mt-20 relative z-10' : ''}`}>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-serif text-white group-hover:text-yellow-400 transition-colors">
                      {addon.title}
                    </h3>
                    <div className={`
                      w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all
                      ${isSelected ? 'bg-yellow-500 border-yellow-500' : 'border-slate-600 group-hover:border-yellow-500'}
                    `}>
                      {isSelected && <Check className="w-4 h-4 text-black" />}
                    </div>
                  </div>

                  <p className="text-slate-400 text-sm mb-4 leading-relaxed">
                    {addon.desc}
                  </p>

                  <div className="flex items-baseline gap-2">
                    <span className="text-lg font-bold text-yellow-500">${addon.price}</span>
                    <span className="text-xs text-slate-500 uppercase tracking-wide">{addon.priceLabel}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 5. STICKY TOTAL FOOTER */}
      <div className="fixed bottom-6 left-4 right-4 md:left-1/2 md:-translate-x-1/2 md:w-[600px] z-50">
        <div className="bg-slate-900/90 backdrop-blur-md border border-slate-700 rounded-xl p-4 shadow-2xl flex items-center justify-between">
          <div>
            <p className="text-slate-400 text-xs uppercase tracking-widest mb-1">Estimated Total</p>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-serif font-bold text-white">
                ${calculateTotal().toLocaleString()}
              </span>
              <span className="text-sm text-slate-500">
                 ({selectedAddons.length} add-ons)
              </span>
            </div>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-yellow-500 hover:bg-yellow-400 text-black font-bold py-3 px-8 rounded-lg transition-colors"
          >
            Book Now
          </button>
        </div>
      </div>

      {/* 6. MODAL INJECTION */}
      <BookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        total={calculateTotal()}
        selectionCount={selectedAddons.length}
        packageTitle={packages.find(p => p.id === selectedPackage)?.title || ''}
      />

    </div>
  );
};

export default BookingPage;
