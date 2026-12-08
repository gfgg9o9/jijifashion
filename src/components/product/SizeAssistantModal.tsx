import React, { useState, useMemo, useEffect } from 'react';
import { useStore } from '../../context/StoreContext';
import { X, Sparkles, Ruler, CheckCircle2, ShoppingBag, MessageSquare, ShieldCheck } from 'lucide-react';
import { Size, Product } from '../../types';

interface SizeAssistantModalProps {
  onSelectSize?: (size: Size) => void;
}

export const SizeAssistantModal: React.FC<SizeAssistantModalProps> = ({ onSelectSize }) => {
  const {
    sizeAssistantProduct,
    setSizeAssistantProduct,
    setAppliedRecommendedSize,
    products,
    selectedProduct,
    showToast,
    addToCart
  } = useStore();

  // Active product being evaluated
  const currentProduct: Product | undefined = sizeAssistantProduct || selectedProduct || products[0];

  const [fitGender, setFitGender] = useState<'women' | 'men'>(
    currentProduct?.gender === 'women' ? 'women' : 'men'
  );
  const [height, setHeight] = useState<number>(currentProduct?.gender === 'women' ? 168 : 178);
  const [weight, setWeight] = useState<number>(currentProduct?.gender === 'women' ? 60 : 75);
  const [fitPreference, setFitPreference] = useState<'Slim' | 'Regular' | 'Oversized'>('Regular');
  const [bodyType, setBodyType] = useState<'Lean' | 'Average' | 'Athletic / Broad'>('Average');
  const [activeProductId, setActiveProductId] = useState<string>(currentProduct?.id || '');

  // Keep active product and gender profile in sync if modal product changes
  useEffect(() => {
    if (sizeAssistantProduct?.id) {
      setActiveProductId(sizeAssistantProduct.id);
      const nextGender = sizeAssistantProduct.gender === 'women' ? 'women' : 'men';
      setFitGender(nextGender);
      setHeight(nextGender === 'women' ? 168 : 178);
      setWeight(nextGender === 'women' ? 60 : 75);
    }
  }, [sizeAssistantProduct]);

  const targetProduct = products.find(p => p.id === activeProductId) || currentProduct;

  const handleFitGenderSwitch = (nextGender: 'women' | 'men') => {
    setFitGender(nextGender);
    if (nextGender === 'women' && height === 178 && weight === 75) {
      setHeight(168);
      setWeight(60);
    } else if (nextGender === 'men' && height === 168 && weight === 60) {
      setHeight(178);
      setWeight(75);
    }
  };

  // Apparel Industry Standard Sizing Algorithm (runs unconditionally before early return)
  const recommendation = useMemo(() => {
    const heightMeters = height / 100;
    const bmi = weight / (heightMeters * heightMeters);
    const category = targetProduct?.category || 'Overshirts';
    const isWomen = fitGender === 'women';

    let estimatedChest = isWomen
      ? 62 + weight * 0.41 + height * 0.04
      : 70 + weight * 0.38 + height * 0.05;
    if (bodyType === 'Athletic / Broad') estimatedChest += isWomen ? 3 : 4;
    if (bodyType === 'Lean') estimatedChest -= 3;

    let estimatedWaist = isWomen
      ? 48 + weight * 0.42 - height * 0.03
      : 60 + weight * 0.42 - height * 0.04;
    if (bodyType === 'Athletic / Broad') estimatedWaist -= 2;

    const estimatedHips = Math.round(70 + weight * 0.46 - height * 0.02 + (bodyType === 'Athletic / Broad' ? 2 : 0));

    let baseSize: Size = 'M';

    if (isWomen) {
      if (category === 'Pants' || category === 'Dresses & Sets') {
        if (estimatedWaist < 67 && estimatedHips < 93) baseSize = 'S';
        else if (estimatedWaist < 73 && estimatedHips < 99) baseSize = 'M';
        else if (estimatedWaist < 80 && estimatedHips < 106) baseSize = 'L';
        else if (estimatedWaist < 88 && estimatedHips < 114) baseSize = 'XL';
        else baseSize = 'XXL';
      } else {
        if (height < 164) {
          if (weight < 56) baseSize = 'S';
          else if (weight < 64) baseSize = 'M';
          else if (weight < 74) baseSize = 'L';
          else if (weight < 84) baseSize = 'XL';
          else baseSize = 'XXL';
        } else if (height <= 174) {
          if (weight < 59) baseSize = 'S';
          else if (weight < 68) baseSize = 'M';
          else if (weight < 78) baseSize = 'L';
          else if (weight < 88) baseSize = 'XL';
          else baseSize = 'XXL';
        } else {
          if (weight < 63) baseSize = 'M';
          else if (weight < 74) baseSize = 'L';
          else if (weight < 86) baseSize = 'XL';
          else baseSize = 'XXL';
        }
      }
    } else {
      if (category === 'Pants') {
        if (estimatedWaist < 78) baseSize = 'S';
        else if (estimatedWaist < 84) baseSize = 'M';
        else if (estimatedWaist < 91) baseSize = 'L';
        else if (estimatedWaist < 98) baseSize = 'XL';
        else baseSize = 'XXL';
      } else {
        if (height < 172) {
          if (weight < 64) baseSize = 'S';
          else if (weight < 74) baseSize = 'M';
          else if (weight < 85) baseSize = 'L';
          else if (weight < 96) baseSize = 'XL';
          else baseSize = 'XXL';
        } else if (height <= 183) {
          if (weight < 67) baseSize = 'S';
          else if (weight < 78) baseSize = 'M';
          else if (weight < 89) baseSize = 'L';
          else if (weight < 100) baseSize = 'XL';
          else baseSize = 'XXL';
        } else {
          if (weight < 72) baseSize = 'M';
          else if (weight < 84) baseSize = 'L';
          else if (weight < 98) baseSize = 'XL';
          else baseSize = 'XXL';
        }
      }
    }

    const sizeHierarchy: Size[] = ['S', 'M', 'L', 'XL', 'XXL'];
    let sizeIndex = sizeHierarchy.indexOf(baseSize);

    if (fitPreference === 'Slim' && sizeIndex > 0) {
      sizeIndex -= 1;
    } else if (fitPreference === 'Oversized' && sizeIndex < sizeHierarchy.length - 1) {
      sizeIndex += 1;
    }

    const availableSizes = targetProduct?.sizes?.length ? targetProduct.sizes : sizeHierarchy;
    let recommendedSize = sizeHierarchy[sizeIndex];
    if (!availableSizes.includes(recommendedSize)) {
      recommendedSize = availableSizes[Math.min(sizeIndex, availableSizes.length - 1)] || availableSizes[0];
    }

    let alternativeSize: Size | null = null;
    let alternativeNote = '';
    if (fitPreference === 'Regular') {
      if (sizeIndex > 0 && bmi < (isWomen ? 20.5 : 22)) {
        const candidate = sizeHierarchy[sizeIndex - 1];
        if (availableSizes.includes(candidate)) {
          alternativeSize = candidate;
          alternativeNote = `Size ${candidate} for a closer sculpted fit.`;
        }
      } else if (sizeIndex < sizeHierarchy.length - 1 && bmi > (isWomen ? 23.5 : 24.5)) {
        const candidate = sizeHierarchy[sizeIndex + 1];
        if (availableSizes.includes(candidate)) {
          alternativeSize = candidate;
          alternativeNote = `Size ${candidate} for extra relaxed drape.`;
        }
      }
    }

    let rationale = '';
    if (category === 'Blazers & Coats') {
      rationale = fitPreference === 'Oversized'
        ? `Size ${recommendedSize} ensures structured shoulder poise with generous room to layer cleanly over knitwear or silk tops.`
        : `Size ${recommendedSize} follows your ${Math.round(estimatedChest)} cm ${isWomen ? 'bust' : 'chest'} contour for a sharp, tailored blazer silhouette.`;
    } else if (category === 'Dresses & Sets') {
      rationale = `Size ${recommendedSize} balances your estimated ${Math.round(estimatedWaist)} cm waist and ${estimatedHips} cm hip line for fluid movement without pulling.`;
    } else if (category === 'Overshirts') {
      rationale = fitPreference === 'Oversized'
        ? `Size ${recommendedSize} provides an intentional dropped shoulder with ample chest room (+14 cm ease) for layering over hoodies or knits.`
        : `Size ${recommendedSize} guarantees clean shoulder seam alignment with comfortable chest ease tailored for layering over tees.`;
    } else if (category === 'T-Shirts') {
      rationale = fitPreference === 'Oversized'
        ? `Size ${recommendedSize} highlights the heavyweight 280 GSM cotton drape with a relaxed silhouette.`
        : `Size ${recommendedSize} maintains the structured boxy cut with balanced shoulder width.`;
    } else if (category === 'Pants') {
      rationale = isWomen
        ? `Size ${recommendedSize} aligns with your estimated ${Math.round(estimatedWaist)} cm high-waist and ${estimatedHips} cm hip line for an elongated wide-leg drape.`
        : `Size ${recommendedSize} aligns with your estimated ${Math.round(estimatedWaist)} cm waistline, ensuring comfortable fit and clean ankle break.`;
    } else {
      rationale = `Based on your ${height} cm height and ${weight} kg frame, size ${recommendedSize} provides an optimal anatomical fit.`;
    }

    let matchPercentage = 98;
    if (fitPreference === 'Oversized' && (baseSize === 'XXL' || baseSize === 'S')) {
      matchPercentage = 95;
    }

    return {
      size: recommendedSize,
      estimatedChest: Math.round(estimatedChest),
      estimatedWaist: Math.round(estimatedWaist),
      estimatedHips,
      rationale,
      matchPercentage,
      alternativeSize,
      alternativeNote
    };
  }, [height, weight, fitPreference, bodyType, targetProduct, fitGender]);

  if (!sizeAssistantProduct || !targetProduct) return null;

  const heightPresets = fitGender === 'women' ? [158, 164, 168, 174, 180] : [165, 172, 178, 184, 190];
  const weightPresets = fitGender === 'women' ? [52, 58, 64, 72, 82] : [60, 70, 75, 82, 92];

  const handleApplySize = (targetSize: Size) => {
    setAppliedRecommendedSize({ productId: targetProduct.id, size: targetSize });
    if (onSelectSize) {
      onSelectSize(targetSize);
    }
    showToast(`Recommended Size ${targetSize} selected for ${targetProduct.name}`, 'success');
    setSizeAssistantProduct(null);
  };

  const handleDirectAddToCart = (targetSize: Size) => {
    const defaultColor = targetProduct.colors?.[0]?.name || 'Black';
    addToCart(targetProduct, defaultColor, targetSize, 1, true);
    setSizeAssistantProduct(null);
    showToast(`Added ${targetProduct.name} (Size ${targetSize}) to Bag`, 'success');
  };

  return (
    <div
      id="size-assistant-modal-backdrop"
      className="fixed inset-0 z-50 bg-[#121212]/75 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 overflow-y-auto animate-in fade-in duration-200 font-sans"
      onClick={() => setSizeAssistantProduct(null)}
    >
      <div
        id="size-assistant-modal-card"
        className="w-full max-w-2xl bg-white border border-[#121212]/10 rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 text-[#121212] my-6"
        onClick={e => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-5 sm:p-6 bg-[#FAF9F6] border-b border-[#121212]/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#121212] flex items-center justify-center text-white shrink-0 shadow-sm">
              <Ruler className="w-5 h-5 text-[#9E824C]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] bg-[#121212] text-white font-bold px-2 py-0.5 rounded-sm uppercase tracking-wider">
                  Smart Size Engine
                </span>
                <span className="text-[10px] text-[#9E824C] font-bold uppercase tracking-wider">
                  {recommendation.matchPercentage}% Accuracy
                </span>
              </div>
              <h3 className="text-lg font-bold tracking-tight text-[#121212] font-serif mt-0.5">
                Precision Size Recommendation
              </h3>
            </div>
          </div>
          <button
            id="close-size-assistant-btn"
            onClick={() => setSizeAssistantProduct(null)}
            className="text-[#121212]/60 hover:text-[#121212] p-2 rounded-full hover:bg-black/5 transition-colors cursor-pointer"
            aria-label="Close Size Recommendation Tool"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          {/* Selected Product Summary Card */}
          <div className="p-3.5 bg-[#FAF9F6] rounded-2xl border border-[#121212]/10 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img
                src={targetProduct.images?.front || 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=300&q=80'}
                alt={targetProduct.name}
                referrerPolicy="no-referrer"
                className="w-14 h-18 object-cover rounded-xl border border-black/10 shrink-0 bg-white"
              />
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-500">
                  {targetProduct.gender === 'women' ? 'Women' : targetProduct.gender === 'unisex' ? 'Unisex' : 'Men'} · {targetProduct.category}
                </span>
                <h4 className="text-sm font-bold text-[#121212] font-serif line-clamp-1">
                  {targetProduct.name}
                </h4>
                <div className="flex items-center gap-2 mt-1 text-xs text-neutral-600">
                  <span className="font-mono font-bold text-[#121212]">{targetProduct.price} DT</span>
                  <span>·</span>
                  <span>Model: {targetProduct.fitInfo?.modelWearing || 'L'}</span>
                </div>
              </div>
            </div>

            {products.length > 1 && (
              <div className="hidden sm:block">
                <select
                  id="size-tool-product-select"
                  value={activeProductId}
                  onChange={e => {
                    const nextId = e.target.value;
                    setActiveProductId(nextId);
                    const found = products.find(p => p.id === nextId);
                    if (found) {
                      handleFitGenderSwitch(found.gender === 'women' ? 'women' : 'men');
                    }
                  }}
                  className="text-xs bg-white border border-[#121212]/15 rounded-xl px-3 py-2 font-semibold focus:outline-none focus:border-[#121212] cursor-pointer shadow-2xs max-w-[200px]"
                >
                  {products.map(p => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.price} DT)
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* Fit Profile Toggle: Women vs Men */}
          <div className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-[#FAF9F6] border border-[#121212]/10">
            <span className="text-xs font-bold uppercase tracking-wider text-[#121212]">
              Tailoring Profile
            </span>
            <div className="inline-flex rounded-xl bg-white p-1 border border-[#121212]/10">
              {(['women', 'men'] as const).map(g => (
                <button
                  key={g}
                  type="button"
                  onClick={() => handleFitGenderSwitch(g)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    fitGender === g
                      ? 'bg-[#121212] text-white shadow-xs'
                      : 'text-neutral-500 hover:text-[#121212]'
                  }`}
                >
                  {g === 'women' ? 'Women Fit' : 'Men Fit'}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Inputs Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Height Input */}
            <div className="p-4 bg-white rounded-2xl border border-[#121212]/10 space-y-3 shadow-2xs">
              <div className="flex items-center justify-between">
                <label htmlFor="input-height-number" className="text-xs font-bold uppercase tracking-wider text-[#121212]">
                  1. Your Height
                </label>
                <div className="flex items-center gap-1">
                  <input
                    id="input-height-number"
                    type="number"
                    min="140"
                    max="220"
                    value={height}
                    onChange={e => {
                      const val = Number(e.target.value);
                      if (val >= 140 && val <= 220) setHeight(val);
                    }}
                    className="w-16 text-right font-mono font-bold text-sm text-[#121212] bg-[#FAF9F6] border border-[#121212]/15 rounded-lg px-2 py-1 focus:outline-none focus:border-[#9E824C]"
                  />
                  <span className="text-xs font-bold text-neutral-500">cm</span>
                </div>
              </div>

              <input
                id="height-slider-control"
                type="range"
                min="145"
                max="210"
                step="1"
                value={height}
                onChange={e => setHeight(Number(e.target.value))}
                className="w-full h-2 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-[#9E824C]"
              />

              <div className="flex items-center justify-between gap-1 pt-1">
                {heightPresets.map(h => (
                  <button
                    key={h}
                    type="button"
                    onClick={() => setHeight(h)}
                    className={`text-[10px] font-bold px-2 py-1 rounded-md transition-colors cursor-pointer ${
                      height === h
                        ? 'bg-[#121212] text-white'
                        : 'bg-[#FAF9F6] text-neutral-600 hover:bg-neutral-200'
                    }`}
                  >
                    {h} cm
                  </button>
                ))}
              </div>
            </div>

            {/* Weight Input */}
            <div className="p-4 bg-white rounded-2xl border border-[#121212]/10 space-y-3 shadow-2xs">
              <div className="flex items-center justify-between">
                <label htmlFor="input-weight-number" className="text-xs font-bold uppercase tracking-wider text-[#121212]">
                  2. Your Weight
                </label>
                <div className="flex items-center gap-1">
                  <input
                    id="input-weight-number"
                    type="number"
                    min="42"
                    max="140"
                    value={weight}
                    onChange={e => {
                      const val = Number(e.target.value);
                      if (val >= 42 && val <= 140) setWeight(val);
                    }}
                    className="w-16 text-right font-mono font-bold text-sm text-[#121212] bg-[#FAF9F6] border border-[#121212]/15 rounded-lg px-2 py-1 focus:outline-none focus:border-[#9E824C]"
                  />
                  <span className="text-xs font-bold text-neutral-500">kg</span>
                </div>
              </div>

              <input
                id="weight-slider-control"
                type="range"
                min="44"
                max="125"
                step="1"
                value={weight}
                onChange={e => setWeight(Number(e.target.value))}
                className="w-full h-2 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-[#9E824C]"
              />

              <div className="flex items-center justify-between gap-1 pt-1">
                {weightPresets.map(w => (
                  <button
                    key={w}
                    type="button"
                    onClick={() => setWeight(w)}
                    className={`text-[10px] font-bold px-2 py-1 rounded-md transition-colors cursor-pointer ${
                      weight === w
                        ? 'bg-[#121212] text-white'
                        : 'bg-[#FAF9F6] text-neutral-600 hover:bg-neutral-200'
                    }`}
                  >
                    {w} kg
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Desired Fit Selector */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#121212]">
                3. Desired Fit &amp; Drape
              </span>
              <span className="text-[11px] text-neutral-500 font-medium">How you like to wear your clothes</span>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {[
                {
                  id: 'Slim',
                  title: 'Tailored Fit',
                  desc: 'Closer to the body with contoured shaping.'
                },
                {
                  id: 'Regular',
                  title: 'Regular Fit',
                  desc: 'Standard European cut; balanced comfort & drape.'
                },
                {
                  id: 'Oversized',
                  title: 'Relaxed',
                  desc: 'Fluid silhouette with generous layering room.'
                }
              ].map(fit => (
                <button
                  key={fit.id}
                  type="button"
                  id={`fit-option-${fit.id.toLowerCase()}`}
                  onClick={() => setFitPreference(fit.id as 'Slim' | 'Regular' | 'Oversized')}
                  className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                    fitPreference === fit.id
                      ? 'bg-[#121212] text-white border-[#121212] shadow-md ring-1 ring-[#9E824C]'
                      : 'bg-white text-[#121212] border-[#121212]/10 hover:border-[#121212]/40'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold uppercase tracking-wider">{fit.title}</span>
                    {fitPreference === fit.id && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#9E824C]" />
                    )}
                  </div>
                  <p className={`text-[10px] leading-relaxed ${fitPreference === fit.id ? 'text-neutral-300' : 'text-neutral-500'}`}>
                    {fit.desc}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Optional Build Selection */}
          <div className="flex items-center justify-between pt-1 text-xs flex-wrap gap-2">
            <span className="font-bold text-neutral-600">Frame Build:</span>
            <div className="flex gap-2">
              {(['Lean', 'Average', 'Athletic / Broad'] as const).map(bt => (
                <button
                  key={bt}
                  type="button"
                  onClick={() => setBodyType(bt)}
                  className={`text-[11px] font-bold px-3 py-1 rounded-full border transition-colors cursor-pointer ${
                    bodyType === bt
                      ? 'bg-[#9E824C] text-white border-[#9E824C]'
                      : 'bg-[#FAF9F6] text-neutral-700 border-neutral-300 hover:border-black'
                  }`}
                >
                  {bt}
                </button>
              ))}
            </div>
          </div>

          {/* RECOMMENDATION RESULT SHOWCASE */}
          <div className="p-5 rounded-3xl bg-[#121212] text-white space-y-4 shadow-xl relative overflow-hidden">
            <div className="absolute right-4 bottom-2 text-8xl font-black text-white/[0.04] select-none pointer-events-none font-serif">
              {recommendation.size}
            </div>

            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#9E824C]" />
                <span className="text-xs font-bold uppercase tracking-widest text-[#9E824C]">
                  Official Size Recommendation
                </span>
              </div>
              <span className="text-[10px] font-mono uppercase text-neutral-300 bg-white/10 px-2.5 py-0.5 rounded-full">
                {height} cm · {weight} kg · {fitPreference}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <div className="text-[11px] uppercase tracking-wider text-neutral-400 font-bold mb-0.5">
                  Best Fit for You:
                </div>
                <div className="text-4xl sm:text-5xl font-bold tracking-tight uppercase font-serif text-white flex items-baseline gap-3 flex-wrap">
                  SIZE {recommendation.size}
                  <span className="text-xs font-normal text-neutral-400 font-sans">
                    ({fitGender === 'women' ? 'Standard EU Womenswear' : 'Standard EU Menswear'})
                  </span>
                </div>
              </div>

              <div className="bg-white/10 p-3 rounded-2xl border border-white/10 text-right shrink-0">
                <div className="text-[10px] text-neutral-400 uppercase font-bold">
                  {fitGender === 'women' ? 'Est. Bust / Hips' : 'Estimated Chest'}
                </div>
                <div className="text-base font-bold font-mono text-white">
                  {fitGender === 'women'
                    ? `${recommendation.estimatedChest} / ${recommendation.estimatedHips} cm`
                    : `${recommendation.estimatedChest} cm`}
                </div>
                <div className="text-[9px] text-[#9E824C] font-bold">Tailored drape ratio</div>
              </div>
            </div>

            <div className="p-3.5 bg-white/5 rounded-2xl border border-white/10 text-xs text-neutral-300 leading-relaxed">
              <p>{recommendation.rationale}</p>
              {recommendation.alternativeNote && (
                <p className="mt-1.5 text-neutral-400 text-[11px] border-t border-white/10 pt-1.5">
                  <strong className="text-white">Alternative:</strong> {recommendation.alternativeNote}
                </p>
              )}
            </div>

            <div className="flex items-center justify-between text-[11px] text-neutral-400 pt-1 flex-wrap gap-2">
              <span>
                Brand Model: <strong className="text-white">{targetProduct.fitInfo?.modelHeight || '175 cm'}, {targetProduct.fitInfo?.modelWeight || '62 kg'}</strong> wears size <strong className="text-[#9E824C]">{targetProduct.fitInfo?.modelWearing || 'M'}</strong>
              </span>
              <span className="text-emerald-400 font-bold flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> 7-Day Free Size Exchange
              </span>
            </div>
          </div>
        </div>

        {/* Modal Action Footer */}
        <div className="p-5 sm:p-6 bg-[#FAF9F6] border-t border-[#121212]/10 flex flex-col sm:flex-row gap-3">
          <button
            id="apply-recommended-size-btn"
            type="button"
            onClick={() => handleApplySize(recommendation.size)}
            className="flex-1 bg-[#121212] hover:bg-black text-white font-bold py-4 px-6 rounded-2xl text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 shadow-md cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4 text-[#9E824C]" />
            <span>Apply Size {recommendation.size} to Product</span>
          </button>

          <button
            id="add-recommended-to-bag-btn"
            type="button"
            onClick={() => handleDirectAddToCart(recommendation.size)}
            className="bg-white hover:bg-[#121212] hover:text-white text-[#121212] border border-[#121212]/20 font-bold py-4 px-6 rounded-2xl text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-2xs cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Add Size {recommendation.size} to Bag</span>
          </button>

          <a
            href={`https://wa.me/21655123456?text=${encodeURIComponent(
              `Bonjour jiji Fahion, j’aimerais confirmer ma taille (${fitGender}) pour ${targetProduct.name}. Ma taille est ${height} cm, poids ${weight} kg, préférence ${fitPreference}. Le simulateur me conseille la taille ${recommendation.size}.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="sm:w-auto p-4 rounded-2xl bg-white hover:bg-emerald-50 border border-emerald-500/30 text-emerald-700 hover:text-emerald-800 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
            title="Chat with size advisor on WhatsApp"
          >
            <MessageSquare className="w-4 h-4 text-emerald-600" />
            <span className="sm:hidden">Confirm on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
};


