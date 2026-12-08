import React, { useState } from 'react';
import { Phone, Mail, MapPin, MessageCircle, Send, CheckCircle2 } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const ContactPage: React.FC = () => {
  const { showToast, language } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      showToast('Please fill in your name and message.', 'error');
      return;
    }
    setIsSent(true);
    showToast('Your message has been received. Our team will contact you shortly.', 'success');
  };

  return (
    <div id="contact-page" className="min-h-screen bg-[#FAF9F6] text-[#121212] pt-10 pb-24 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-5xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-3">
          <span className="text-xs font-bold text-[#9E824C] uppercase tracking-[0.25em] block">
            {language === 'ar' ? 'تواصل معنا' : 'Get In Touch'}
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#121212] tracking-tight font-serif">
            Contact jiji Fahion
          </h1>
          <p className="text-xs sm:text-sm text-neutral-600 max-w-lg mx-auto">
            {language === 'ar'
              ? 'سواء كنت تحتاج مساعدة في اختيار المقاس أو تحديث طلبك، فريقنا بتونس في خدمتك.'
              : 'Whether you need sizing advice, order updates, or styling suggestions, we are here to assist you.'}
          </p>
        </div>

        {/* Contact Info & Form Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Contact Details (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#121212]/10 space-y-5 shadow-xs">
              <h3 className="text-sm font-bold text-[#121212] font-serif uppercase tracking-wider pb-3 border-b border-[#121212]/8">
                Direct Channels
              </h3>

              <div className="space-y-3.5 text-xs">
                {/* WhatsApp */}
                <a
                  href="https://wa.me/21655123456"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 p-3.5 rounded-xl bg-[#FAF9F6] border border-[#121212]/8 hover:border-emerald-600/50 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[#121212] font-bold block">WhatsApp Support (Fastest)</span>
                    <span className="text-neutral-500 font-mono">+216 55 123 456</span>
                  </div>
                </a>

                {/* Phone */}
                <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-[#FAF9F6] border border-[#121212]/8">
                  <div className="w-10 h-10 rounded-xl bg-white border border-[#121212]/10 text-[#9E824C] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[#121212] font-bold block">Customer Hotline</span>
                    <span className="text-neutral-500 font-mono">+216 71 890 123 (9 AM - 9 PM)</span>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-[#FAF9F6] border border-[#121212]/8">
                  <div className="w-10 h-10 rounded-xl bg-white border border-[#121212]/10 text-[#9E824C] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[#121212] font-bold block">Email Inquiries</span>
                    <span className="text-neutral-500">contact@jijifahion.tn</span>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-[#FAF9F6] border border-[#121212]/8">
                  <div className="w-10 h-10 rounded-xl bg-white border border-[#121212]/10 text-[#9E824C] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[#121212] font-bold block">Brand Studio HQ</span>
                    <span className="text-neutral-500">Les Berges du Lac II, Tunis, Tunisia</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Message Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#121212]/10 space-y-6 shadow-xs">
              <h3 className="text-sm font-bold text-[#121212] font-serif uppercase tracking-wider pb-3 border-b border-[#121212]/8">
                Send Us a Message
              </h3>

              {isSent ? (
                <div className="py-12 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="text-base font-bold text-[#121212] font-serif">Message Sent Successfully!</h4>
                  <p className="text-xs text-neutral-500 max-w-xs mx-auto">
                    Thank you. A jiji Fahion style concierge will reach back out to you within 2 hours.
                  </p>
                  <button
                    onClick={() => {
                      setIsSent(false);
                      setName('');
                      setEmail('');
                      setPhone('');
                      setMessage('');
                    }}
                    className="mt-4 bg-[#FAF9F6] border border-[#121212]/15 text-[#121212] px-5 py-2.5 rounded-xl text-xs font-semibold hover:border-[#121212] cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-neutral-700 block mb-1">Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="Your name"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        className="w-full bg-[#FAF9F6] border border-[#121212]/12 rounded-xl px-3.5 py-2.5 text-xs text-[#121212] focus:outline-none focus:border-[#9E824C]"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-neutral-700 block mb-1">Phone (or WhatsApp)</label>
                      <input
                        type="tel"
                        placeholder="e.g. +216 55 123 456"
                        value={phone}
                        onChange={e => setPhone(e.target.value)}
                        className="w-full bg-[#FAF9F6] border border-[#121212]/12 rounded-xl px-3.5 py-2.5 text-xs text-[#121212] focus:outline-none focus:border-[#9E824C] font-mono"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-neutral-700 block mb-1">Email Address</label>
                    <input
                      type="email"
                      placeholder="name@domain.com"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      className="w-full bg-[#FAF9F6] border border-[#121212]/12 rounded-xl px-3.5 py-2.5 text-xs text-[#121212] focus:outline-none focus:border-[#9E824C]"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-neutral-700 block mb-1">How can we assist you? *</label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Size consultation, order modification, product availability..."
                      value={message}
                      onChange={e => setMessage(e.target.value)}
                      className="w-full bg-[#FAF9F6] border border-[#121212]/12 rounded-xl px-3.5 py-2.5 text-xs text-[#121212] focus:outline-none focus:border-[#9E824C]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#121212] hover:bg-black text-white font-semibold py-3.5 px-6 rounded-xl text-xs uppercase tracking-[0.18em] transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Inquiry</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
