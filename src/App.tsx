/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  MapPin, 
  Clock, 
  MessageCircle, 
  ChevronRight, 
  Utensils, 
  Pizza, 
  Coffee, 
  Info,
  X,
  ExternalLink,
  Instagram,
  Facebook,
  Navigation,
  ShoppingCart,
  ChevronLeft
} from "lucide-react";
import { MENU_DATA, CONTACT_INFO, HERO_IMAGES } from './constants';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<typeof MENU_DATA[0] | null>(null);
  const [currentHero, setCurrentHero] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHero((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const openWhatsApp = (itemName?: string) => {
    const message = itemName 
      ? `مرحباً سناك أشيد، أريد طلب: ${itemName}`
      : "مرحباً سناك أشيد، أريد الاستفسار عن القائمة";
    window.open(`https://wa.me/${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-neutral-50 selection:bg-orange-100 selection:text-orange-900" dir="rtl">
      {/* Hero Section with Slider */}
      <header className="relative h-[50vh] md:h-[65vh] flex items-center justify-center overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentHero}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0 z-0"
          >
            <img 
              src={HERO_IMAGES[currentHero]} 
              alt="Snack Achkid Hero" 
              className="w-full h-full object-cover brightness-[0.4]"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </AnimatePresence>
        
        <div className="relative z-10 text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-8xl font-bold text-white mb-4 tracking-tight drop-shadow-2xl">
              Snack <span className="text-orange-500">Achkid</span>
            </h1>
            <p className="text-xl md:text-3xl text-neutral-200 font-arabic max-w-3xl mx-auto drop-shadow-lg">
              أطيب المأكولات السريعة في مراكش - جودة ومذاق لا يقاوم
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-10 flex flex-wrap justify-center gap-4"
          >
            <button 
              onClick={() => openWhatsApp()}
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-full font-bold flex items-center gap-3 transition-all shadow-xl hover:scale-105 active:scale-95"
            >
              <MessageCircle size={24} />
              اطلب عبر الواتساب
            </button>
            <a 
              href={`tel:${CONTACT_INFO.phone}`}
              className="bg-white hover:bg-neutral-100 text-neutral-900 px-8 py-4 rounded-full font-bold flex items-center gap-3 transition-all shadow-xl hover:scale-105 active:scale-95"
            >
              <Phone size={24} />
              اتصل بنا
            </a>
          </motion.div>
        </div>

        {/* Slider Indicators */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-3 z-20">
          {HERO_IMAGES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentHero(idx)}
              className={`h-2 rounded-full transition-all duration-500 ${currentHero === idx ? 'w-12 bg-orange-500' : 'w-2 bg-white/50'}`}
            />
          ))}
        </div>
      </header>

      {/* Info Bar */}
      <section className="glass-card mx-4 -mt-12 relative z-20 rounded-3xl p-8 max-w-6xl md:mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 shadow-2xl border-white/40">
        <div className="flex items-center gap-5">
          <div className="w-14 h-14 bg-orange-100 text-orange-600 rounded-2xl flex items-center justify-center shadow-inner">
            <Clock size={28} />
          </div>
          <div>
            <p className="text-sm text-neutral-500 font-arabic font-medium">ساعات العمل</p>
            <p className="font-bold font-arabic text-lg">{CONTACT_INFO.hours}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-5">
          <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center shadow-inner">
            <Utensils size={28} />
          </div>
          <div>
            <p className="text-sm text-neutral-500 font-arabic font-medium">نطاق السعر</p>
            <p className="font-bold font-arabic text-lg">{CONTACT_INFO.priceRange}</p>
          </div>
        </div>

        <div className="flex items-center gap-5">
          <div className="w-14 h-14 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center shadow-inner">
            <MapPin size={28} />
          </div>
          <div>
            <p className="text-sm text-neutral-500 font-arabic font-medium">الموقع</p>
            <p className="font-bold font-arabic text-lg">{CONTACT_INFO.location}</p>
          </div>
        </div>
      </section>

      {/* Menu Grid */}
      <main className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 font-arabic tracking-tight">قائمة الطعام</h2>
          <div className="w-24 h-2 bg-orange-500 mx-auto rounded-full shadow-sm"></div>
          <p className="mt-6 text-neutral-500 font-arabic text-lg">اختر الفئة المفضلة لديك واستمتع بأشهى الأطباق</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {MENU_DATA.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              onClick={() => setSelectedCategory(category)}
              className="menu-window group cursor-pointer bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-neutral-100"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={category.image} 
                  alt={category.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-2xl font-bold group-hover:text-orange-600 transition-colors">{category.title}</h3>
                  <span className="text-xs font-bold bg-orange-50 text-orange-600 px-3 py-1 rounded-full">{category.items.length} أصناف</span>
                </div>
                <p className="text-neutral-500 font-arabic mb-6">{category.titleAr}</p>
                
                <div className="flex items-center text-orange-600 font-bold gap-2 group-hover:translate-x-[-4px] transition-all">
                  <span className="font-arabic">عرض القائمة</span>
                  <ChevronLeft size={20} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </main>

      {/* Category Modal */}
      <AnimatePresence>
        {selectedCategory && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCategory(null)}
              className="absolute inset-0 bg-neutral-900/80 backdrop-blur-md"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              className="relative w-full max-w-3xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            >
              <div className="relative h-40 sm:h-56">
                <img 
                  src={selectedCategory.image} 
                  alt={selectedCategory.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/80" />
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <h3 className="text-4xl sm:text-5xl font-bold text-white mb-2">{selectedCategory.title}</h3>
                  <p className="text-orange-400 text-xl font-arabic">{selectedCategory.titleAr}</p>
                </div>
                <button 
                  onClick={() => setSelectedCategory(null)}
                  className="absolute top-6 right-6 p-3 bg-white/20 hover:bg-white/40 text-white rounded-full backdrop-blur-md transition-all active:scale-90"
                >
                  <X size={24} />
                </button>
              </div>
              
              <div className="overflow-y-auto p-6 sm:p-8 space-y-5 flex-1 custom-scrollbar">
                {selectedCategory.items.map((item, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="flex items-center justify-between p-5 rounded-3xl bg-neutral-50 hover:bg-orange-50 transition-all group border border-neutral-100 hover:border-orange-200 shadow-sm hover:shadow-md"
                  >
                    <div className="flex-1">
                      <h4 className="font-bold text-xl mb-1">{item.name}</h4>
                      <p className="text-neutral-500 font-arabic">{item.nameAr}</p>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-left">
                        <p className="text-2xl font-bold text-orange-600">{item.price} <span className="text-sm font-arabic">د.م.</span></p>
                        {item.priceSmall && (
                          <p className="text-sm text-neutral-400 font-arabic">صغير: {item.priceSmall} د.م.</p>
                        )}
                      </div>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          openWhatsApp(item.nameAr);
                        }}
                        className="p-4 bg-green-100 text-green-600 rounded-2xl hover:bg-green-600 hover:text-white transition-all shadow-sm active:scale-90"
                        title="اطلب عبر الواتساب"
                      >
                        <MessageCircle size={24} />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
              
              <div className="p-8 bg-neutral-50 border-t border-neutral-100">
                <button 
                  onClick={() => openWhatsApp()}
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white py-5 rounded-3xl font-bold text-xl flex items-center justify-center gap-3 transition-all shadow-xl active:scale-[0.98]"
                >
                  <ShoppingCart size={24} />
                  <span className="font-arabic">طلب القائمة كاملة</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="bg-neutral-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-16">
          <div className="text-center md:text-right">
            <h2 className="text-4xl font-bold mb-8">Snack <span className="text-orange-500">Achkid</span></h2>
            <p className="text-neutral-400 font-arabic mb-10 leading-relaxed text-lg">
              نحن نفخر بتقديم أفضل الوجبات السريعة في مراكش. نستخدم أجود المكونات الطازجة لضمان مذاق رائع وجودة لا تضاهى في كل وجبة.
            </p>
            <div className="flex justify-center md:justify-start gap-5">
              <a href="#" className="w-12 h-12 bg-neutral-800 rounded-2xl flex items-center justify-center hover:bg-orange-500 transition-all hover:-translate-y-1 shadow-lg">
                <Instagram size={24} />
              </a>
              <a href="#" className="w-12 h-12 bg-neutral-800 rounded-2xl flex items-center justify-center hover:bg-orange-500 transition-all hover:-translate-y-1 shadow-lg">
                <Facebook size={24} />
              </a>
            </div>
          </div>
          
          <div className="text-center md:text-right">
            <h4 className="text-2xl font-bold mb-8 font-arabic border-b border-neutral-800 pb-4 inline-block">روابط سريعة</h4>
            <ul className="space-y-5 text-neutral-400 font-arabic text-lg">
              <li><a href="#" className="hover:text-orange-500 transition-colors">الرئيسية</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">قائمة الطعام</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">من نحن</a></li>
              <li><a href={CONTACT_INFO.glovo} target="_blank" rel="noreferrer" className="hover:text-orange-500 transition-colors flex items-center justify-center md:justify-start gap-3">
                اطلب عبر Glovo <ExternalLink size={18} />
              </a></li>
            </ul>
          </div>
          
          <div className="text-center md:text-right">
            <h4 className="text-2xl font-bold mb-8 font-arabic border-b border-neutral-800 pb-4 inline-block">اتصل بنا</h4>
            <div className="space-y-6">
              <div className="flex items-center justify-center md:justify-start gap-4 text-neutral-400 text-lg">
                <Phone size={24} className="text-orange-500" />
                <span dir="ltr" className="font-bold">{CONTACT_INFO.phone}</span>
              </div>
              <div className="flex items-center justify-center md:justify-start gap-4 text-neutral-400 text-lg">
                <MessageCircle size={24} className="text-orange-500" />
                <span className="font-arabic">واتساب: {CONTACT_INFO.phone}</span>
              </div>
              <div className="flex items-center justify-center md:justify-start gap-4 text-neutral-400 text-lg">
                <MapPin size={24} className="text-orange-500" />
                <span className="font-arabic">{CONTACT_INFO.location}</span>
              </div>
              <button className="mt-6 w-full bg-neutral-800 hover:bg-neutral-700 py-4 rounded-2xl flex items-center justify-center gap-3 transition-all shadow-lg font-arabic text-lg">
                <Navigation size={22} />
                عرض على الخريطة
              </button>
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 mt-20 pt-10 border-t border-neutral-800 text-center text-neutral-500 text-sm">
          <p>© {new Date().getFullYear()} سناك أشيد. جميع الحقوق محفوظة.</p>
        </div>
      </footer>
    </div>
  );
}
