import React from 'react';
import { Truck, ShieldCheck } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const AnnouncementBar: React.FC = () => {
  const { t, language } = useStore();

  return (
    <div
      id="announcement-bar"
      className="bg-[#121212] border-b border-white/8 text-neutral-300 text-xs py-2 px-4 select-none relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="hidden sm:flex items-center gap-2 text-neutral-400">
          <Truck className="w-3.5 h-3.5 text-[#C8B38A]" />
          <span className="tracking-wide text-[11px]">{t('deliveryTimeEstimate')}</span>
        </div>

        <div className="flex-1 sm:flex-initial text-center flex items-center justify-center gap-2 font-medium text-neutral-200">
          <span className="text-xs sm:text-sm font-serif tracking-wide">
            {t('announcementText')}
          </span>
        </div>

        <div className="hidden lg:flex items-center gap-3 text-neutral-400 text-[11px]">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#C8B38A]" />
            <span>{t('badgeCod')}</span>
          </span>
          <span className="text-neutral-600">·</span>
          <span>{language === 'ar' ? 'العملة: د.ت (دينار تونسي)' : 'Currency: TND (DT)'}</span>
        </div>
      </div>
    </div>
  );
};
