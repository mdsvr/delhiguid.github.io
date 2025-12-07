import React, { useState, useEffect } from 'react';
import { MapPin, Navigation, Hotel, Building2, Train, Star, CheckCircle, Menu, X, ArrowUp, Instagram, Facebook, Phone, Mail, Clock } from 'lucide-react';

const HotelSainaMap = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const hotelInfo = {
    name: "Hotel Saina International",
    fullName: "Hotel Saina International - Near Connaught Place & New Delhi Railway Station",
    address: "2324, Chuna Mandi, Paharganj, Near Imperial Cinema",
    postalCode: "Central Delhi, Delhi - 110055",
    rating: "⭐⭐⭐⭐ (4.1/5)",
    reviews: "Rated 8.2 by Booking.com guests",
    distance: {
      railway: "500 meters (5-7 min walk)",
      connaught: "1.6 km (1 mile)",
      embassy: "9-10 km"
    }
  };

  const destinations = [
    {
      name: "New Delhi Railway Station",
      icon: Train,
      color: "purple",
      distance: "500 meters",
      time: "5-7 min walk",
      details: "Walking distance from hotel",
      mapsLink: "https://www.google.com/maps/dir/Hotel+Saina+International,+2324,+Chuna+Mandi,+Paharganj,+Delhi,+110055/New+Delhi+Railway+Station,+New+Delhi"
    },
    {
      name: "Shivaji Stadium Metro Station",
      address: "Baba Kharak Singh Marg, Connaught Place",
      postalCode: "New Delhi - 110001",
      icon: MapPin,
      color: "green",
      distance: "1.6 km (1 mile)",
      time: "8-12 min by car / 20 min walk",
      details: "Connaught Place area",
      mapsLink: "https://www.google.com/maps/dir/Hotel+Saina+International,+2324,+Chuna+Mandi,+Paharganj,+Delhi,+110055/Shivaji+Stadium+Metro+Station,+Baba+Kharak+Singh+Marg,+Connaught+Place,+New+Delhi,+110001"
    },
    {
      name: "U.S. Embassy",
      address: "Shantipath, Chanakyapuri",
      postalCode: "New Delhi - 110021",
      icon: Building2,
      color: "blue",
      distance: "9-10 km",
      time: "18-25 min by car",
      details: "Diplomatic enclave area",
      mapsLink: "https://www.google.com/maps/dir/Hotel+Saina+International,+2324,+Chuna+Mandi,+Paharganj,+Delhi,+110055/U.S.+Embassy,+Shantipath,+Chanakyapuri,+New+Delhi,+110021"
    }
  ];

  const features = [
    "Free WiFi & Parking",
    "24-Hour Room Service",
    "Free Airport Shuttle",
    "Family Rooms Available",
    "Restaurant & Cafe",
    "Tour Desk",
    "Currency Exchange",
    "Terrace"
  ];

  const nearbyAttractions = [
    { 
      name: "Connaught Place", 
      distance: "1.6 km",
      category: "Shopping & Dining",
      description: "Central Delhi's iconic shopping and business hub",
      time: "8-10 min",
      mapsLink: "https://www.google.com/maps/dir/Hotel+Saina+International,+Paharganj,+Delhi/Connaught+Place,+New+Delhi"
    },
    { 
      name: "Gurudwara Bangla Sahib", 
      distance: "1.9 km",
      category: "Religious",
      description: "Beautiful Sikh temple with golden dome, near Connaught Place",
      time: "10-12 min",
      mapsLink: "https://www.google.com/maps/dir/Hotel+Saina+International,+Paharganj,+Delhi/Gurudwara+Bangla+Sahib,+New+Delhi"
    },
    { 
      name: "Jantar Mantar", 
      distance: "3.3 km",
      category: "Historical",
      description: "Ancient astronomical observatory from 1724",
      time: "12-15 min",
      mapsLink: "https://www.google.com/maps/dir/Hotel+Saina+International,+Paharganj,+Delhi/Jantar+Mantar,+New+Delhi"
    },
    { 
      name: "India Gate", 
      distance: "4.5 km",
      category: "Monument",
      description: "Iconic war memorial and landmark of Delhi",
      time: "15-20 min",
      mapsLink: "https://www.google.com/maps/dir/Hotel+Saina+International,+Paharganj,+Delhi/India+Gate,+New+Delhi"
    },
    { 
      name: "Red Fort (Lal Qila)", 
      distance: "3.5 km",
      category: "UNESCO Heritage",
      description: "Massive Mughal fort with stunning red sandstone architecture",
      time: "12-15 min",
      mapsLink: "https://www.google.com/maps/dir/Hotel+Saina+International,+Paharganj,+Delhi/Red+Fort,+Chandni+Chowk,+New+Delhi"
    },
    { 
      name: "Jama Masjid", 
      distance: "3.2 km",
      category: "Religious/UNESCO",
      description: "India's largest mosque, Shah Jahan's masterpiece",
      time: "12-15 min",
      mapsLink: "https://www.google.com/maps/dir/Hotel+Saina+International,+Paharganj,+Delhi/Jama+Masjid,+Chandni+Chowk,+New+Delhi"
    },
    { 
      name: "Chandni Chowk", 
      distance: "3.5 km",
      category: "Market/Food",
      description: "Historic Old Delhi market, famous for street food",
      time: "12-15 min",
      mapsLink: "https://www.google.com/maps/dir/Hotel+Saina+International,+Paharganj,+Delhi/Chandni+Chowk,+New+Delhi"
    },
    { 
      name: "Humayun's Tomb", 
      distance: "8 km",
      category: "UNESCO Heritage",
      description: "Beautiful garden tomb, prototype of Taj Mahal",
      time: "20-25 min",
      mapsLink: "https://www.google.com/maps/dir/Hotel+Saina+International,+Paharganj,+Delhi/Humayun+Tomb,+New+Delhi"
    },
    { 
      name: "Qutub Minar", 
      distance: "16 km",
      category: "UNESCO Heritage",
      description: "World's tallest brick minaret at 73 meters",
      time: "35-40 min",
      mapsLink: "https://www.google.com/maps/dir/Hotel+Saina+International,+Paharganj,+Delhi/Qutub+Minar,+Mehrauli,+New+Delhi"
    },
    { 
      name: "Lotus Temple", 
      distance: "15 km",
      category: "Religious/Architecture",
      description: "Stunning lotus-shaped Bahá'í House of Worship",
      time: "30-35 min",
      mapsLink: "https://www.google.com/maps/dir/Hotel+Saina+International,+Paharganj,+Delhi/Lotus+Temple,+New+Delhi"
    },
    { 
      name: "Akshardham Temple", 
      distance: "10.5 km",
      category: "Religious/Cultural",
      description: "Grand Hindu temple complex with cultural exhibits",
      time: "25-30 min",
      mapsLink: "https://www.google.com/maps/dir/Hotel+Saina+International,+Paharganj,+Delhi/Akshardham+Temple,+New+Delhi"
    },
    { 
      name: "Lodhi Gardens", 
      distance: "7 km",
      category: "Park/Historical",
      description: "Beautiful garden with 15th century tombs and monuments",
      time: "18-22 min",
      mapsLink: "https://www.google.com/maps/dir/Hotel+Saina+International,+Paharganj,+Delhi/Lodhi+Garden,+New+Delhi"
    },
    { 
      name: "Rashtrapati Bhavan", 
      distance: "5 km",
      category: "Government/Architecture",
      description: "President's residence, stunning colonial architecture",
      time: "15-18 min",
      mapsLink: "https://www.google.com/maps/dir/Hotel+Saina+International,+Paharganj,+Delhi/Rashtrapati+Bhavan,+New+Delhi"
    },
    { 
      name: "Karol Bagh Market", 
      distance: "1.9 km",
      category: "Shopping",
      description: "Popular shopping area for clothes and accessories",
      time: "10-12 min",
      mapsLink: "https://www.google.com/maps/dir/Hotel+Saina+International,+Paharganj,+Delhi/Karol+Bagh,+New+Delhi"
    },
    { 
      name: "Hazrat Nizamuddin Dargah", 
      distance: "8.5 km",
      category: "Religious/Cultural",
      description: "Famous Sufi shrine with qawwali performances",
      time: "20-25 min",
      mapsLink: "https://www.google.com/maps/dir/Hotel+Saina+International,+Paharganj,+Delhi/Hazrat+Nizamuddin+Dargah,+New+Delhi"
    }
  ];

  const getColorClass = (color) => {
    switch (color) {
      case 'purple': return 'bg-purple-100 text-purple-600 border-purple-200 hover:border-purple-300';
      case 'green': return 'bg-green-100 text-green-600 border-green-200 hover:border-green-300';
      case 'blue': return 'bg-blue-100 text-blue-600 border-blue-200 hover:border-blue-300';
      default: return 'bg-gray-100 text-gray-600 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">

      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center cursor-pointer" onClick={() => scrollToSection('home')}>
              <Hotel className="h-8 w-8 text-indigo-600 mr-2" />
              <span className="font-bold text-xl tracking-tight text-gray-900">Hotel Saina Int.</span>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8 items-center">
              {['Home', 'Distances', 'Attractions', 'Itineraries', 'Tips'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-gray-600 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  {item}
                </button>
              ))}
              <a href="tel:+911112345678" className="bg-indigo-600 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-indigo-700 transition-colors">
                Book Now
              </a>
            </div>

            {/* Mobile menu button */}
            <div className="flex items-center md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:text-indigo-600 focus:outline-none"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {['Home', 'Distances', 'Attractions', 'Itineraries', 'Tips'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-50"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <div id="home" className="relative bg-indigo-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-purple-900 to-blue-900 opacity-90"></div>
        <div className="absolute inset-0" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1920&q=80')", backgroundSize: 'cover', backgroundPosition: 'center', mixBlendMode: 'overlay', opacity: 0.2 }}></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm mb-6">
              <Star className="w-4 h-4 text-yellow-400 fill-current" />
              <span className="text-sm font-medium text-white/90">{hotelInfo.rating} Rated on Booking.com</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
              {hotelInfo.name}
            </h1>
            <p className="text-xl text-indigo-100 mb-8 max-w-2xl leading-relaxed">
              Your gateway to Delhi. Steps away from New Delhi Railway Station and Connaught Place. Comfort meets convenience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <button onClick={() => scrollToSection('distances')} className="px-8 py-3.5 bg-white text-indigo-900 rounded-full font-bold hover:bg-gray-100 transition-colors shadow-lg flex items-center justify-center gap-2">
                <Navigation size={20} />
                Explore Location
              </button>
              <button onClick={() => scrollToSection('attractions')} className="px-8 py-3.5 bg-indigo-600/50 backdrop-blur-md border border-white/20 text-white rounded-full font-bold hover:bg-indigo-600/70 transition-colors flex items-center justify-center gap-2">
                <MapPin size={20} />
                Nearby Attractions
              </button>
            </div>
          </div>

          <div className="flex-1 w-full max-w-md bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 shadow-2xl">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <CheckCircle className="text-green-400" /> Why Guests Love Us
            </h3>
            <div className="space-y-3">
              {features.slice(0, 5).map((feature, idx) => (
                <div key={idx} className="flex items-center gap-3 text-indigo-50 bg-white/5 p-3 rounded-lg">
                  <CheckCircle size={16} className="text-indigo-300 flex-shrink-0" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-10 grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-xl border border-gray-100 flex items-start gap-4 hover:transform hover:-translate-y-1 transition-transform duration-300">
            <div className="bg-purple-100 p-3 rounded-lg">
              <Train className="text-purple-600 w-8 h-8" />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Railway Station</p>
              <h3 className="text-2xl font-bold text-gray-900">500 m</h3>
              <p className="text-sm text-gray-600 mt-1">5-7 min walk</p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-xl border border-gray-100 flex items-start gap-4 hover:transform hover:-translate-y-1 transition-transform duration-300">
            <div className="bg-green-100 p-3 rounded-lg">
              <MapPin className="text-green-600 w-8 h-8" />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Connaught Place</p>
              <h3 className="text-2xl font-bold text-gray-900">1.6 km</h3>
              <p className="text-sm text-gray-600 mt-1">Shopping Hub</p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-xl border border-gray-100 flex items-start gap-4 hover:transform hover:-translate-y-1 transition-transform duration-300">
             <div className="bg-blue-100 p-3 rounded-lg">
              <Building2 className="text-blue-600 w-8 h-8" />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider">U.S. Embassy</p>
              <h3 className="text-2xl font-bold text-gray-900">9-10 km</h3>
              <p className="text-sm text-gray-600 mt-1">Diplomatic Enclave</p>
            </div>
          </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-24">
        
        {/* Distances Section */}
        <section id="distances" className="scroll-mt-24">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-indigo-600 font-semibold tracking-wide uppercase text-sm">Location</span>
            <h2 className="mt-2 text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Prime Location, Ultimate Convenience
            </h2>
            <p className="mt-4 text-xl text-gray-500">
              Stay in the heart of Delhi with effortless connectivity to major transit points.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {destinations.map((dest, index) => {
              const Icon = dest.icon;
              return (
                <div key={index} className="group bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-300 flex flex-col h-full">
                  <div className={`h-2 w-full bg-${dest.color}-500`}></div>
                  <div className="p-8 flex-1 flex flex-col">
                    <div className="flex items-center justify-between mb-6">
                      <div className={`p-3 rounded-xl ${getColorClass(dest.color).split(' ')[0]} ${getColorClass(dest.color).split(' ')[1]}`}>
                        <Icon size={32} />
                      </div>
                      <span className="text-2xl font-bold text-gray-900">{dest.distance}</span>
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">
                      {dest.name}
                    </h3>
                    
                    <div className="space-y-4 text-gray-600 mb-6 flex-1">
                      {dest.address && <p className="text-sm">{dest.address}</p>}
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <Clock size={16} className="text-gray-400" />
                        <span>{dest.time}</span>
                      </div>
                      <p className="text-sm italic bg-gray-50 p-3 rounded-lg border border-gray-100">{dest.details}</p>
                    </div>

                    <a
                      href={dest.mapsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full inline-flex justify-center items-center gap-2 py-3 px-4 rounded-xl text-sm font-bold transition-all ${
                        dest.color === 'purple' ? 'bg-purple-50 text-purple-700 hover:bg-purple-100' :
                        dest.color === 'green' ? 'bg-green-50 text-green-700 hover:bg-green-100' :
                        'bg-blue-50 text-blue-700 hover:bg-blue-100'
                      }`}
                    >
                      <Navigation size={18} />
                      Navigate on Maps
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Attractions Section */}
        <section id="attractions" className="scroll-mt-24">
           <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <span className="text-indigo-600 font-semibold tracking-wide uppercase text-sm">Explore</span>
              <h2 className="mt-2 text-3xl font-extrabold text-gray-900 sm:text-4xl">
                Must-Visit Attractions
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
               {['UNESCO Sites', 'Religious', 'Shopping', 'Historical'].map((tag) => (
                 <span key={tag} className="px-4 py-1.5 bg-gray-100 text-gray-600 rounded-full text-sm font-semibold hover:bg-indigo-50 hover:text-indigo-600 transition-colors cursor-default">
                   {tag}
                 </span>
               ))}
            </div>
           </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {nearbyAttractions.map((attraction, idx) => (
              <div key={idx} className="bg-white rounded-xl border border-gray-200 hover:border-indigo-300 hover:shadow-xl transition-all duration-300 p-6 flex flex-col h-full">
                <div className="flex justify-between items-start mb-4">
                  <span className="px-3 py-1 bg-indigo-50 text-indigo-700 text-xs rounded-full font-bold uppercase tracking-wide">
                    {attraction.category}
                  </span>
                  <span className="flex items-center text-sm font-bold text-gray-900 gap-1">
                    <MapPin size={14} className="text-indigo-500" /> {attraction.distance}
                  </span>
                </div>

                <h4 className="text-lg font-bold text-gray-900 mb-2">{attraction.name}</h4>
                <p className="text-sm text-gray-600 mb-6 flex-1">{attraction.description}</p>

                <div className="pt-4 border-t border-gray-100 flex items-center justify-between mt-auto">
                   <div className="flex items-center gap-2 text-xs font-semibold text-gray-500">
                     <Clock size={14} />
                     {attraction.time}
                   </div>
                   <a
                    href={attraction.mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-indigo-600 hover:text-indigo-800 text-sm font-bold flex items-center gap-1"
                  >
                    View Route <ArrowUp size={14} className="rotate-45" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Itineraries Section */}
        <section id="itineraries" className="scroll-mt-24 bg-gradient-to-br from-indigo-50 via-white to-purple-50 rounded-3xl p-8 md:p-12">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Suggested Itineraries
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Curated plans to make the most of your stay in Delhi.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
               <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-6">
                 <span className="text-2xl">🕌</span>
               </div>
               <h4 className="text-xl font-bold text-gray-900 mb-4">Day 1: Old Delhi Heritage</h4>
               <ul className="space-y-4 mb-6">
                 <li className="flex gap-3 text-sm text-gray-700">
                   <span className="font-bold min-w-[4rem]">Morning</span>
                   <span>Red Fort & Jama Masjid</span>
                 </li>
                 <li className="flex gap-3 text-sm text-gray-700">
                   <span className="font-bold min-w-[4rem]">Afternoon</span>
                   <span>Chandni Chowk Market & Street Food</span>
                 </li>
                 <li className="flex gap-3 text-sm text-gray-700">
                   <span className="font-bold min-w-[4rem]">Evening</span>
                   <span>India Gate (Light & Sound show)</span>
                 </li>
               </ul>
               <div className="text-xs font-semibold text-green-700 bg-green-50 px-4 py-2 rounded-lg inline-block">
                 Full Day • Historic
               </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
               <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                 <span className="text-2xl">🏛️</span>
               </div>
               <h4 className="text-xl font-bold text-gray-900 mb-4">Day 2: Modern Delhi & UNESCO</h4>
               <ul className="space-y-4 mb-6">
                 <li className="flex gap-3 text-sm text-gray-700">
                   <span className="font-bold min-w-[4rem]">Morning</span>
                   <span>Humayun's Tomb (UNESCO Site)</span>
                 </li>
                 <li className="flex gap-3 text-sm text-gray-700">
                   <span className="font-bold min-w-[4rem]">Afternoon</span>
                   <span>Qutub Minar & Lunch</span>
                 </li>
                 <li className="flex gap-3 text-sm text-gray-700">
                   <span className="font-bold min-w-[4rem]">Evening</span>
                   <span>Lodhi Gardens & Relaxation</span>
                 </li>
               </ul>
               <div className="text-xs font-semibold text-purple-700 bg-purple-50 px-4 py-2 rounded-lg inline-block">
                 Full Day • Scenic
               </div>
            </div>

             <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
               <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mb-6">
                 <span className="text-2xl">🕉️</span>
               </div>
               <h4 className="text-xl font-bold text-gray-900 mb-4">Day 3: Spiritual Journey</h4>
               <ul className="space-y-4 mb-6">
                 <li className="flex gap-3 text-sm text-gray-700">
                   <span className="font-bold min-w-[4rem]">Morning</span>
                   <span>Akshardham Temple</span>
                 </li>
                 <li className="flex gap-3 text-sm text-gray-700">
                   <span className="font-bold min-w-[4rem]">Afternoon</span>
                   <span>Lotus Temple & Gurudwara Bangla Sahib</span>
                 </li>
                 <li className="flex gap-3 text-sm text-gray-700">
                   <span className="font-bold min-w-[4rem]">Evening</span>
                   <span>Connaught Place Shopping</span>
                 </li>
               </ul>
               <div className="text-xs font-semibold text-orange-700 bg-orange-50 px-4 py-2 rounded-lg inline-block">
                 Full Day • Cultural
               </div>
            </div>

             <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
               <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                 <span className="text-2xl">⚡</span>
               </div>
               <h4 className="text-xl font-bold text-gray-900 mb-4">Half Day Express</h4>
               <ul className="space-y-4 mb-6">
                 <li className="flex gap-3 text-sm text-gray-700">
                   <span className="font-bold min-w-[4rem]">Tour</span>
                   <span>India Gate → Rashtrapati Bhavan → Connaught Place</span>
                 </li>
               </ul>
               <div className="text-xs font-semibold text-blue-700 bg-blue-50 px-4 py-2 rounded-lg inline-block">
                 4-5 Hours • Quick
               </div>
            </div>
          </div>
        </section>

        {/* Tips Section */}
        <section id="tips" className="scroll-mt-24">
           <div className="grid md:grid-cols-2 gap-8">
             <div className="bg-amber-50 rounded-2xl p-8 border border-amber-100">
               <h3 className="text-xl font-bold text-amber-900 mb-6 flex items-center gap-2">
                 🚗 Travel Tips
               </h3>
               <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="bg-amber-100 p-1 rounded text-amber-600 text-xs">WALK</span>
                    <span className="text-sm text-amber-900"><strong>To Railway Station:</strong> Just 500 meters away. Walking is often faster than a rickshaw due to traffic.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="bg-amber-100 p-1 rounded text-amber-600 text-xs">METRO</span>
                    <span className="text-sm text-amber-900"><strong>Nearest Metro:</strong> Ramakrishna Ashram Marg (200m). Best for long distances.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="bg-amber-100 p-1 rounded text-amber-600 text-xs">APPS</span>
                    <span className="text-sm text-amber-900"><strong>Ride Hailing:</strong> Uber and Ola are reliable. Auto-rickshaws are great for short trips (bargain hard!).</span>
                  </li>
               </ul>
             </div>

             <div className="bg-rose-50 rounded-2xl p-8 border border-rose-100">
               <h3 className="text-xl font-bold text-rose-900 mb-6 flex items-center gap-2">
                 🍽️ Foodie's Guide
               </h3>
               <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="bg-rose-100 p-1 rounded text-rose-600 text-xs">STREET</span>
                    <span className="text-sm text-rose-900"><strong>Paranthe Wali Gali:</strong> Famous fried bread lane in Old Delhi (3.5 km).</span>
                  </li>
                   <li className="flex items-start gap-3">
                    <span className="bg-rose-100 p-1 rounded text-rose-600 text-xs">MEAT</span>
                    <span className="text-sm text-rose-900"><strong>Karim's:</strong> Legendary Mughal cuisine near Jama Masjid (3.2 km).</span>
                  </li>
                   <li className="flex items-start gap-3">
                    <span className="bg-rose-100 p-1 rounded text-rose-600 text-xs">SNACK</span>
                    <span className="text-sm text-rose-900"><strong>Haldiram's:</strong> Hygienic and delicious chaat in Connaught Place (1.6 km).</span>
                  </li>
               </ul>
             </div>
           </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                 <Hotel className="text-indigo-500" />
                 <span className="text-xl font-bold text-white">Hotel Saina International</span>
              </div>
              <p className="text-sm text-gray-400 mb-6 max-w-sm">
                Your comfortable home in the heart of New Delhi. Experience the best of Indian hospitality.
              </p>
              <div className="flex gap-4">
                <a href="#" className="text-gray-400 hover:text-white transition-colors"><Instagram size={20} /></a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors"><Facebook size={20} /></a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors"><Mail size={20} /></a>
              </div>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2"><Phone size={14} className="text-indigo-500" /> +91 11 1234 5678</li>
                <li className="flex items-center gap-2"><Mail size={14} className="text-indigo-500" /> info@hotelsaina.com</li>
                <li className="flex items-start gap-2"><MapPin size={14} className="text-indigo-500 mt-1" /> 2324, Chuna Mandi, Paharganj, New Delhi</li>
              </ul>
            </div>

             <div>
              <h4 className="text-white font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><button onClick={() => scrollToSection('distances')} className="hover:text-indigo-400 transition-colors">Location</button></li>
                <li><button onClick={() => scrollToSection('attractions')} className="hover:text-indigo-400 transition-colors">Attractions</button></li>
                <li><button onClick={() => scrollToSection('itineraries')} className="hover:text-indigo-400 transition-colors">Itineraries</button></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-xs text-gray-500">
            © {new Date().getFullYear()} Hotel Saina International. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 bg-indigo-600 text-white p-3 rounded-full shadow-lg transition-all duration-300 z-50 ${
          showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
        } hover:bg-indigo-700`}
      >
        <ArrowUp size={24} />
      </button>

    </div>
  );
};

export default HotelSainaMap;
