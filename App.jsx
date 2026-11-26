
import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Search, Car, ShieldCheck, Heart, MapPin, Gauge, Calendar,
  Fuel, Settings2, Plus, Trash2, Edit3, LogOut, Lock, User,
  ChevronLeft, ChevronRight, X, CheckCircle2, AlertCircle,
  Image as ImageIcon, Phone, Sparkles, SlidersHorizontal,
  ArrowUpRight, Eye, Upload, Layers, DollarSign, RefreshCw
} from 'lucide-react';

// ============================================================================
// BOSHLANG'ICH REALISTIK MA'LUMOTLAR (O'zbekiston bozori uchun)
// ============================================================================
const INITIAL_CARS = [
  {
    id: 'car-1',
    brand: 'Chevrolet',
    model: 'Chevrolet Malibu 2 Turbo Premier',
    price: 26800,
    year: 2022,
    mileage: 34000,
    condition: 'Kraskasi toza',
    fuel: 'Benzin',
    transmission: 'Avtomat',
    color: 'Qora (Black Meet Kettle)',
    city: 'Toshkent',
    phone: '+998 90 123-45-67',
    createdAt: 'Bugun, 14:20',
    description: 'Moshina o‘zimniki, bir qo‘l haydalgan. Kraskasi 100% toza, tekshirib olishingiz mumkin. Panorama lyuk, o‘rindiq isitish va sovutish, Bose audio tizimi, 4 ta yangi Michelin balon qo‘yilgan.',
    images: [
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80'
    ]
  },
  {
    id: 'car-2',
    brand: 'BYD',
    model: 'BYD Song Plus Champion Flagship',
    price: 28500,
    year: 2024,
    mileage: 6500,
    condition: 'Ideal (Yangi)',
    fuel: 'Elektro / Gibrid',
    transmission: 'Avtomat',
    color: 'Kulrang (Time Grey)',
    city: 'Toshkent',
    phone: '+998 97 777-88-99',
    createdAt: 'Bugun, 11:45',
    description: 'Eng to‘liq komplektatsiya (Flagship). 605 km yurish zaxirasi. Zaryadlovchi stansiya (7kW) va original poliklar sovg‘aga beriladi. Hech qanday ishi yo‘q, tayyor.',
    images: [
      'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=1000&q=80'
    ]
  },
  {
    id: 'car-3',
    brand: 'Chevrolet',
    model: 'Chevrolet Gentra (Lacetti) Elegant Plus',
    price: 14200,
    year: 2023,
    mileage: 28000,
    condition: 'Kraskasi toza',
    fuel: 'Benzin / Metan',
    transmission: 'Avtomat',
    color: 'Oq',
    city: 'Samarqand',
    phone: '+998 91 555-12-34',
    createdAt: 'Kecha, 18:10',
    description: '4-pokoleniya Yevro metan gaz o‘rnatilgan. Magicar 908 pult, video registrator, yumshoq balonlar, Amerikanka va Optra fara qo‘yilgan. Faqat ishga-uyga haydalgan.',
    images: [
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1000&q=80'
    ]
  },
  {
    id: 'car-4',
    brand: 'Kia',
    model: 'Kia K5 GT-Line 2.5 GDI',
    price: 31200,
    year: 2023,
    mileage: 19500,
    condition: 'Ideal (Yangi)',
    fuel: 'Benzin',
    transmission: 'Avtomat',
    color: 'Ko‘k (Yacht Blue)',
    city: 'Toshkent',
    phone: '+998 93 400-50-60',
    createdAt: 'Kecha, 15:30',
    description: 'Rasmiy dilerdan olingan, kafolatda turibdi. 360 kamera, Head-Up displey, ko‘r zonalar datchigi, qizil charm salon. Moyi va filtrlari yaqinda almashtirilgan.',
    images: [
      'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1000&q=80'
    ]
  },
  {
    id: 'car-5',
    brand: 'Chevrolet',
    model: 'Chevrolet Cobalt GX-Style AT',
    price: 12400,
    year: 2023,
    mileage: 41000,
    condition: 'Yaxshi',
    fuel: 'Benzin / Propan',
    transmission: 'Avtomat',
    color: 'Mokriy asfalt',
    city: 'Andijon',
    phone: '+998 99 888-77-11',
    createdAt: '2 kun oldin',
    description: 'Polsha propan gaz o‘rnatilgan, zapaska o‘rnida tabletka balon. Old o‘ng kriloda kichik pyatno bor, ichiga o‘tmagan. Xodovoy va motor ideal holatda.',
    images: [
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1000&q=80'
    ]
  },
  {
    id: 'car-6',
    brand: 'Chevrolet',
    model: 'Chevrolet Tracker 2 Redline',
    price: 18900,
    year: 2023,
    mileage: 22300,
    condition: 'Kraskasi toza',
    fuel: 'Benzin',
    transmission: 'Avtomat',
    color: 'Oq',
    city: 'Buxoro',
    phone: '+998 90 612-34-56',
    createdAt: '2 kun oldin',
    description: 'Redline maxsus versiya: qora diska, qizil chiziqli salon, avtoparkovka, klimat kontrol, simsiz quvvatlash. Faqat AI-95 benzinda yurgan.',
    images: [
      'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1000&q=80'
    ]
  },
  {
    id: 'car-7',
    brand: 'Zeekr',
    model: 'Zeekr 001 FR',
    price: 44500,
    year: 2024,
    mileage: 4200,
    condition: 'Ideal (Yangi)',
    fuel: 'Elektro',
    transmission: 'Avtomat',
    color: 'Qora / Apelsin salon',
    city: 'Toshkent',
    phone: '+998 95 100-01-01',
    createdAt: '3 kun oldin',
    description: '544 ot kuchi, 0-100 km/soat 3.8 soniyada. Pnevmopodveska, avtomat eshiklar, Yamaha premium akustika, massajli o‘rindiqlar. Master akkaunt o‘tkazib beriladi.',
    images: [
      'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=80'
    ]
  },
  {
    id: 'car-8',
    brand: 'Hyundai',
    model: 'Hyundai Elantra N-Line 1.6 Turbo',
    price: 22900,
    year: 2022,
    mileage: 48000,
    condition: 'Yaxshi',
    fuel: 'Benzin',
    transmission: 'Avtomat',
    color: 'Qizil',
    city: 'Farg‘ona',
    phone: '+998 90 303-20-10',
    createdAt: '4 kun oldin',
    description: 'Sport dizayn va dinamika. Lyuk, raqamli pribor paneli, CarPlay/Android Auto, sport o‘rindiqlar. Barcha texnik ko‘riklardan o‘z vaqtida o‘tgan.',
    images: [
      'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1000&q=80'
    ]
  }
];

// Tayyor namuna rasmlar (Admin tezda bir bosishda qo'shishi uchun)
const SAMPLE_PHOTO_PRESETS = [
  'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1000&q=80'
];

// ============================================================================
// REACT BITS USLUBIDAGI MAXSUS ANIMATSIYA KOMPONENTLARI
// ============================================================================

// 1. Spotlight Card: Sichqoncha harakatiga qarab yorug'lik effekti beruvchi karta
const SpotlightCard = ({ children, className = '', onClick }) => {
  const cardRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={`relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-blue-900/10 ${className}`}
    >
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300 z-10"
        style={{
          opacity,
          background: `radial-gradient(450px circle at ${position.x}px ${position.y}px, rgba(37, 99, 235, 0.12), transparent 60%)`
        }}
      />
      {children}
    </div>
  );
};

// 2. Animated Counter: Raqamlarni silliq sanab chiqaruvchi komponent
const AnimatedNumber = ({ value, prefix = '', suffix = '' }) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = Number(value) || 0;
    if (start === end) {
      setDisplayValue(end);
      return;
    }
    const duration = 600;
    const incrementTime = 20;
    const step = Math.max(1, Math.ceil((end - start) / (duration / incrementTime)));

    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setDisplayValue(end);
        clearInterval(timer);
      } else {
        setDisplayValue(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <span>
      {prefix}
      {displayValue.toLocaleString('en-US')}
      {suffix}
    </span>
  );
};

// ============================================================================
// ASOSIY ILOVA (APP)
// ============================================================================
export default function App() {
  // E'lonlar ro'yxati (localStorage bilan sinxronlangan)
  const [cars, setCars] = useState(() => {
    try {
      const saved = localStorage.getItem('avtoelon_cars_v1');
      return saved ? JSON.parse(saved) : INITIAL_CARS;
    } catch {
      return INITIAL_CARS;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('avtoelon_cars_v1', JSON.stringify(cars));
    } catch (e) {
      console.error('LocalStorage saqlashda xatolik:', e);
    }
  }, [cars]);

  // Sahifa marshrutizatsiyasi ('/' yoki '/admin')
  const [route, setRoute] = useState(() => {
    const path = window.location.pathname;
    const hash = window.location.hash;
    if (path.endsWith('/admin') || hash === '#/admin') return '/admin';
    return '/';
  });

  // Brauzer orqaga/oldinga tugmalarini kuzatish
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      const hash = window.location.hash;
      setRoute(path.endsWith('/admin') || hash === '#/admin' ? '/admin' : '/');
    };
    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handlePopState);
    };
  }, []);

  // Sahifaga o'tish funksiyasi (History API pushState bilan URL ni /admin ga o'zgartiradi)
  const navigateTo = (targetRoute) => {
    setRoute(targetRoute);
    try {
      window.history.pushState({}, '', targetRoute);
    } catch {
      window.location.hash = targetRoute === '/admin' ? '#/admin' : '';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Admin autentifikatsiya holati
  const [isAdminAuth, setIsAdminAuth] = useState(() => {
    return sessionStorage.getItem('avtoelon_admin_auth') === 'true';
  });

  // Sevimli avtomobillar
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem('avtoelon_favs_v1');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('avtoelon_favs_v1', JSON.stringify(favorites));
    } catch {}
  }, [favorites]);

  const toggleFavorite = (id, e) => {
    if (e) e.stopPropagation();
    setFavorites((prev) => {
      const exists = prev.includes(id);
      const updated = exists ? prev.filter((item) => item !== id) : [...prev, id];
      showToast(exists ? 'Sevimlilardan olib tashlandi' : 'Sevimlilarga qo‘shildi ❤️', 'info');
      return updated;
    });
  };

  // Toast bildirishnoma tizimi
  const [toast, setToast] = useState(null);
  const showToast = (message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast((prev) => (prev && Date.now() - prev.id >= 2900 ? null : prev));
    }, 3000);
  };

  // Qidiruv va Filtr holatlari
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('Barchasi');
  const [selectedCity, setSelectedCity] = useState('Barchasi');
  const [selectedCondition, setSelectedCondition] = useState('Barchasi');
  const [maxPrice, setMaxPrice] = useState('');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [sortBy, setSortBy] = useState('newest');

  // Batafsil ko'rish modali
  const [selectedCar, setSelectedCar] = useState(null);

  // Filtrlangan avtomobillar ro'yxati
  const filteredCars = useMemo(() => {
    return cars
      .filter((car) => {
        if (onlyFavorites && !favorites.includes(car.id)) return false;
        if (selectedBrand !== 'Barchasi' && car.brand.toLowerCase() !== selectedBrand.toLowerCase()) return false;
        if (selectedCity !== 'Barchasi' && car.city !== selectedCity) return false;
        if (selectedCondition !== 'Barchasi' && car.condition !== selectedCondition) return false;
        if (maxPrice && Number(car.price) > Number(maxPrice)) return false;
        if (searchQuery.trim() !== '') {
          const q = searchQuery.toLowerCase();
          const matchModel = car.model.toLowerCase().includes(q);
          const matchBrand = car.brand.toLowerCase().includes(q);
          const matchCity = car.city.toLowerCase().includes(q);
          const matchDesc = (car.description || '').toLowerCase().includes(q);
          if (!matchModel && !matchBrand && !matchCity && !matchDesc) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'year-desc') return b.year - a.year;
        if (sortBy === 'mileage-asc') return a.mileage - b.mileage;
        return 0;
      });
  }, [cars, selectedBrand, selectedCity, selectedCondition, maxPrice, searchQuery, onlyFavorites, favorites, sortBy]);

  // Unikal brendlar va shaharlar ro'yxati
  const uniqueBrands = useMemo(() => ['Barchasi', ...new Set(cars.map((c) => c.brand))], [cars]);
  const uniqueCities = useMemo(() => ['Barchasi', ...new Set(cars.map((c) => c.city))], [cars]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-600 selection:text-white flex flex-col">
      {/* Maxsus CSS Animatsiyalar */}
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-12px) scale(1.03); }
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20%, 60% { transform: translateX(-6px); }
          40%, 80% { transform: translateX(6px); }
        }
        .animate-fade-up {
          animation: fadeUp 0.55s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-float {
          animation: floatSlow 6s ease-in-out infinite;
        }
        .animate-shake {
          animation: shake 0.4s ease-in-out;
        }
      `}</style>

      {/* ====================================================================
          TOP NAVBAR (DaisyUI & Modern Glassmorphism)
      ==================================================================== */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6">
          {/* Logo */}
          <button
            onClick={() => {
              setOnlyFavorites(false);
              navigateTo('/');
            }}
            className="group flex items-center gap-2.5 text-left focus:outline-none"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-md shadow-blue-600/25 transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
              <Car className="h-6 w-6" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-extrabold tracking-tight text-slate-900">
                  Avto<span className="text-blue-600">elon</span>.uz
                </span>
                <span className="hidden sm:inline-flex items-center rounded-full bg-amber-400/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-700 border border-amber-400/40">
                  PRO
                </span>
              </div>
              <p className="text-[11px] font-medium text-slate-500 hidden sm:block">
                O‘zbekiston №1 avtomobil bozori
              </p>
            </div>
          </button>

          {/* O'ng tarafdagi tugmalar */}
          <div className="flex items-center gap-2 sm:gap-3">
            {route === '/' && (
              <button
                onClick={() => setOnlyFavorites(!onlyFavorites)}
                className={`relative flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-semibold transition-all ${
                  onlyFavorites
                    ? 'bg-rose-50 text-rose-600 border border-rose-200 shadow-sm'
                    : 'bg-slate-100/80 text-slate-700 hover:bg-slate-200/70'
                }`}
              >
                <Heart className={`h-4 w-4 ${onlyFavorites ? 'fill-rose-500 text-rose-500' : ''}`} />
                <span className="hidden md:inline">Sevimlilar</span>
                {favorites.length > 0 && (
                  <span className="ml-0.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-rose-500 px-1.5 text-[11px] font-bold text-white">
                    {favorites.length}
                  </span>
                )}
              </button>
            )}

            {route === '/admin' ? (
              <button
                onClick={() => navigateTo('/')}
                className="flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-slate-800 active:scale-95"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Saytga qaytish</span>
              </button>
            ) : (
              <button
                onClick={() => navigateTo('/admin')}
                className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-600/20 transition-all hover:from-blue-700 hover:to-indigo-700 active:scale-95"
              >
                <ShieldCheck className="h-4 w-4" />
                <span>Admin Panel</span>
                <span className="hidden lg:inline rounded bg-white/20 px-1.5 py-0.5 text-[10px] font-mono">
                  /admin
                </span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* ====================================================================
          SAHIFA KONTENTI: BOSH SAHIFA ('/') YOKI ADMIN PANEL ('/admin')
      ==================================================================== */}
      {route === '/admin' ? (
        <AdminPanelView
          isAdminAuth={isAdminAuth}
          setIsAdminAuth={setIsAdminAuth}
          cars={cars}
          setCars={setCars}
          showToast={showToast}
          navigateTo={navigateTo}
        />
      ) : (
        <main className="flex-1">
          {/* HERO SECTION (React Bits Mesh Gradient & Animated Stats) */}
          <section className="relative overflow-hidden bg-slate-950 text-white py-12 sm:py-16">
            {/* Animated Orbs */}
            <div className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-blue-600/30 blur-3xl animate-float" />
            <div className="pointer-events-none absolute top-1/2 -right-24 h-96 w-96 rounded-full bg-indigo-600/25 blur-3xl animate-float" style={{ animationDelay: '2s' }} />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#ffffff15_1px,transparent_1px)] [background-size:24px_24px]" />

            <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
                <div className="max-w-2xl animate-fade-up">
                  <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-3.5 py-1.5 text-xs font-semibold text-blue-300 mb-5">
                    <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                    <span>Ishonchli e'lonlar • To'g'ridan-to'g'ri egalaridan</span>
                  </div>
                  <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                    Orzuingizdagi avtomobilni{' '}
                    <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-amber-300 bg-clip-text text-transparent">
                      tez va oson
                    </span>{' '}
                    toping
                  </h1>
                  <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
                    O‘zbekiston bo‘ylab tekshirilgan yengil avtomobillar, elektromobillar va krossoverlar bazasi. Narxlarni solishtiring va egasi bilan bog‘laning.
                  </p>
                </div>

                {/* Live Statistika Kartalari */}
                <div className="grid grid-cols-3 gap-3 sm:gap-4 animate-fade-up" style={{ animationDelay: '120ms' }}>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
                    <div className="text-2xl sm:text-3xl font-extrabold text-white">
                      <AnimatedNumber value={cars.length} suffix="+" />
                    </div>
                    <div className="mt-1 text-xs text-slate-400">Faol e'lonlar</div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
                    <div className="text-2xl sm:text-3xl font-extrabold text-emerald-400">
                      100%
                    </div>
                    <div className="mt-1 text-xs text-slate-400">Real suratlar</div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
                    <div className="text-2xl sm:text-3xl font-extrabold text-amber-400">
                      12
                    </div>
                    <div className="mt-1 text-xs text-slate-400">Viloyatlar</div>
                  </div>
                </div>
              </div>

              {/* QIDIRUV VA FILTR PANELI */}
              <div className="mt-8 rounded-2xl border border-white/15 bg-white/10 p-4 sm:p-5 backdrop-blur-xl shadow-2xl animate-fade-up" style={{ animationDelay: '200ms' }}>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                  {/* Qidiruv matni */}
                  <div className="relative lg:col-span-2">
                    <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Model nomi (masalan: Malibu, BYD, Gentra)..."
                      className="w-full rounded-xl border border-white/15 bg-slate-900/80 pl-10 pr-4 py-3 text-sm text-white placeholder-slate-400 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                    />
                  </div>

                  {/* Marka / Brend */}
                  <div>
                    <select
                      value={selectedBrand}
                      onChange={(e) => setSelectedBrand(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-slate-900/80 px-3.5 py-3 text-sm text-white focus:border-blue-400 focus:outline-none"
                    >
                      {uniqueBrands.map((b) => (
                        <option key={b} value={b}>
                          {b === 'Barchasi' ? 'Barcha markalar' : b}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Shahar / Hudud */}
                  <div>
                    <select
                      value={selectedCity}
                      onChange={(e) => setSelectedCity(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-slate-900/80 px-3.5 py-3 text-sm text-white focus:border-blue-400 focus:outline-none"
                    >
                      {uniqueCities.map((c) => (
                        <option key={c} value={c}>
                          {c === 'Barchasi' ? 'Barcha shaharlar' : c}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Maksimal narx ($) */}
                  <div className="relative">
                    <DollarSign className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input
                      type="number"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(e.target.value)}
                      placeholder="Maks. narx ($)"
                      className="w-full rounded-xl border border-white/15 bg-slate-900/80 pl-9 pr-3 py-3 text-sm text-white placeholder-slate-400 focus:border-blue-400 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Qo'shimcha tezkor filtrlar va saralash */}
                <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/10">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-medium text-slate-300 flex items-center gap-1">
                      <SlidersHorizontal className="h-3.5 w-3.5" /> Holati:
                    </span>
                    {['Barchasi', 'Ideal (Yangi)', 'Kraskasi toza', 'Yaxshi'].map((cond) => (
                      <button
                        key={cond}
                        onClick={() => setSelectedCondition(cond)}
                        className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-all ${
                          selectedCondition === cond
                            ? 'bg-blue-600 text-white shadow-sm'
                            : 'bg-white/10 text-slate-300 hover:bg-white/20'
                        }`}
                      >
                        {cond}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    {(searchQuery || selectedBrand !== 'Barchasi' || selectedCity !== 'Barchasi' || selectedCondition !== 'Barchasi' || maxPrice || onlyFavorites) && (
                      <button
                        onClick={() => {
                          setSearchQuery('');
                          setSelectedBrand('Barchasi');
                          setSelectedCity('Barchasi');
                          setSelectedCondition('Barchasi');
                          setMaxPrice('');
                          setOnlyFavorites(false);
                        }}
                        className="rounded-lg bg-rose-500/20 px-2.5 py-1 text-xs font-semibold text-rose-300 hover:bg-rose-500/30 transition"
                      >
                        Filtrlarni tozalash
                      </button>
                    )}

                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="rounded-lg border border-white/15 bg-slate-900/90 px-2.5 py-1.5 text-xs font-medium text-slate-200 focus:outline-none"
                    >
                      <option value="newest">Saralash: Yangilari</option>
                      <option value="price-asc">Narx: Arzonidan qimmatiga</option>
                      <option value="price-desc">Narx: Qimmatidan arzoniga</option>
                      <option value="year-desc">Yili: Yangi yillar</option>
                      <option value="mileage-asc">Yurgani: Kam yurganlar</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* E'LONLAR RO'YXATI */}
          <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                  {onlyFavorites ? 'Sevimli avtomobillar' : 'Sotuvdagi avtomobillar'}
                </h2>
                <p className="text-sm text-slate-500">
                  Jami <span className="font-bold text-slate-800">{filteredCars.length}</span> ta e'lon topildi
                </p>
              </div>
            </div>

            {filteredCars.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                  <Car className="h-8 w-8" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-900">Hech qanday avtomobil topilmadi</h3>
                <p className="mt-1 text-sm text-slate-500 max-w-md mx-auto">
                  Qidiruv so‘zini o‘zgartirib ko‘ring yoki barcha filtrlarni tozalab qayta urinib ko‘ring.
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedBrand('Barchasi');
                    setSelectedCity('Barchasi');
                    setSelectedCondition('Barchasi');
                    setMaxPrice('');
                    setOnlyFavorites(false);
                  }}
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 transition"
                >
                  <RefreshCw className="h-4 w-4" /> Barcha e'lonlarni ko'rsatish
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filteredCars.map((car, index) => (
                  <CarCard
                    key={car.id}
                    car={car}
                    index={index}
                    isFavorite={favorites.includes(car.id)}
                    onToggleFavorite={(e) => toggleFavorite(car.id, e)}
                    onSelect={() => setSelectedCar(car)}
                  />
                ))}
              </div>
            )}
          </section>
        </main>
      )}

      {/* ====================================================================
          FOOTER
      ==================================================================== */}
      <footer className="border-t border-slate-200 bg-white py-8 mt-auto">
        <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-4 px-4 sm:px-6 text-sm text-slate-500">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-800">Avtoelon.uz</span>
            <span>© 2026 Barcha huquqlar himoyalangan.</span>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => navigateTo('/')} className="hover:text-blue-600 transition">
              Bosh sahifa
            </button>
            <button
              onClick={() => navigateTo('/admin')}
              className="flex items-center gap-1 font-medium text-slate-700 hover:text-blue-600 transition"
            >
              <Lock className="h-3.5 w-3.5" /> Admin boshqaruvi (/admin)
            </button>
          </div>
        </div>
      </footer>

      {/* ====================================================================
          AVTOMOBIL BATAFSIL MA'LUMOTLARI MODALI
      ==================================================================== */}
      {selectedCar && (
        <CarDetailsModal
          car={selectedCar}
          isFavorite={favorites.includes(selectedCar.id)}
          onToggleFavorite={(e) => toggleFavorite(selectedCar.id, e)}
          onClose={() => setSelectedCar(null)}
        />
      )}

      {/* ====================================================================
          TOAST BILDIRISHNOMA
      ==================================================================== */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 animate-fade-up">
          <div
            className={`flex items-center gap-2.5 rounded-2xl px-4 py-3 text-sm font-semibold text-white shadow-xl ${
              toast.type === 'error'
                ? 'bg-rose-600'
                : toast.type === 'info'
                ? 'bg-slate-900'
                : 'bg-emerald-600'
            }`}
          >
            {toast.type === 'error' ? (
              <AlertCircle className="h-4 w-4 shrink-0" />
            ) : (
              <CheckCircle2 className="h-4 w-4 shrink-0" />
            )}
            <span>{toast.message}</span>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// AVTOMOBIL KARTASI (Ko'p rasmli slayd va Spotlight effekti bilan)
// ============================================================================
function CarCard({ car, index, isFavorite, onToggleFavorite, onSelect }) {
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const images = car.images && car.images.length > 0
    ? car.images
    : ['https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1000&q=80'];

  const nextImage = (e) => {
    e.stopPropagation();
    setActiveImgIdx((prev) => (prev + 1) % images.length);
  };

  const prevImage = (e) => {
    e.stopPropagation();
    setActiveImgIdx((prev) => (prev - 1 + images.length) % images.length);
  };

  // Holat badge rangi
  const conditionStyle =
    car.condition.includes('Ideal')
      ? 'bg-emerald-500/90 text-white'
      : car.condition.includes('Kraskasi')
      ? 'bg-blue-600/90 text-white'
      : 'bg-amber-500/90 text-white';

  return (
    <SpotlightCard
      onClick={onSelect}
      className="group cursor-pointer flex flex-col justify-between animate-fade-up"
    >
      <div>
        {/* Rasm qismi (Galereya almashtirish tugmalari bilan) */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-200">
          <img
            src={images[activeImgIdx]}
            alt={car.model}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />

          {/* Yuqori chap: Holati */}
          <div className="absolute left-3 top-3 z-20 flex items-center gap-1.5">
            <span className={`rounded-lg px-2.5 py-1 text-[11px] font-bold shadow-sm backdrop-blur-md ${conditionStyle}`}>
              {car.condition}
            </span>
          </div>

          {/* Yuqori o'ng: Sevimlilar tugmasi */}
          <button
            onClick={onToggleFavorite}
            aria-label="Sevimlilarga qo'shish"
            className="absolute right-3 top-3 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-white/85 text-slate-700 shadow-sm backdrop-blur-md transition hover:scale-110 hover:bg-white"
          >
            <Heart className={`h-4 w-4 ${isFavorite ? 'fill-rose-500 text-rose-500' : ''}`} />
          </button>

          {/* Rasmlar soni indikatori */}
          {images.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-2 top-1/2 -translate-y-1/2 z-20 flex h-7 w-7 items-center justify-center rounded-full bg-black/50 text-white opacity-0 group-hover:opacity-100 transition hover:bg-black/75"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-2 top-1/2 -translate-y-1/2 z-20 flex h-7 w-7 items-center justify-center rounded-full bg-black/50 text-white opacity-0 group-hover:opacity-100 transition hover:bg-black/75"
              >
                <ChevronRight className="h-4 w-4" />
              </button>

              <div className="absolute bottom-2.5 right-2.5 z-20 flex items-center gap-1 rounded-md bg-black/65 px-2 py-0.5 text-[11px] font-semibold text-white backdrop-blur-sm">
                <ImageIcon className="h-3 w-3" />
                <span>
                  {activeImgIdx + 1}/{images.length}
                </span>
              </div>

              {/* Nuqtachalar */}
              <div className="absolute bottom-2.5 left-3 z-20 flex gap-1">
                {images.map((_, idx) => (
                  <span
                    key={idx}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === activeImgIdx ? 'w-4 bg-white' : 'w-1.5 bg-white/50'
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Asosiy ma'lumotlar */}
        <div className="p-4">
          <div className="flex items-start justify-between gap-2">
            <h3 className="line-clamp-1 text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
              {car.model}
            </h3>
          </div>

          <div className="mt-1.5 flex items-baseline gap-2">
            <span className="text-xl font-extrabold text-slate-900">
              ${Number(car.price).toLocaleString('en-US')}
            </span>
            <span className="text-xs font-medium text-slate-400">
              ≈ {(Number(car.price) * 12850 / 1000000).toFixed(1)} mln so‘m
            </span>
          </div>

          {/* Texnik parametrlar setkasi */}
          <div className="mt-3.5 grid grid-cols-2 gap-2 rounded-xl bg-slate-50 p-2.5 text-xs text-slate-600 border border-slate-100">
            <div className="flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-blue-600 shrink-0" />
              <span className="font-semibold text-slate-800">{car.year} yil</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Gauge className="h-3.5 w-3.5 text-indigo-600 shrink-0" />
              <span className="font-semibold text-slate-800">{Number(car.mileage).toLocaleString()} km</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Fuel className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
              <span className="truncate">{car.fuel}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Settings2 className="h-3.5 w-3.5 text-amber-600 shrink-0" />
              <span className="truncate">{car.transmission}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Karta pastki qismi */}
      <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3 text-xs text-slate-500">
        <div className="flex items-center gap-1 font-medium text-slate-700">
          <MapPin className="h-3.5 w-3.5 text-rose-500" />
          <span>{car.city}</span>
        </div>
        <span className="inline-flex items-center gap-1 font-semibold text-blue-600 group-hover:translate-x-0.5 transition-transform">
          Batafsil <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </SpotlightCard>
  );
}

// ============================================================================
// BATAFSIL KO'RISH MODALI (Barcha rasmlar galereyasi va to'liq tavsif)
// ============================================================================
function CarDetailsModal({ car, isFavorite, onToggleFavorite, onClose }) {
  const images = car.images && car.images.length > 0
    ? car.images
    : ['https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1000&q=80'];
  const [selectedImg, setSelectedImg] = useState(0);
  const [showPhone, setShowPhone] = useState(false);

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-3 sm:p-6 backdrop-blur-sm overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative my-auto w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl animate-fade-up"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
              {car.brand} • {car.createdAt || 'Yangi e’lon'}
            </span>
            <h2 className="text-lg sm:text-2xl font-extrabold text-slate-900">{car.model}</h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={onToggleFavorite}
              className={`flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                isFavorite
                  ? 'border-rose-200 bg-rose-50 text-rose-600'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <Heart className={`h-4 w-4 ${isFavorite ? 'fill-rose-500 text-rose-500' : ''}`} />
              <span className="hidden sm:inline">{isFavorite ? 'Saqlangan' : 'Saqlash'}</span>
            </button>
            <button
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 transition"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-5 sm:p-6 max-h-[82vh] overflow-y-auto">
          {/* Chap ustun: Barcha rasmlar galereyasi */}
          <div className="lg:col-span-7 flex flex-col gap-3">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-slate-900">
              <img
                src={images[selectedImg]}
                alt={`${car.model} - rasm ${selectedImg + 1}`}
                className="h-full w-full object-cover"
              />
              {images.length > 1 && (
                <>
                  <button
                    onClick={() => setSelectedImg((prev) => (prev - 1 + images.length) % images.length)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white hover:bg-black/80 transition"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() => setSelectedImg((prev) => (prev + 1) % images.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white hover:bg-black/80 transition"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
              <div className="absolute bottom-3 right-3 rounded-lg bg-black/70 px-2.5 py-1 text-xs font-semibold text-white">
                {selectedImg + 1} / {images.length} rasm
              </div>
            </div>

            {/* Barcha rasmlar miniatyuralari (Thumbnails) */}
            <div className="flex gap-2.5 overflow-x-auto pb-1">
              {images.map((imgUrl, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImg(idx)}
                  className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-xl border-2 transition-all ${
                    selectedImg === idx
                      ? 'border-blue-600 ring-2 ring-blue-600/30 scale-105'
                      : 'border-transparent opacity-65 hover:opacity-100'
                  }`}
                >
                  <img src={imgUrl} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>

            {/* Tavsif */}
            <div className="mt-2 rounded-2xl bg-slate-50 p-4 border border-slate-100">
              <h4 className="text-sm font-bold text-slate-900 mb-1.5">Sotuvchi izohi</h4>
              <p className="text-sm leading-relaxed text-slate-600">
                {car.description || 'Qo‘shimcha ma’lumot kiritilmagan.'}
              </p>
            </div>
          </div>

          {/* O'ng ustun: Narx va Texnik ko'rsatkichlar */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-5">
            <div>
              <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 p-5 text-white shadow-lg shadow-blue-600/20">
                <div className="text-xs font-medium text-blue-100">Sotuv narxi</div>
                <div className="mt-1 text-3xl font-extrabold">
                  ${Number(car.price).toLocaleString('en-US')}
                </div>
                <div className="mt-1 text-xs text-blue-200">
                  Taqriban {(Number(car.price) * 12850).toLocaleString('ru-RU')} so‘m
                </div>
              </div>

              {/* Xususiyatlar jadvali */}
              <div className="mt-4 divide-y divide-slate-100 rounded-2xl border border-slate-200/80 bg-white px-4">
                <div className="flex justify-between py-2.5 text-sm">
                  <span className="text-slate-500">Ishlab chiqarilgan yili</span>
                  <span className="font-bold text-slate-900">{car.year} yil</span>
                </div>
                <div className="flex justify-between py-2.5 text-sm">
                  <span className="text-slate-500">Yurgan masofasi</span>
                  <span className="font-bold text-slate-900">{Number(car.mileage).toLocaleString()} km</span>
                </div>
                <div className="flex justify-between py-2.5 text-sm">
                  <span className="text-slate-500">Holati</span>
                  <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-bold text-emerald-700">
                    {car.condition}
                  </span>
                </div>
                <div className="flex justify-between py-2.5 text-sm">
                  <span className="text-slate-500">Yoqilg‘i turi</span>
                  <span className="font-semibold text-slate-800">{car.fuel}</span>
                </div>
                <div className="flex justify-between py-2.5 text-sm">
                  <span className="text-slate-500">Uzatmalar qutisi</span>
                  <span className="font-semibold text-slate-800">{car.transmission}</span>
                </div>
                {car.color && (
                  <div className="flex justify-between py-2.5 text-sm">
                    <span className="text-slate-500">Rangi</span>
                    <span className="font-semibold text-slate-800">{car.color}</span>
                  </div>
                )}
                <div className="flex justify-between py-2.5 text-sm">
                  <span className="text-slate-500">Shahar / Hudud</span>
                  <span className="font-semibold text-slate-800">{car.city}</span>
                </div>
              </div>
            </div>

            {/* Qo'ng'iroq qilish tugmasi */}
            <div className="space-y-2.5">
              {showPhone ? (
                <a
                  href={`tel:${car.phone || '+998901234567'}`}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-5 py-3.5 text-base font-extrabold text-white shadow-lg shadow-emerald-600/25 hover:bg-emerald-700 transition"
                >
                  <Phone className="h-5 w-5" />
                  <span>{car.phone || '+998 90 123-45-67'}</span>
                </a>
              ) : (
                <button
                  onClick={() => setShowPhone(true)}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 px-5 py-3.5 text-sm font-bold text-white shadow-lg hover:bg-slate-800 transition active:scale-98"
                >
                  <Phone className="h-4 w-4 text-emerald-400" />
                  <span>Telefon raqamni ko‘rsatish</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// ADMIN PANEL (/admin) - LOGIN VA E'LONLARNI BOSHQARISH (QO'SHISH / O'CHIRISH)
// ============================================================================
function AdminPanelView({ isAdminAuth, setIsAdminAuth, cars, setCars, showToast, navigateTo }) {
  // Login formasi holati
  const [loginInput, setLoginInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [loginError, setLoginError] = useState('');
  const [shakeError, setShakeError] = useState(false);

  // Kirishni tekshirish (Login: admin | Parol: admin123)
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (loginInput.trim() === 'shoxx_vpotoke' && passwordInput === '123123') {
      setIsAdminAuth(true);
      sessionStorage.setItem('avtoelon_admin_auth', 'true');
      setLoginError('');
      showToast('Admin panelga xush kelibsiz!', 'success');
    } else {
      setLoginError('Login yoki parol noto‘g‘ri! Qaytadan tekshirib kiriting.');
      setShakeError(true);
      setTimeout(() => setShakeError(false), 450);
    }
  };

  const handleLogout = () => {
    setIsAdminAuth(false);
    sessionStorage.removeItem('avtoelon_admin_auth');
    setLoginInput('');
    setPasswordInput('');
    showToast('Admin tizimidan chiqildi', 'info');
  };

  // ==========================================================================
  // AGAR LOGIN QILINMAGAN BO'LSA -> LOGIN EKRANI KO'RSATILADI
  // ==========================================================================
  if (!isAdminAuth) {
    return (
      <main className="flex-1 flex items-center justify-center px-4 py-12 bg-gradient-to-b from-slate-100 to-slate-200/70">
        <div
          className={`w-full max-w-md rounded-3xl border border-slate-200 bg-white p-7 sm:p-8 shadow-2xl animate-fade-up ${
            shakeError ? 'animate-shake border-rose-400' : ''
          }`}
        >
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-lg shadow-blue-600/25">
            <Lock className="h-7 w-7" />
          </div>

          <div className="mt-5 text-center">
            <span className="inline-block rounded-full bg-slate-100 px-3 py-1 font-mono text-xs font-semibold text-slate-600">
              localhost/admin
            </span>
            <h1 className="mt-2.5 text-2xl font-extrabold text-slate-900">
              Admin Panelga Kirish
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              E'lonlarni qo‘shish va o‘chirish uchun tizimga kiring
            </p>
          </div>

          {/* Demo ma'lumotlar eslatmasi */}
          <div className="mt-5 rounded-2xl border border-blue-200 bg-blue-50/80 p-3.5 text-xs text-blue-900">
            <div className="font-bold flex items-center gap-1.5 text-blue-700">
              <ShieldCheck className="h-4 w-4" /> Kirish ma'lumotlari (Demo):
            </div>
            <div className="mt-1.5 flex items-center justify-between font-mono bg-white/80 rounded-lg px-3 py-1.5 border border-blue-100">
              <span>Login: <strong>admin</strong></span>
              <span>Parol: <strong>admin123</strong></span>
            </div>
          </div>

          <form onSubmit={handleLoginSubmit} className="mt-5 space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Login
              </label>
              <div className="relative">
                <User className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  required
                  value={loginInput}
                  onChange={(e) => setLoginInput(e.target.value)}
                  placeholder="Loginni kiriting..."
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 pl-10 pr-4 py-3 text-sm font-medium text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Parol
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="password"
                  required
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="Parolni kiriting..."
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 pl-10 pr-4 py-3 text-sm font-medium text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                />
              </div>
            </div>

            {loginError && (
              <div className="flex items-center gap-2 rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs font-semibold text-rose-600">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/25 hover:from-blue-700 hover:to-indigo-700 transition active:scale-98"
            >
              Tizimga kirish
            </button>
          </form>
        </div>
      </main>
    );
  }

  // ==========================================================================
  // AGAR LOGIN VA PAROL TO'G'RI BO'LSA -> ADMIN BOSHQARUV PANELI
  // ==========================================================================
  return (
    <AdminDashboard
      cars={cars}
      setCars={setCars}
      onLogout={handleLogout}
      showToast={showToast}
      navigateTo={navigateTo}
    />
  );
}

// ============================================================================
// ADMIN DASHBOARD: E'LON QO'SHISH, TAHRIRLASH VA O'CHIRISH
// ============================================================================
function AdminDashboard({ cars, setCars, onLogout, showToast, navigateTo }) {
  const [editingId, setEditingId] = useState(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  // Yangi e'lon formasi maydonlari
  const [brand, setBrand] = useState('Chevrolet');
  const [model, setModel] = useState('');
  const [price, setPrice] = useState('');
  const [year, setYear] = useState('2024');
  const [mileage, setMileage] = useState('');
  const [condition, setCondition] = useState('Kraskasi toza');
  const [fuel, setFuel] = useState('Benzin');
  const [transmission, setTransmission] = useState('Avtomat');
  const [color, setColor] = useState('Oq');
  const [city, setCity] = useState('Toshkent');
  const [phone, setPhone] = useState('+998 90 123-45-67');
  const [description, setDescription] = useState('');

  // Ko'p rasmlar massivi
  const [imageUrls, setImageUrls] = useState([
    'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1000&q=80'
  ]);
  const [newImageUrl, setNewImageUrl] = useState('');

  // Formani tozalash
  const resetForm = () => {
    setEditingId(null);
    setBrand('Chevrolet');
    setModel('');
    setPrice('');
    setYear('2024');
    setMileage('');
    setCondition('Kraskasi toza');
    setFuel('Benzin');
    setTransmission('Avtomat');
    setColor('Oq');
    setCity('Toshkent');
    setPhone('+998 90 123-45-67');
    setDescription('');
    setImageUrls([
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1000&q=80'
    ]);
    setNewImageUrl('');
  };

  // URL orqali rasm qo'shish
  const handleAddImageUrl = () => {
    if (!newImageUrl.trim()) return;
    setImageUrls((prev) => [...prev, newImageUrl.trim()]);
    setNewImageUrl('');
    showToast('Rasm ro‘yxatga qo‘shildi', 'info');
  };

  // Kompyuter/Telefondan fayl yuklash (Base64)
  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files || []);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setImageUrls((prev) => [...prev, reader.result]);
        }
      };
      reader.readAsDataURL(file);
    });
    if (files.length > 0) {
      showToast(`${files.length} ta rasm yuklandi`, 'info');
    }
  };

  // Rasmni ro'yxatdan olib tashlash
  const removeImageAt = (index) => {
    setImageUrls((prev) => prev.filter((_, idx) => idx !== index));
  };

  // E'lonni saqlash (Yangi qo'shish yoki Tahrirlash)
  const handleSaveCar = (e) => {
    e.preventDefault();
    if (!model.trim() || !price || !mileage) {
      showToast('Iltimos, model, narx va yurgan masofani kiriting!', 'error');
      return;
    }

    const validImages = imageUrls.filter((url) => url.trim() !== '');
    const finalImages = validImages.length > 0
      ? validImages
      : ['https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1000&q=80'];

    if (editingId) {
      setCars((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? {
                ...item,
                brand,
                model: model.trim(),
                price: Number(price),
                year: Number(year),
                mileage: Number(mileage),
                condition,
                fuel,
                transmission,
                color,
                city,
                phone,
                description,
                images: finalImages
              }
            : item
        )
      );
      showToast('E’lon muvaffaqiyatli yangilandi!', 'success');
    } else {
      const newCar = {
        id: 'car-' + Date.now(),
        brand,
        model: model.trim(),
        price: Number(price),
        year: Number(year),
        mileage: Number(mileage),
        condition,
        fuel,
        transmission,
        color,
        city,
        phone,
        createdAt: 'Hozirgina',
        description: description.trim() || 'Moshina yaxshi holatda, barcha hujjatlari joyida.',
        images: finalImages
      };
      setCars((prev) => [newCar, ...prev]);
      showToast('Yangi avtomobil e’loni saytga qo‘shildi!', 'success');
    }

    resetForm();
  };

  // Tahrirlash uchun formaga yuklash
  const handleEditClick = (car) => {
    setEditingId(car.id);
    setBrand(car.brand);
    setModel(car.model);
    setPrice(String(car.price));
    setYear(String(car.year));
    setMileage(String(car.mileage));
    setCondition(car.condition);
    setFuel(car.fuel);
    setTransmission(car.transmission);
    setColor(car.color || 'Oq');
    setCity(car.city);
    setPhone(car.phone || '+998 90 123-45-67');
    setDescription(car.description || '');
    setImageUrls(car.images || []);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // E'lonni o'chirish
  const handleDeleteCar = (id) => {
    setCars((prev) => prev.filter((c) => c.id !== id));
    setDeleteConfirmId(null);
    if (editingId === id) resetForm();
    showToast('E’lon saytdan o‘chirildi!', 'error');
  };

  const avgPrice = useMemo(() => {
    if (cars.length === 0) return 0;
    const sum = cars.reduce((acc, c) => acc + Number(c.price || 0), 0);
    return Math.round(sum / cars.length);
  }, [cars]);

  return (
    <main className="flex-1 mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 animate-fade-up">
      {/* Admin Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-3xl bg-slate-900 p-6 text-white shadow-xl">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-xs font-bold text-emerald-300 border border-emerald-500/30">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" /> Admin Faol
            </span>
            <span className="font-mono text-xs text-slate-400">/admin</span>
          </div>
          <h1 className="mt-1.5 text-2xl sm:text-3xl font-extrabold">
            Avtoelon.uz Boshqaruv Paneli
          </h1>
          <p className="text-sm text-slate-400">
            Saytdagi barcha avtomobil e'lonlarini qo‘shish, tahrirlash va o‘chirish bo‘limi
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => navigateTo('/')}
            className="flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/20 transition"
          >
            <Eye className="h-4 w-4" />
            <span>Saytni ko‘rish</span>
          </button>
          <button
            onClick={onLogout}
            className="flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md hover:bg-rose-700 transition"
          >
            <LogOut className="h-4 w-4" />
            <span>Chiqish</span>
          </button>
        </div>
      </div>

      {/* Statistika Kartalari */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Jami e'lonlar</div>
          <div className="mt-1 text-3xl font-extrabold text-slate-900">{cars.length} ta</div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400">O'rtacha narx</div>
          <div className="mt-1 text-3xl font-extrabold text-blue-600">${avgPrice.toLocaleString()}</div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Jami rasmlar</div>
          <div className="mt-1 text-3xl font-extrabold text-emerald-600">
            {cars.reduce((acc, c) => acc + (c.images?.length || 0), 0)} ta
          </div>
        </div>
      </div>

      {/* ASOSIY 2 USTUNLI LAYOUT: CHAPDA FORMA, O'NGDA E'LONLAR RO'YXATI */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* ================================================================
            1. YANGI E'LON QO'SHISH / TAHRIRLASH FORMASI
        ================================================================ */}
        <div className="lg:col-span-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              {editingId ? (
                <>
                  <Edit3 className="h-5 w-5 text-amber-500" /> E'lonni tahrirlash
                </>
              ) : (
                <>
                  <Plus className="h-5 w-5 text-blue-600" /> Yangi e'lon qo‘shish
                </>
              )}
            </h2>
            {editingId && (
              <button
                onClick={resetForm}
                className="text-xs font-semibold text-slate-500 hover:text-slate-800"
              >
                Bekor qilish
              </button>
            )}
          </div>

          <form onSubmit={handleSaveCar} className="mt-5 space-y-4">
            {/* Marka va Model */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Marka</label>
                <select
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 text-sm font-medium focus:border-blue-600 focus:bg-white focus:outline-none"
                >
                  {['Chevrolet', 'BYD', 'Kia', 'Hyundai', 'Zeekr', 'Toyota', 'BMW', 'Mercedes-Benz', 'Chery', 'Jetour'].map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-600 mb-1">
                  Moshina modeli *
                </label>
                <input
                  type="text"
                  required
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  placeholder="Masalan: Chevrolet Malibu 2 Turbo"
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-medium focus:border-blue-600 focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            {/* Narxi ($) va Yurgan masofasi (km) */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Narxi ($) *</label>
                <input
                  type="number"
                  required
                  min="100"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="24500"
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-medium focus:border-blue-600 focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Yurgani (km) *</label>
                <input
                  type="number"
                  required
                  min="0"
                  value={mileage}
                  onChange={(e) => setMileage(e.target.value)}
                  placeholder="35000"
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-medium focus:border-blue-600 focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            {/* Yili va Holati */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Ishlab chiqarilgan yili</label>
                <input
                  type="number"
                  min="1980"
                  max="2026"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-medium focus:border-blue-600 focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Moshina holati</label>
                <select
                  value={condition}
                  onChange={(e) => setCondition(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 text-sm font-medium focus:border-blue-600 focus:bg-white focus:outline-none"
                >
                  <option value="Ideal (Yangi)">Ideal (Yangi)</option>
                  <option value="Kraskasi toza">Kraskasi toza</option>
                  <option value="Yaxshi">Yaxshi</option>
                  <option value="Kichik kraskasi bor">Kichik kraskasi bor</option>
                  <option value="Ta'mir talab">Ta'mir talab</option>
                </select>
              </div>
            </div>

            {/* Yoqilg'i va Uzatma qutisi */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Yoqilg‘i turi</label>
                <select
                  value={fuel}
                  onChange={(e) => setFuel(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 text-sm font-medium focus:border-blue-600 focus:bg-white focus:outline-none"
                >
                  <option value="Benzin">Benzin</option>
                  <option value="Benzin / Metan">Benzin / Metan</option>
                  <option value="Benzin / Propan">Benzin / Propan</option>
                  <option value="Elektro">Elektro</option>
                  <option value="Elektro / Gibrid">Elektro / Gibrid</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Uzatma qutisi</label>
                <select
                  value={transmission}
                  onChange={(e) => setTransmission(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 text-sm font-medium focus:border-blue-600 focus:bg-white focus:outline-none"
                >
                  <option value="Avtomat">Avtomat</option>
                  <option value="Mexanika">Mexanika</option>
                  <option value="Variator">Variator</option>
                </select>
              </div>
            </div>

            {/* Shahar va Telefon */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Shahar</label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 text-sm font-medium focus:border-blue-600 focus:bg-white focus:outline-none"
                >
                  {['Toshkent', 'Samarqand', 'Buxoro', 'Andijon', 'Farg‘ona', 'Namangan', 'Qarshi', 'Urganch', 'Nukus'].map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Telefon raqam</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-medium focus:border-blue-600 focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            {/* Tavsif */}
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Qo‘shimcha ma'lumot (Tavsif)</label>
              <textarea
                rows="2"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Moshinaning navarotlari, kraskasi va holati haqida..."
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm focus:border-blue-600 focus:bg-white focus:outline-none"
              />
            </div>

            {/* KO'P RASMLAR QO'SHISH BO'LIMI */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5">
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                  <ImageIcon className="h-4 w-4 text-blue-600" />
                  Moshina rasmlari ({imageUrls.length} ta)
                </label>

                {/* Fayl yuklash tugmasi */}
                <label className="cursor-pointer inline-flex items-center gap-1 rounded-lg bg-blue-100 px-2.5 py-1 text-xs font-bold text-blue-700 hover:bg-blue-200 transition">
                  <Upload className="h-3.5 w-3.5" />
                  <span>Fayl yuklash</span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
              </div>

              {/* URL manzil qo'shish */}
              <div className="flex gap-2">
                <input
                  type="url"
                  value={newImageUrl}
                  onChange={(e) => setNewImageUrl(e.target.value)}
                  placeholder="Rasm URL havolasini kiriting..."
                  className="flex-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs focus:border-blue-600 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleAddImageUrl}
                  className="rounded-xl bg-slate-900 px-3 py-2 text-xs font-bold text-white hover:bg-slate-800 transition"
                >
                  Qo‘shish
                </button>
              </div>

              {/* Tezkor namuna rasmlar (1 bosishda qo'shish) */}
              <div className="mt-2.5">
                <span className="text-[11px] font-medium text-slate-500 block mb-1.5">
                  Tezkor namuna rasmlardan qo‘shish:
                </span>
                <div className="flex gap-1.5 overflow-x-auto pb-1">
                  {SAMPLE_PHOTO_PRESETS.map((presetUrl, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => {
                        setImageUrls((prev) => [...prev, presetUrl]);
                        showToast('Namuna rasm qo‘shildi', 'info');
                      }}
                      className="relative h-10 w-14 shrink-0 overflow-hidden rounded-lg border border-slate-300 hover:border-blue-600 transition"
                      title="Ushbu rasmni qo'shish"
                    >
                      <img src={presetUrl} alt="" className="h-full w-full object-cover" />
                      <span className="absolute inset-0 flex items-center justify-center bg-black/30 text-white opacity-0 hover:opacity-100 text-xs font-bold">
                        +
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Tanlangan rasmlar ro'yxati */}
              {imageUrls.length > 0 && (
                <div className="mt-3 grid grid-cols-4 gap-2">
                  {imageUrls.map((url, idx) => (
                    <div key={idx} className="group relative aspect-square overflow-hidden rounded-xl border border-slate-200 bg-white">
                      <img src={url} alt="" className="h-full w-full object-cover" />
                      <button
                        type="button"
                        onClick={() => removeImageAt(idx)}
                        className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-rose-600 text-white shadow hover:bg-rose-700"
                      >
                        <X className="h-3 w-3" />
                      </button>
                      {idx === 0 && (
                        <span className="absolute bottom-0 inset-x-0 bg-blue-600/90 text-center text-[9px] font-bold text-white py-0.5">
                          Asosiy
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button
              type="submit"
              className={`w-full rounded-xl py-3.5 text-sm font-extrabold text-white shadow-lg transition active:scale-98 ${
                editingId
                  ? 'bg-amber-500 hover:bg-amber-600 shadow-amber-500/25'
                  : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-blue-600/25'
              }`}
            >
              {editingId ? 'O‘zgarishlarni saqlash' : '+ Saytga e’lonni joylash'}
            </button>
          </form>
        </div>

        {/* ================================================================
            2. SAYTDAGI MAVJUD E'LONLARNI BOSHQARISH (O'CHIRISH / TAHRIRLASH)
        ================================================================ */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <Layers className="h-5 w-5 text-blue-600" />
              Saytdagi barcha e'lonlar ({cars.length})
            </h2>
          </div>

          {cars.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">
              Hozircha e'lonlar mavjud emas. Chap tarafdagi forma orqali yangi e'lon qo‘shing.
            </div>
          ) : (
            <div className="space-y-3">
              {cars.map((car) => (
                <div
                  key={car.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm hover:border-blue-200 transition"
                >
                  <div className="flex items-center gap-4">
                    <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-xl bg-slate-100">
                      <img
                        src={car.images?.[0] || 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=400&q=80'}
                        alt={car.model}
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute bottom-1 right-1 rounded bg-black/70 px-1.5 py-0.5 text-[10px] font-bold text-white">
                        {car.images?.length || 1} rasm
                      </span>
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-bold text-slate-900">{car.model}</h3>
                        <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700">
                          {car.condition}
                        </span>
                      </div>
                      <div className="mt-1 text-base font-extrabold text-blue-600">
                        ${Number(car.price).toLocaleString()}
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                        <span>{car.year} yil</span>
                        <span>•</span>
                        <span>{Number(car.mileage).toLocaleString()} km</span>
                        <span>•</span>
                        <span>{car.city}</span>
                      </div>
                    </div>
                  </div>

                  {/* O'chirish va Tahrirlash tugmalari */}
                  <div className="flex items-center justify-end gap-2 border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-100">
                    {deleteConfirmId === car.id ? (
                      <div className="flex items-center gap-1.5 bg-rose-50 p-1.5 rounded-xl border border-rose-200">
                        <span className="text-xs font-bold text-rose-700 px-1">O‘chirilsinmi?</span>
                        <button
                          onClick={() => handleDeleteCar(car.id)}
                          className="rounded-lg bg-rose-600 px-2.5 py-1 text-xs font-bold text-white hover:bg-rose-700"
                        >
                          Ha
                        </button>
                        <button
                          onClick={() => setDeleteConfirmId(null)}
                          className="rounded-lg bg-white px-2.5 py-1 text-xs font-bold text-slate-700 border border-slate-200"
                        >
                          Yo‘q
                        </button>
                      </div>
                    ) : (
                      <>
                        <button
                          onClick={() => handleEditClick(car)}
                          className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-amber-50 hover:text-amber-700 hover:border-amber-200 transition"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                          <span>Tahrirlash</span>
                        </button>
                        <button
                          onClick={() => setDeleteConfirmId(car.id)}
                          className="flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-600 hover:bg-rose-600 hover:text-white transition"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>O‘chirish</span>
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}