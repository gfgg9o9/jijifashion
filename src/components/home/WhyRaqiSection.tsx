import React from 'react';
import { ShieldCheck, Truck, RefreshCw, MessageSquare, CheckCircle2 } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const WhyRaqiSection: React.FC = () => {
  const { language } = useStore();

  const trustPillars = [
    {
      icon: <ShieldCheck className="w-5 h-5 text-[#C8B38A]" />,
      title: language === 'ar' ? 'الدفع عند الاستلام كاش' : 'Cash on Delivery Guaranteed',
      description: language === 'ar'
        ? 'خلاص كاش يد بيد عند وصول الباكو لباب دارك. تفقد قطعتك وقيس قبل الخلاص بكل ثقة.'
        : 'Pay safely in cash to the courier only upon parcel arrival at your doorstep across Tunisia. Inspect your garment before paying.'
    },
    {
      icon: <CheckCircle2 className="w-5 h-5 text-[#121212]" />,
      title: language === 'ar' ? 'مراقبة جودة صارمة' : 'Atelier Quality Inspection',
      description: language === 'ar'
        ? 'كل قطعة تمر بمراقبة دقيقة للأقمشة والخياطة والأزرار قبل التغليف والإرسال.'
        : 'Every piece undergoes individual quality check for seam tension, hardware durability, and fabric hand before dispatch.'
    },
    {
      icon: <RefreshCw className="w-5 h-5 text-[#C8B38A]" />,
      title: language === 'ar' ? 'تبديل مقاس سهل وسريع' : 'Seamless 7-Day Size Exchange',
      description: language === 'ar'
        ? 'إذا المقاس ما طاحش عليك بالضبط، الليفرور يجيك حتى لباب دارك ويبدلك في أسرع وقت.'
        : 'Transparent size exchange policy with courier home swap service anywhere in Tunisia.'
    },
    {
      icon: <Truck className="w-5 h-5 text-[#121212]" />,
      title: language === 'ar' ? 'توصيل لـ 24 ولاية' : 'Express Delivery to 24 Governorates',
      description: language === 'ar'
        ? 'توصيل سريع في 24 إلى 48 ساعة لكامل ولايات تونس مع إمكانية التتبع المباشر.'
        : 'Clear, fast delivery in 24–48 hours across Tunisia with live status tracking and phone coordination.'
    },
    {
      icon: <MessageSquare className="w-5 h-5 text-[#C8B38A]" />,
      title: language === 'ar' ? 'خدمة حرفاء مباشرة على الواتساب' : 'Personal WhatsApp Concierge',
      description: language === 'ar'
        ? 'فريقنا التونسي جاهز دائماً لمساعدتك في اختيار المقاس المناسب وأفضل تنسيق.'
        : 'Direct human sizing assistance and outfit recommendations available on WhatsApp.'
    }
  ];

  return (
    <section id="why-raqi-section" className="py-20 sm:py-28 bg-white px-4 sm:px-6 lg:px-8 border-b border-[#121212]/8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[11px] font-semibold text-neutral-400 uppercase tracking-[0.25em]">
            {language === 'ar' ? 'الثقة والضمان' : 'The jiji Fahion Commitment'}
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#121212] font-serif tracking-tight mt-1">
            {language === 'ar' ? 'لماذا تختار جيجي فاشن؟' : 'Why jiji Fahion?'}
          </h2>
          <p className="text-sm text-neutral-500 mt-2.5 leading-relaxed">
            {language === 'ar'
              ? 'بنينا كل مرحلة من تجربة الشراء لنضمن لك راحة البال التامة، من اختيار المقاس حتى استلام طردك في تونس.'
              : 'Elegance without friction. We engineered every touchpoint—from sizing advice to Cash on Delivery—around effortless peace of mind.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trustPillars.slice(0, 3).map((pillar, idx) => (
            <div
              key={idx}
              className="p-7 rounded-2xl bg-[#FAF9F6] border border-[#121212]/8 hover:border-[#121212]/25 transition-all duration-300 space-y-3"
            >
              <div className="w-10 h-10 rounded-full bg-white border border-[#121212]/10 flex items-center justify-center shadow-2xs">
                {pillar.icon}
              </div>
              <h3 className="text-sm font-bold text-[#121212] font-serif pt-1">
                {pillar.title}
              </h3>
              <p className="text-xs text-neutral-500 leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}

          {/* Bottom 2 Pillars */}
          {trustPillars.slice(3, 5).map((pillar, idx) => (
            <div
              key={idx + 3}
              className="p-7 rounded-2xl bg-[#FAF9F6] border border-[#121212]/8 hover:border-[#121212]/25 transition-all duration-300 space-y-3"
            >
              <div className="w-10 h-10 rounded-full bg-white border border-[#121212]/10 flex items-center justify-center shadow-2xs">
                {pillar.icon}
              </div>
              <h3 className="text-sm font-bold text-[#121212] font-serif pt-1">
                {pillar.title}
              </h3>
              <p className="text-xs text-neutral-500 leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
