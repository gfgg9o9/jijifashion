import React from 'react';
import { RaqiLogo } from '../common/RaqiLogo';
import { useStore } from '../../context/StoreContext';
import { ArrowRight, ShieldCheck, Scissors, Eye } from 'lucide-react';

export const AboutPage: React.FC = () => {
  const { setCurrentPage } = useStore();

  return (
    <div id="about-page" className="min-h-screen bg-[#FAF9F6] text-[#121212] pt-12 pb-24 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto space-y-16">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="inline-block mb-2">
            <RaqiLogo variant="monogram" size="lg" />
          </div>
          <span className="text-xs font-bold text-[#9E824C] uppercase tracking-[0.25em] block">
            Our Identity & Vision · Men & Women
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-[#121212] tracking-tight font-serif">
            Style is a Statement.
          </h1>
          <p className="text-base sm:text-lg text-neutral-600 font-light max-w-2xl mx-auto leading-relaxed">
            jiji Fahion was founded in Tunisia with a singular belief: what you wear—whether tailored womenswear or structured menswear—should speak with understated confidence before you say a word.
          </p>
        </div>

        {/* Hero Editorial Image */}
        <div className="relative aspect-[16/9] sm:aspect-[21/9] rounded-3xl overflow-hidden border border-[#121212]/10 shadow-xl bg-[#F4F1EA]">
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1600&q=85"
            alt="jiji Fahion Atelier and Design Studio"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#121212]/40 via-transparent to-transparent" />
        </div>

        {/* Brand Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 rounded-3xl bg-white border border-[#121212]/8 space-y-3 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-[#FAF9F6] border border-[#121212]/10 flex items-center justify-center text-[#121212]">
              <Scissors className="w-5 h-5 text-[#9E824C]" />
            </div>
            <h3 className="text-base font-bold text-[#121212] font-serif">
              Atelier Fabrics
            </h3>
            <p className="text-xs text-neutral-500 leading-relaxed">
              We source structured 280 GSM cottons, breathable linen blends, fluid ribbed knits, and durable twills designed to hold their silhouette through countless seasons.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-white border border-[#121212]/8 space-y-3 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-[#FAF9F6] border border-[#121212]/10 flex items-center justify-center text-[#121212]">
              <Eye className="w-5 h-5 text-[#9E824C]" />
            </div>
            <h3 className="text-base font-bold text-[#121212] font-serif">
              Architectural Cuts
            </h3>
            <p className="text-xs text-neutral-500 leading-relaxed">
              From tailored women&apos;s blazers and high-waist pleated trousers to men&apos;s dropped-shoulder overshirts, every pattern is graded in Tunis for effortless drape.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-white border border-[#121212]/8 space-y-3 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-[#FAF9F6] border border-[#121212]/10 flex items-center justify-center text-[#121212]">
              <ShieldCheck className="w-5 h-5 text-[#9E824C]" />
            </div>
            <h3 className="text-base font-bold text-[#121212] font-serif">
              Honest Logistics
            </h3>
            <p className="text-xs text-neutral-500 leading-relaxed">
              No hidden fees, no credit card requirements. Fast Cash on Delivery across all 24 governorates of Tunisia with simple 7-day exchanges.
            </p>
          </div>
        </div>

        {/* Vision Statement Quote */}
        <div className="p-8 sm:p-12 rounded-3xl bg-[#121212] text-white text-center space-y-4 shadow-xl">
          <p className="text-base sm:text-xl text-neutral-200 italic font-serif leading-relaxed max-w-2xl mx-auto">
            “We don&apos;t chase fast trends. We craft high-rotation wardrobe staples for women and men that feel natural at a morning meeting in Les Berges du Lac or an evening stroll in Sidi Bou Said.”
          </p>
          <span className="text-xs font-bold text-[#9E824C] uppercase tracking-widest block">
            — jiji Fahion Design Studio, Tunis
          </span>
        </div>

        {/* CTA */}
        <div className="text-center pt-4">
          <button
            onClick={() => {
              setCurrentPage('shop');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 bg-[#121212] hover:bg-black text-white font-semibold px-8 py-4 rounded-full text-xs uppercase tracking-[0.2em] shadow-md transition-all cursor-pointer"
          >
            <span>Explore Men &amp; Women Collection</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
