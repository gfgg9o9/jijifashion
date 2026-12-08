import React, { useState } from 'react';
import { ChevronDown, HelpCircle, MessageCircle } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const FaqPage: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { language } = useStore();

  const faqs = [
    {
      q: 'How does Cash on Delivery (Paiement à la livraison) work?',
      a: 'With Cash on Delivery, you do not enter any credit card or bank credentials online. You place your order with your address and phone number. Our team calls you to confirm, and when the courier arrives at your door, you hand them the exact amount in Tunisian Dinars (TND).'
    },
    {
      q: 'How long does delivery take across Tunisia?',
      a: 'Orders to Grand Tunis and coastal governorates (Nabeul, Sousse, Monastir, Sfax, Bizerte) typically arrive within 24 to 48 hours. Orders to interior governorates (Kairouan, Gafsa, Gabès, Medenine, etc.) arrive within 48 to 72 hours.'
    },
    {
      q: 'What if the size does not fit me when I try it on?',
      a: 'We offer a straightforward 7-day size exchange guarantee. Simply send a WhatsApp message with your order number and the size you need. We prepare the replacement and our courier handles the swap right at your doorstep.'
    },
    {
      q: 'How do I know which size to choose?',
      a: 'We provide an interactive "FIND MY SIZE" calculator on every product page and on our Size Guide page. Simply enter your height in cm and weight in kg, and our tailored pattern algorithm will give you the recommended size for men and women. You can also message us directly on WhatsApp for personalized fit advice.'
    },
    {
      q: 'Are the products really checked for quality before shipping?',
      a: 'Yes, 100%. Every single piece is inspected by hand for clean stitching, secure buttons, zip functionality, and fabric consistency before being packed into our signature dust bag.'
    },
    {
      q: 'Can I cancel or modify my order after submitting?',
      a: 'Yes. When our customer support team calls you for phone confirmation, you can modify sizes, colors, add items, or cancel without any penalty.'
    }
  ];

  return (
    <div id="faq-page" className="min-h-screen bg-[#FAF9F6] text-[#121212] pt-10 pb-24 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-3xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-3">
          <span className="text-xs font-bold text-[#9E824C] uppercase tracking-[0.25em] block">
            {language === 'ar' ? 'الإجابات والمساعدة' : 'Answers & Assistance'}
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#121212] tracking-tight font-serif">
            {language === 'ar' ? 'الأسئلة الشائعة' : 'Frequently Asked Questions'}
          </h1>
          <p className="text-xs sm:text-sm text-neutral-600 max-w-lg mx-auto">
            {language === 'ar'
              ? 'كل التفاصيل حول الطلب، الدفع عند الاستلام، التوصيل السريع في تونس والتبديل.'
              : 'Everything you need to know about placing orders, COD in Tunisia, shipping, and exchanges.'}
          </p>
        </div>

        {/* Accordion FAQ List */}
        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-white border border-[#121212]/10 overflow-hidden transition-colors shadow-2xs"
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full p-5 text-start flex items-center justify-between gap-4 font-semibold text-[#121212] text-xs sm:text-sm cursor-pointer"
              >
                <span className="font-serif text-sm sm:text-base">{faq.q}</span>
                <ChevronDown
                  className={`w-4 h-4 text-neutral-400 shrink-0 transition-transform ${
                    openIndex === idx ? 'rotate-180 text-[#9E824C]' : ''
                  }`}
                />
              </button>

              {openIndex === idx && (
                <div className="px-5 pb-5 text-xs text-neutral-600 leading-relaxed border-t border-[#121212]/6 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Still have questions card */}
        <div className="p-8 rounded-3xl bg-[#121212] text-white text-center space-y-4 shadow-xl">
          <HelpCircle className="w-8 h-8 text-[#C8B38A] mx-auto" />
          <h3 className="text-base font-bold text-white font-serif uppercase tracking-wider">
            Still Have Questions?
          </h3>
          <p className="text-xs text-neutral-400 max-w-sm mx-auto leading-relaxed">
            Our stylist and support team in Tunis is ready to answer any sizing, fabric, or order question.
          </p>
          <a
            href="https://wa.me/21655123456?text=Bonjour%20jiji%20Fahion,%20j’ai%20une%20question."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-6 py-3 rounded-full text-xs uppercase tracking-wider transition-all shadow-lg"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Chat on WhatsApp (+216 55 123 456)</span>
          </a>
        </div>
      </div>
    </div>
  );
};
