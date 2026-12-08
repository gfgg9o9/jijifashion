import React from 'react';
import { Instagram } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import lookWomenImg from '../../assets/images/look_women_editorial_1796304167566.jpg';
import womenKnitDressImg from '../../assets/images/women_knit_dress_1796304164996.jpg';

export const UgcInstagramSection: React.FC = () => {
  const { navigateToProduct, products, language } = useStore();

  const looks = [
    {
      id: 'look-1',
      image: lookWomenImg,
      user: '@sarra.m',
      city: 'Les Berges du Lac',
      tag: 'Tailored Linen Blazer',
      productSlug: 'jiji-women-tailored-linen-blazer',
      quote: '“Le lin et la coupe tombent parfaitement. Mon indispensable.”'
    },
    {
      id: 'look-2',
      image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=85',
      user: '@youssef.b',
      city: 'La Marsa',
      tag: 'jiji Fahion Essential Overshirt',
      productSlug: 'raqi-essential-overshirt',
      quote: '“Fit is razor sharp. Best piece in my closet.”'
    },
    {
      id: 'look-3',
      image: womenKnitDressImg,
      user: '@ines.k',
      city: 'Sousse',
      tag: 'Ribbed Knit Midi Dress',
      productSlug: 'jiji-women-ribbed-knit-midi-dress',
      quote: '“Maille épaisse de très haute qualité, coupe ultra élégante.”'
    },
    {
      id: 'look-4',
      image: 'https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=800&q=85',
      user: '@sami.gh',
      city: 'Sfax',
      tag: 'Harrington Zip Jacket',
      productSlug: 'raqi-structured-harrington-jacket',
      quote: '“Livré en 24h chrono avec paiement à la livraison.”'
    }
  ];

  return (
    <section id="ugc-instagram-section" className="py-20 sm:py-28 bg-[#FAF9F6] px-4 sm:px-6 lg:px-8 border-b border-[#121212]/8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-neutral-400 uppercase tracking-[0.25em]">
              <Instagram className="w-4 h-4 text-[#9E824C]" />
              <span>{language === 'ar' ? 'إطلالات الحرفاء' : 'Community Lookbook'}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#121212] font-serif tracking-tight mt-1">
              #jijiFahion
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 mt-1.5">
              {language === 'ar'
                ? 'إطلالات حقيقية ملتقطة من حرفائنا في مختلف مدن تونس. تاغ @jijifahion.tn لتظهر معنا.'
                : 'Captured by customers across Tunisia. Tag @jijifahion.tn on Instagram to be featured.'}
            </p>
          </div>

          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white border border-[#121212]/10 hover:border-black text-[#121212] text-xs font-semibold px-4 py-2.5 rounded-full transition-all self-start sm:self-auto shadow-2xs"
          >
            <Instagram className="w-3.5 h-3.5 text-[#9E824C]" />
            <span>@jijifahion.tn</span>
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {looks.map(look => {
            const matchedProduct = products.find(p => p.slug === look.productSlug) || products[0];

            return (
              <div
                key={look.id}
                onClick={() => navigateToProduct(matchedProduct)}
                className="group relative rounded-xl overflow-hidden bg-white border border-[#121212]/8 hover:border-[#121212]/30 transition-all duration-300 cursor-pointer shadow-xs"
              >
                <div className="aspect-[4/5] overflow-hidden bg-[#F4F1EA]">
                  <img
                    src={look.image}
                    alt={look.tag}
                    className="w-full h-full object-cover object-center group-hover:scale-104 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                </div>

                <div className="p-4 space-y-1.5 bg-white">
                  <div className="flex items-center justify-between text-[11px] text-neutral-400">
                    <span className="font-semibold text-[#121212]">{look.user}</span>
                    <span>{look.city}</span>
                  </div>
                  <p className="text-xs text-neutral-600 italic font-serif">
                    {look.quote}
                  </p>
                  <div className="pt-2 border-t border-[#121212]/6 flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-[#121212] line-clamp-1">{look.tag}</span>
                    <span className="text-[#9E824C] font-semibold shrink-0">View Piece</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
