import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Menu, 
  X, 
  ChevronRight, 
  Grid2X2, 
  Grid3X3, 
  Eye, 
  EyeOff,
  Instagram,
  Facebook,
  MessageCircle,
  Phone,
  ArrowRight,
  User,
  Settings,
  Plus,
  Trash2,
  Edit2,
  LogOut,
  ChevronDown,
  Globe,
  Plane
} from 'lucide-react';
import { CATEGORIES, SAMPLE_PRODUCTS, SAMPLE_GOLD_PRICES, SAMPLE_INTERNATIONAL_PRICE, TRANSLATIONS } from './constants';
import { Product, Category, Post, GoldPrice, InternationalPrice, Language, Consultation } from './types';
import { PriceSection } from './components/PriceSection';
import { AdminPanel } from './components/AdminPanel';

// --- Components ---

const Logo = ({ variant = 'full' }: { variant?: 'full' | 'simple' }) => {
  const [imageError, setImageError] = React.useState(false);

  if (variant === 'simple') {
    return (
      <div className="flex items-center gap-2 group cursor-pointer">
        {!imageError ? (
          <img 
            src="/logo.png" 
            alt="IFGE Logo" 
            className="w-10 h-10 object-contain drop-shadow-[0_0_8px_rgba(212,175,55,0.3)]"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-10 h-10 gold-gradient rounded-full flex items-center justify-center">
            <span className="text-black font-bold text-xs">IF</span>
          </div>
        )}
        <span className="text-xl font-bold tracking-tighter gold-text-gradient">IFGE</span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 md:gap-4 group cursor-pointer">
      <div className="relative w-16 h-16 md:w-20 md:h-20 flex items-center justify-center">
        {!imageError ? (
          <img 
            src="/logo.png" 
            alt="International First Gold Exchange" 
            className="w-full h-full object-contain drop-shadow-[0_0_15px_rgba(212,175,55,0.4)] transition-transform duration-500 group-hover:scale-105"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full gold-gradient rounded-2xl flex items-center justify-center border-2 border-white/20">
            <span className="text-black font-black text-2xl">IF</span>
          </div>
        )}
      </div>
      
      <div className="flex flex-col justify-center">
        <h1 className="text-xs md:text-lg font-bold tracking-tighter text-white leading-none mb-1">
          International First Gold Exchange Co., Ltd.
        </h1>
        <span className="text-[9px] md:text-sm text-zinc-400 font-medium tracking-tight">
          (주)국제퍼스트금거래소
        </span>
      </div>
    </div>
  );
};

const Header = ({ 
  onAdminClick, 
  lang, 
  setLang,
  onLogoClick
}: { 
  onAdminClick: () => void;
  lang: Language;
  setLang: (l: Language) => void;
  onLogoClick: () => void;
}) => {
  const t = TRANSLATIONS[lang];
  
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-xl border-b border-white/5">
      <div className="w-full px-2 md:px-4 h-24 flex items-center justify-between">
        <div onClick={onLogoClick}>
          <Logo />
        </div>
        
        <nav className="hidden lg:flex items-center gap-10">
          <a href="#gold-price" className="text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-gold transition-colors">
            {t.goldPrice}
          </a>
          <a href="#products" className="text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-gold transition-colors">
            {t.products}
          </a>
          
          <div className="flex items-center gap-4 border-l border-white/10 pl-10">
            <button 
              onClick={() => setLang(lang === 'ko' ? 'en' : 'ko')}
              className="flex items-center gap-2 text-[10px] font-black text-zinc-500 hover:text-gold transition-colors uppercase tracking-tighter"
            >
              <Globe size={14} /> {lang}
            </button>
            <button 
              onClick={onAdminClick}
              className="p-2 text-zinc-500 hover:text-gold transition-colors"
            >
              <User size={20} />
            </button>
          </div>
        </nav>

        <button className="lg:hidden text-white">
          <Menu size={24} />
        </button>
      </div>
    </header>
  );
};

const Hero = ({ lang }: { lang: Language }) => {
  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden py-24">
      {/* Background with Earth at night visual */}
      <div className="absolute inset-0 z-0 bg-black">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black z-10" />
        <img 
          src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2000&auto=format&fit=crop" 
          alt="Earth at night" 
          className="w-full h-full object-cover opacity-60 scale-105 animate-pulse-slow"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="relative z-20 text-center px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl md:text-7xl font-light tracking-tighter mb-4 leading-tight">
            가장 가치 있는 순간<br />
            <span className="gold-text-gradient font-semibold">국제퍼스트와 함께합니다</span>
          </h2>
          <p className="text-zinc-400 text-lg md:text-xl font-light mb-10 max-w-2xl mx-auto">
            신뢰와 전문성을 바탕으로 안전한 금 거래 서비스를 제공합니다.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a 
              href="#products" 
              className="px-8 py-4 gold-gradient text-black font-semibold rounded-full hover:scale-105 transition-transform flex items-center gap-2"
            >
              제품 둘러보기 <ArrowRight size={18} />
            </a>
            <a 
              href="#consultation"
              className="px-8 py-4 bg-white/10 backdrop-blur-md text-white font-medium rounded-full border border-white/20 hover:bg-white/20 transition-all"
            >
              상담 예약하기
            </a>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-zinc-500">
        <ChevronDown size={32} />
      </div>
    </section>
  );
};

const CategoryNav = ({ 
  activeCategory, 
  setActiveCategory 
}: { 
  activeCategory: Category | '전체';
  setActiveCategory: (c: Category | '전체') => void;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [planePos, setPlanePos] = useState({ x: 0, y: 0 });
  const [prevPos, setPrevPos] = useState({ x: 0, y: 0 });
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const activeBtn = containerRef.current?.querySelector(`[data-category="${activeCategory}"]`) as HTMLElement;
    if (activeBtn) {
      const newX = activeBtn.offsetLeft + activeBtn.offsetWidth / 2;
      setPrevPos(planePos);
      setPlanePos({ x: newX, y: 0 });
      setIsAnimating(true);
      const timer = setTimeout(() => setIsAnimating(false), 800);
      return () => clearTimeout(timer);
    }
  }, [activeCategory]);

  return (
    <div className="py-8 bg-black flex flex-col items-center border-b border-white/5">
      <div ref={containerRef} className="relative flex items-center gap-4 bg-zinc-900/30 p-2 rounded-2xl border border-white/5 backdrop-blur-sm">
        {/* Curved Flight Path Trail */}
        <AnimatePresence>
          {isAnimating && (
            <motion.svg 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.3 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 pointer-events-none overflow-visible"
              style={{ height: '100px', top: '-60px' }}
            >
              <motion.path
                d={`M ${prevPos.x} 80 Q ${(prevPos.x + planePos.x) / 2} 0 ${planePos.x} 80`}
                fill="none"
                stroke="url(#trail-grad)"
                strokeWidth="2"
                strokeDasharray="4 4"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
              />
              <defs>
                <linearGradient id="trail-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="transparent" />
                  <stop offset="50%" stopColor="#D4AF37" />
                  <stop offset="100%" stopColor="transparent" />
                </linearGradient>
              </defs>
            </motion.svg>
          )}
        </AnimatePresence>

        {/* Plane Icon with Curved Animation */}
        <motion.div 
          animate={{ 
            x: planePos.x - 10,
            y: isAnimating ? [-30, -70, -30] : -30,
            rotate: planePos.x > prevPos.x ? [45, 0, 45] : [-45, 0, -45]
          }}
          transition={{ 
            duration: 0.8, 
            ease: "easeInOut",
            y: { duration: 0.8, times: [0, 0.5, 1] },
            rotate: { duration: 0.8, times: [0, 0.5, 1] }
          }}
          className="absolute left-0 text-gold pointer-events-none z-20 drop-shadow-[0_0_8px_rgba(212,175,55,0.6)]"
          style={{ top: 0 }}
        >
          <Plane size={20} />
        </motion.div>

        {['전체', ...CATEGORIES].map((cat) => (
          <button
            key={cat}
            data-category={cat}
            onClick={() => setActiveCategory(cat as any)}
            className={`relative px-8 py-4 text-xs font-bold tracking-widest uppercase transition-all duration-500 group ${
              activeCategory === cat 
                ? 'text-gold' 
                : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            <span className="relative z-10">{cat}</span>
            
            {/* Hover Effect */}
            <div className="absolute inset-0 bg-white/0 group-hover:bg-white/5 rounded-xl transition-colors" />
            
            {/* Selected Indicator Line */}
            {activeCategory === cat && (
              <motion.div 
                layoutId="active-line"
                className="absolute bottom-0 left-4 right-4 h-0.5 gold-gradient rounded-full shadow-[0_2px_10px_rgba(212,175,55,0.5)]"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

const ProductSection = ({ 
  products, 
  activeCategory, 
  setActiveCategory 
}: { 
  products: Product[];
  activeCategory: Category | '전체';
  setActiveCategory: (c: Category | '전체') => void;
}) => {
  const [gridCols, setGridCols] = useState(4);
  const [showPrice, setShowPrice] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const filteredProducts = activeCategory === '전체' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <section id="products" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
        <div>
          <h3 className="text-3xl font-light mb-2">
            {activeCategory === '전체' ? '프리미엄 컬렉션' : `${activeCategory} 컬렉션`}
          </h3>
          <p className="text-zinc-500">
            {activeCategory === '전체' 
              ? '국제퍼스트가 엄선한 최상의 제품들을 만나보세요.' 
              : `국제퍼스트의 최고급 ${activeCategory} 라인업입니다.`}
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-zinc-900 p-1 rounded-lg border border-zinc-800">
            <button 
              onClick={() => setGridCols(4)}
              className={`p-2 rounded-md transition-all ${gridCols === 4 ? 'bg-zinc-800 text-gold' : 'text-zinc-500'}`}
            >
              <Grid2X2 size={18} />
            </button>
            <button 
              onClick={() => setGridCols(8)}
              className={`p-2 rounded-md transition-all ${gridCols === 8 ? 'bg-zinc-800 text-gold' : 'text-zinc-500'}`}
            >
              <Grid3X3 size={18} />
            </button>
          </div>

          <button 
            onClick={() => setShowPrice(!showPrice)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-all ${
              showPrice ? 'bg-gold/10 border-gold/30 text-gold' : 'bg-zinc-900 border-zinc-800 text-zinc-500'
            }`}
          >
            {showPrice ? <Eye size={18} /> : <EyeOff size={18} />}
            <span className="text-sm font-medium">{showPrice ? '금액 포함' : '사진만'}</span>
          </button>
        </div>
      </div>

      <motion.div 
        layout
        className={`grid gap-6 ${
          gridCols === 4 
            ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4' 
            : 'grid-cols-2 sm:grid-cols-4 lg:grid-cols-8'
        }`}
      >
        <AnimatePresence mode='popLayout'>
          {filteredProducts.map((product) => (
            <motion.div
              key={product.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              whileHover={{ y: -10 }}
              className="group cursor-pointer"
              onClick={() => setSelectedProduct(product)}
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-zinc-900 border border-white/5 mb-4">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="px-4 py-2 bg-white text-black text-xs font-bold rounded-full">상세보기</span>
                </div>
                {product.isNew && (
                  <span className="absolute top-4 left-4 px-2 py-1 bg-emerald-500 text-white text-[10px] font-bold rounded uppercase tracking-widest">New</span>
                )}
                {product.isBest && (
                  <span className="absolute top-4 left-4 px-2 py-1 bg-gold text-black text-[10px] font-bold rounded uppercase tracking-widest">Best</span>
                )}
              </div>
              <div className="space-y-1">
                <p className="text-[10px] text-gold font-bold uppercase tracking-widest">{product.category}</p>
                <h4 className="text-sm font-medium text-white group-hover:text-gold transition-colors">{product.name}</h4>
                {showPrice && (
                  <p className="text-lg font-light text-zinc-300">
                    {product.price > 0 ? `₩${product.price.toLocaleString()}` : '상담문의'}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Product Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-4xl bg-zinc-900 rounded-3xl overflow-hidden border border-white/10 flex flex-col md:flex-row"
            >
              <button 
                onClick={() => setSelectedProduct(null)}
                className="absolute top-6 right-6 z-10 p-2 bg-black/50 text-white rounded-full hover:bg-white hover:text-black transition-all"
              >
                <X size={20} />
              </button>

              <div className="md:w-1/2 aspect-square md:aspect-auto">
                <img 
                  src={selectedProduct.image} 
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="md:w-1/2 p-10 flex flex-col justify-center">
                <span className="text-xs font-bold text-gold uppercase tracking-widest mb-2">{selectedProduct.category}</span>
                <h3 className="text-3xl font-light mb-6">{selectedProduct.name}</h3>
                <p className="text-zinc-400 mb-8 leading-relaxed">
                  {selectedProduct.description}
                </p>
                <div className="mb-10">
                  <p className="text-sm text-zinc-500 mb-1">판매가</p>
                  <p className="text-4xl font-light text-white">
                    {selectedProduct.price > 0 ? `₩${selectedProduct.price.toLocaleString()}` : '상담문의'}
                  </p>
                </div>
                <div className="flex gap-4">
                  <button className="flex-1 py-4 gold-gradient text-black font-bold rounded-xl hover:opacity-90 transition-opacity">
                    구매하기
                  </button>
                  <button className="p-4 bg-zinc-800 text-white rounded-xl hover:bg-zinc-700 transition-colors">
                    <MessageCircle size={24} />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

const ConsultationSection = ({ lang }: { lang: Language }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    content: '',
    preferredDate: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/consultations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        setIsSuccess(true);
        setFormData({ name: '', phone: '', email: '', content: '', preferredDate: '' });
        setTimeout(() => setIsSuccess(false), 5000);
      }
    } catch (error) {
      console.error('Failed to submit consultation', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="consultation" className="py-32 bg-black border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div>
          <h3 className="text-4xl font-light mb-6">전문 상담 신청</h3>
          <p className="text-zinc-400 text-lg mb-10 leading-relaxed">
            금 거래, 투자, 맞춤 제작 등 궁금하신 점을 남겨주시면<br />
            전문 상담사가 신속하고 친절하게 답변해 드립니다.
          </p>
          
          <div className="space-y-6">
            <div className="flex items-center gap-4 p-6 bg-zinc-900/50 rounded-2xl border border-white/5">
              <div className="w-12 h-12 gold-gradient rounded-full flex items-center justify-center text-black">
                <Phone size={24} />
              </div>
              <div>
                <p className="text-xs text-zinc-500 uppercase tracking-widest mb-1">대표 번호</p>
                <p className="text-xl font-medium">1588-0000</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-6 bg-zinc-900/50 rounded-2xl border border-white/5">
              <div className="w-12 h-12 gold-gradient rounded-full flex items-center justify-center text-black">
                <Globe size={24} />
              </div>
              <div>
                <p className="text-xs text-zinc-500 uppercase tracking-widest mb-1">상담 시간</p>
                <p className="text-xl font-medium">평일 09:00 - 18:00</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-zinc-900/30 p-8 md:p-12 rounded-3xl border border-white/10 backdrop-blur-sm">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs text-zinc-500 uppercase tracking-widest ml-1">이름</label>
                <input 
                  required
                  type="text" 
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  placeholder="성함을 입력해주세요"
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-4 text-white placeholder:text-zinc-700 focus:border-gold/50 focus:outline-none transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs text-zinc-500 uppercase tracking-widest ml-1">전화번호</label>
                <input 
                  required
                  type="tel" 
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                  placeholder="010-0000-0000"
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-4 text-white placeholder:text-zinc-700 focus:border-gold/50 focus:outline-none transition-colors"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs text-zinc-500 uppercase tracking-widest ml-1">이메일</label>
                <input 
                  required
                  type="email" 
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                  placeholder="example@mail.com"
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-4 text-white placeholder:text-zinc-700 focus:border-gold/50 focus:outline-none transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs text-zinc-500 uppercase tracking-widest ml-1">상담 희망 날짜</label>
                <input 
                  required
                  type="date" 
                  value={formData.preferredDate}
                  onChange={e => setFormData({...formData, preferredDate: e.target.value})}
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-4 text-white placeholder:text-zinc-700 focus:border-gold/50 focus:outline-none transition-colors"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs text-zinc-500 uppercase tracking-widest ml-1">상담 내용</label>
              <textarea 
                required
                rows={4}
                value={formData.content}
                onChange={e => setFormData({...formData, content: e.target.value})}
                placeholder="문의하실 내용을 상세히 적어주세요"
                className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-4 text-white placeholder:text-zinc-700 focus:border-gold/50 focus:outline-none transition-colors resize-none"
              />
            </div>
            
            <button 
              disabled={isSubmitting}
              className={`w-full py-5 gold-gradient text-black font-bold rounded-xl hover:opacity-90 transition-all flex items-center justify-center gap-2 ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {isSubmitting ? '전송 중...' : '상담 신청하기'}
              {!isSubmitting && <ArrowRight size={20} />}
            </button>

            {isSuccess && (
              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center text-emerald-500 text-sm font-medium"
              >
                상담 신청이 완료되었습니다. 곧 연락드리겠습니다.
              </motion.p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-zinc-950 border-t border-white/5 pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-24">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-10 h-10 gold-gradient rounded-full flex items-center justify-center">
              <span className="text-black font-bold text-lg">IF</span>
            </div>
            <div>
              <h4 className="text-white font-semibold tracking-wider">International First Gold Exchange</h4>
              <p className="text-xs text-zinc-500">(주)국제퍼스트금거래소</p>
            </div>
          </div>
          <p className="text-zinc-400 max-w-md leading-relaxed mb-8">
            국제퍼스트금거래소는 투명하고 안전한 금 거래 문화를 선도합니다. 
            최고의 품질과 신뢰를 바탕으로 고객님의 소중한 자산을 지켜드립니다.
          </p>
          <div className="flex gap-4">
            <a href="#" className="p-3 bg-zinc-900 rounded-full text-zinc-400 hover:text-gold hover:bg-zinc-800 transition-all">
              <Instagram size={20} />
            </a>
            <a href="#" className="p-3 bg-zinc-900 rounded-full text-zinc-400 hover:text-gold hover:bg-zinc-800 transition-all">
              <Facebook size={20} />
            </a>
            <a href="#" className="p-3 bg-zinc-900 rounded-full text-zinc-400 hover:text-gold hover:bg-zinc-800 transition-all">
              <MessageCircle size={20} />
            </a>
          </div>
        </div>

        <div>
          <h5 className="text-white font-semibold mb-6">고객센터</h5>
          <ul className="space-y-4 text-zinc-400">
            <li className="flex items-center gap-3">
              <Phone size={16} className="text-gold" />
              <span>1588-0000</span>
            </li>
            <li>평일 09:00 - 18:00</li>
            <li>주말/공휴일 휴무</li>
            <li>서울특별시 강남구 테헤란로 123</li>
          </ul>
        </div>

        <div>
          <h5 className="text-white font-semibold mb-6">메뉴</h5>
          <ul className="space-y-4 text-zinc-400">
            {CATEGORIES.map(cat => (
              <li key={cat}><a href="#" className="hover:text-gold transition-colors">{cat}</a></li>
            ))}
            <li><a href="#" className="hover:text-gold transition-colors">공지사항</a></li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-zinc-600 text-xs">
        <p>© 2024 International First Gold Exchange Co., Ltd. All rights reserved.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-zinc-400">이용약관</a>
          <a href="#" className="hover:text-zinc-400">개인정보처리방침</a>
          <a href="#" className="hover:text-zinc-400">사업자정보확인</a>
        </div>
      </div>
    </footer>
  );
};

// --- Admin Dashboard ---

const AdminDashboard = ({ onClose }: { onClose: () => void }) => {
  const [activeTab, setActiveTab] = useState<'products' | 'posts' | 'settings'>('products');
  const [products, setProducts] = useState<Product[]>(SAMPLE_PRODUCTS);
  const [isAddingProduct, setIsAddingProduct] = useState(false);

  return (
    <div className="fixed inset-0 z-[200] bg-black flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-zinc-800 flex flex-col">
        <div className="p-8 border-b border-zinc-800">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 gold-gradient rounded-full flex items-center justify-center">
              <span className="text-black font-bold text-sm">IF</span>
            </div>
            <span className="font-bold tracking-tight">ADMIN PANEL</span>
          </div>
          <p className="text-[10px] text-zinc-500 uppercase tracking-widest">Management System</p>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <button 
            onClick={() => setActiveTab('products')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              activeTab === 'products' ? 'bg-gold text-black font-bold' : 'text-zinc-400 hover:bg-zinc-900'
            }`}
          >
            <Grid2X2 size={20} /> 제품 관리
          </button>
          <button 
            onClick={() => setActiveTab('posts')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              activeTab === 'posts' ? 'bg-gold text-black font-bold' : 'text-zinc-400 hover:bg-zinc-900'
            }`}
          >
            <Edit2 size={20} /> 게시글 관리
          </button>
          <button 
            onClick={() => setActiveTab('settings')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              activeTab === 'settings' ? 'bg-gold text-black font-bold' : 'text-zinc-400 hover:bg-zinc-900'
            }`}
          >
            <Settings size={20} /> 사이트 설정
          </button>
        </nav>

        <div className="p-4 border-t border-zinc-800">
          <button 
            onClick={onClose}
            className="w-full flex items-center gap-3 px-4 py-3 text-zinc-400 hover:text-red-400 transition-all"
          >
            <LogOut size={20} /> 로그아웃
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-zinc-950 p-12">
        <header className="flex justify-between items-center mb-12">
          <div>
            <h2 className="text-3xl font-light">
              {activeTab === 'products' && '제품 관리'}
              {activeTab === 'posts' && '게시글 관리'}
              {activeTab === 'settings' && '사이트 설정'}
            </h2>
            <p className="text-zinc-500">시스템의 데이터를 실시간으로 관리합니다.</p>
          </div>
          
          {activeTab === 'products' && (
            <button 
              onClick={() => setIsAddingProduct(true)}
              className="px-6 py-3 gold-gradient text-black font-bold rounded-xl flex items-center gap-2"
            >
              <Plus size={20} /> 새 제품 추가
            </button>
          )}
        </header>

        {activeTab === 'products' && (
          <div className="grid grid-cols-1 gap-4">
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-zinc-800 text-zinc-500 text-xs uppercase tracking-widest">
                    <th className="px-6 py-4 font-medium">제품 정보</th>
                    <th className="px-6 py-4 font-medium">카테고리</th>
                    <th className="px-6 py-4 font-medium">가격</th>
                    <th className="px-6 py-4 font-medium">상태</th>
                    <th className="px-6 py-4 font-medium text-right">관리</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800">
                  {products.map((p) => (
                    <tr key={p.id} className="hover:bg-zinc-800/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-4">
                          <img src={p.image} className="w-12 h-12 rounded-lg object-cover" referrerPolicy="no-referrer" />
                          <span className="font-medium">{p.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-zinc-400">{p.category}</td>
                      <td className="px-6 py-4 font-mono">₩{p.price.toLocaleString()}</td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          {p.isNew && <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-500 text-[10px] rounded border border-emerald-500/20">NEW</span>}
                          {p.isBest && <span className="px-2 py-0.5 bg-gold/10 text-gold text-[10px] rounded border border-gold/20">BEST</span>}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <button className="p-2 text-zinc-500 hover:text-white transition-colors"><Edit2 size={16} /></button>
                          <button className="p-2 text-zinc-500 hover:text-red-500 transition-colors"><Trash2 size={16} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'posts' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="admin-card">
                <h4 className="text-gold font-bold mb-2">공지사항</h4>
                <p className="text-zinc-500 text-sm mb-4">중요한 소식을 고객님들께 알립니다.</p>
                <button className="w-full py-2 bg-zinc-800 rounded-lg text-sm hover:bg-zinc-700 transition-colors">작성하기</button>
              </div>
              <div className="admin-card">
                <h4 className="text-gold font-bold mb-2">뉴스/이벤트</h4>
                <p className="text-zinc-500 text-sm mb-4">새로운 이벤트와 뉴스를 공유합니다.</p>
                <button className="w-full py-2 bg-zinc-800 rounded-lg text-sm hover:bg-zinc-700 transition-colors">작성하기</button>
              </div>
              <div className="admin-card">
                <h4 className="text-gold font-bold mb-2">금 시세</h4>
                <p className="text-zinc-500 text-sm mb-4">오늘의 금 시세를 업데이트합니다.</p>
                <button className="w-full py-2 bg-zinc-800 rounded-lg text-sm hover:bg-zinc-700 transition-colors">업데이트</button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="max-w-2xl space-y-8">
            <div className="space-y-4">
              <h4 className="text-lg font-medium">테마 설정</h4>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs text-zinc-500 uppercase tracking-widest">포인트 컬러</label>
                  <div className="flex items-center gap-3 p-3 bg-zinc-900 rounded-xl border border-zinc-800">
                    <div className="w-6 h-6 bg-gold rounded-full" />
                    <span className="text-sm font-mono">#D4AF37</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs text-zinc-500 uppercase tracking-widest">기본 폰트</label>
                  <div className="p-3 bg-zinc-900 rounded-xl border border-zinc-800 text-sm">
                    Inter (Sans-serif)
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-lg font-medium">메인 배너 이미지</h4>
              <div className="aspect-video bg-zinc-900 rounded-2xl border-2 border-dashed border-zinc-800 flex flex-col items-center justify-center text-zinc-500 gap-4 hover:border-gold/50 transition-colors cursor-pointer">
                <Plus size={32} />
                <span className="text-sm">이미지 업로드 (권장: 1920x1080)</span>
              </div>
            </div>

            <button className="px-8 py-4 gold-gradient text-black font-bold rounded-xl">설정 저장하기</button>
          </div>
        )}
      </main>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [products, setProducts] = useState<Product[]>(SAMPLE_PRODUCTS);
  const [prices, setPrices] = useState<GoldPrice[]>(SAMPLE_GOLD_PRICES);
  const [international, setInternational] = useState<InternationalPrice>(SAMPLE_INTERNATIONAL_PRICE);
  const [consultations, setConsultations] = useState<Consultation[]>([]);
  const [lang, setLang] = useState<Language>('ko');
  const [activeCategory, setActiveCategory] = useState<Category | '전체'>('전체');

  const refreshProducts = () => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => {
        if (data && data.length > 0) {
          setProducts(data.map((p: any) => ({ ...p, isNew: !!p.isNew, isBest: !!p.isBest })));
        }
      });
  };

  const refreshPrices = () => {
    fetch('/api/prices')
      .then(res => res.json())
      .then(data => {
        if (data.goldPrices) setPrices(data.goldPrices);
        if (data.international) setInternational(data.international);
      });
  };

  const refreshConsultations = () => {
    fetch('/api/consultations')
      .then(res => res.json())
      .then(data => {
        if (data) setConsultations(data);
      });
  };

  useEffect(() => {
    refreshProducts();
    refreshPrices();
    refreshConsultations();
  }, []);

  const handleAddProduct = async (product: Omit<Product, 'id'>) => {
    const res = await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(product),
    });
    if (res.ok) refreshProducts();
  };

  const handleEditProduct = async (id: string, product: Partial<Product>) => {
    const res = await fetch(`/api/products/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(product),
    });
    if (res.ok) refreshProducts();
  };

  const handleDeleteProduct = async (id: string) => {
    const res = await fetch(`/api/products/${id}`, {
      method: 'DELETE',
    });
    if (res.ok) refreshProducts();
  };

  const handleUpdatePrices = async (goldPrices: GoldPrice[], international: InternationalPrice) => {
    const res = await fetch('/api/prices', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ goldPrices, international }),
    });
    if (res.ok) refreshPrices();
  };

  return (
    <div className="min-h-screen bg-black selection:bg-gold selection:text-black">
      <Header 
        onAdminClick={() => setIsAdminOpen(true)} 
        lang={lang} 
        setLang={setLang} 
        onLogoClick={() => setActiveCategory('전체')}
      />
      
      <main className="pt-24">
        <CategoryNav 
          activeCategory={activeCategory} 
          setActiveCategory={setActiveCategory} 
        />

        <AnimatePresence mode="wait">
          {activeCategory === '전체' ? (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <Hero lang={lang} />
              
              <PriceSection 
                prices={prices} 
                international={international} 
                lang={lang} 
              />

              <ProductSection 
                products={products} 
                activeCategory={activeCategory}
                setActiveCategory={setActiveCategory}
              />

              <ConsultationSection lang={lang} />
              
              {/* Trust Section */}
              <section className="py-32 bg-zinc-950">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
                  <div className="text-center space-y-4">
                    <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6 border border-white/10">
                      <Settings className="text-gold" size={32} />
                    </div>
                    <h4 className="text-xl font-medium">정밀 감정 시스템</h4>
                    <p className="text-zinc-500 leading-relaxed">최첨단 장비를 활용한 정밀 감정으로 99.9% 이상의 순도를 보장합니다.</p>
                  </div>
                  <div className="text-center space-y-4">
                    <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6 border border-white/10">
                      <ChevronRight className="text-gold" size={32} />
                    </div>
                    <h4 className="text-xl font-medium">안전 거래 보장</h4>
                    <p className="text-zinc-500 leading-relaxed">모든 거래는 법적 절차를 준수하며 투명하게 공개됩니다.</p>
                  </div>
                  <div className="text-center space-y-4">
                    <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6 border border-white/10">
                      <User className="text-gold" size={32} />
                    </div>
                    <h4 className="text-xl font-medium">전문가 상담</h4>
                    <p className="text-zinc-500 leading-relaxed">10년 이상의 경력을 가진 전문가가 1:1 맞춤 상담을 제공합니다.</p>
                  </div>
                </div>
              </section>
            </motion.div>
          ) : (
            <motion.div
              key="category"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
              className="min-h-[80vh]"
            >
              <ProductSection 
                products={products} 
                activeCategory={activeCategory}
                setActiveCategory={setActiveCategory}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />

      {/* Admin Overlay */}
      <AnimatePresence>
        {isAdminOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <AdminPanel 
              onClose={() => setIsAdminOpen(false)} 
              products={products}
              prices={prices}
              international={international}
              consultations={consultations}
              onAddProduct={handleAddProduct}
              onEditProduct={handleEditProduct}
              onDeleteProduct={handleDeleteProduct}
              onUpdatePrices={handleUpdatePrices}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
