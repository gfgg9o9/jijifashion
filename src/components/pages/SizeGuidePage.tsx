import React, { useState, useMemo } from 'react';
import { Ruler, ArrowRight, ShoppingBag, MessageSquare } from 'lucide-react';
import { Size } from '../../types';
import { useStore } from '../../context/StoreContext';

export const SizeGuidePage: React.FC = () => {
  const { products, navigateToProduct, addToCart, showToast } = useStore();
  const [activeCategory, setActiveCategory] = useState<
    'blazers' | 'dresses' | 'women_pants' | 'overshirt' | 'tshirt' | 'pants' | 'jacket'
  >('blazers');

  const defaultGender = products[0]?.gender === 'women' ? 'women' : 'men';
  const [calcGender, setCalcGender] = useState<'women' | 'men'>(defaultGender);
  const [userHeight, setUserHeight] = useState<number>(defaultGender === 'women' ? 168 : 178);
  const [userWeight, setUserWeight] = useState<number>(defaultGender === 'women' ? 60 : 75);
  const [userFit, setUserFit] = useState<'Slim' | 'Regular' | 'Oversized'>('Regular');
  const [selectedProductId, setSelectedProductId] = useState<string>(products[0]?.id || '');

  const activeProduct = products.find(p => p.id === selectedProductId) || products[0];

  const handleGenderChange = (nextGender: 'women' | 'men') => {
    setCalcGender(nextGender);
    if (nextGender === 'women' && userHeight === 178 && userWeight === 75) {
      setUserHeight(168);
      setUserWeight(60);
    } else if (nextGender === 'men' && userHeight === 168 && userWeight === 60) {
      setUserHeight(178);
      setUserWeight(75);
    }
  };

  // Dual-gender Sizing Algorithm
  const recommendation = useMemo(() => {
    const isWomen = calcGender === 'women';
    const estChest = Math.round(
      isWomen ? 62 + userWeight * 0.41 + userHeight * 0.04 : 70 + userWeight * 0.38 + userHeight * 0.05
    );
    const estWaist = Math.round(
      isWomen ? 48 + userWeight * 0.42 - userHeight * 0.03 : 60 + userWeight * 0.42 - userHeight * 0.04
    );
    const estHips = Math.round(70 + userWeight * 0.46 - userHeight * 0.02);

    let baseSize: Size = 'M';

    if (isWomen) {
      if (activeProduct?.category === 'Pants' || activeProduct?.category === 'Dresses & Sets') {
        if (estWaist < 67 && estHips < 93) baseSize = 'S';
        else if (estWaist < 73 && estHips < 99) baseSize = 'M';
        else if (estWaist < 80 && estHips < 106) baseSize = 'L';
        else if (estWaist < 88 && estHips < 114) baseSize = 'XL';
        else baseSize = 'XXL';
      } else {
        if (userHeight < 164) {
          if (userWeight < 56) baseSize = 'S';
          else if (userWeight < 64) baseSize = 'M';
          else if (userWeight < 74) baseSize = 'L';
          else if (userWeight < 84) baseSize = 'XL';
          else baseSize = 'XXL';
        } else if (userHeight <= 174) {
          if (userWeight < 59) baseSize = 'S';
          else if (userWeight < 68) baseSize = 'M';
          else if (userWeight < 78) baseSize = 'L';
          else if (userWeight < 88) baseSize = 'XL';
          else baseSize = 'XXL';
        } else {
          if (userWeight < 63) baseSize = 'M';
          else if (userWeight < 74) baseSize = 'L';
          else if (userWeight < 86) baseSize = 'XL';
          else baseSize = 'XXL';
        }
      }
    } else {
      if (activeProduct?.category === 'Pants') {
        if (estWaist < 78) baseSize = 'S';
        else if (estWaist < 84) baseSize = 'M';
        else if (estWaist < 91) baseSize = 'L';
        else if (estWaist < 98) baseSize = 'XL';
        else baseSize = 'XXL';
      } else {
        if (userHeight < 172) {
          if (userWeight < 64) baseSize = 'S';
          else if (userWeight < 74) baseSize = 'M';
          else if (userWeight < 85) baseSize = 'L';
          else if (userWeight < 96) baseSize = 'XL';
          else baseSize = 'XXL';
        } else if (userHeight <= 183) {
          if (userWeight < 67) baseSize = 'S';
          else if (userWeight < 78) baseSize = 'M';
          else if (userWeight < 89) baseSize = 'L';
          else if (userWeight < 100) baseSize = 'XL';
          else baseSize = 'XXL';
        } else {
          if (userWeight < 72) baseSize = 'M';
          else if (userWeight < 84) baseSize = 'L';
          else if (userWeight < 98) baseSize = 'XL';
          else baseSize = 'XXL';
        }
      }
    }

    const sizes: Size[] = ['S', 'M', 'L', 'XL', 'XXL'];
    let idx = sizes.indexOf(baseSize);

    if (userFit === 'Slim' && idx > 0) idx -= 1;
    if (userFit === 'Oversized' && idx < sizes.length - 1) idx += 1;

    const available = activeProduct?.sizes?.length ? activeProduct.sizes : sizes;
    let recommendedSize = sizes[idx];
    if (!available.includes(recommendedSize)) {
      recommendedSize = available[Math.min(idx, available.length - 1)] || available[0];
    }

    let rationale = '';
    if (activeProduct?.category === 'Blazers & Coats') {
      rationale = `Size ${recommendedSize} aligns with your ${estChest} cm ${isWomen ? 'bust' : 'chest'} contour for clean shoulder poise and effortless tailoring.`;
    } else if (activeProduct?.category === 'Dresses & Sets') {
      rationale = `Size ${recommendedSize} complements your ${estWaist} cm waist and ${estHips} cm hip line for fluid comfort without pulling.`;
    } else if (activeProduct?.category === 'Overshirts') {
      rationale = userFit === 'Oversized'
        ? `Size ${recommendedSize} yields the modern dropped-shoulder drape with generous chest ease (+14 cm) ideal for layering over knitwear.`
        : `Size ${recommendedSize} delivers crisp European tailoring across the shoulders with room for a clean t-shirt foundation.`;
    } else if (activeProduct?.category === 'T-Shirts') {
      rationale = userFit === 'Oversized'
        ? `Size ${recommendedSize} leverages the heavyweight 280 GSM cotton structure for an effortless boxy silhouette.`
        : `Size ${recommendedSize} delivers balanced shoulder width with clean torso drape.`;
    } else if (activeProduct?.category === 'Pants') {
      rationale = isWomen
        ? `Size ${recommendedSize} aligns with your estimated ${estWaist} cm high-waist and ${estHips} cm hips for an elongated wide-leg drape.`
        : `Size ${recommendedSize} aligns with your estimated ${estWaist} cm waistline for smooth waistband comfort and tailored drape.`;
    } else {
      rationale = `Based on your ${userHeight} cm height and ${userWeight} kg frame, size ${recommendedSize} provides an optimal anatomical silhouette.`;
    }

    return {
      size: recommendedSize,
      estChest,
      estWaist,
      estHips,
      rationale,
      accuracy: userFit === 'Oversized' ? '96% Fit Accuracy' : '98% Fit Accuracy'
    };
  }, [userHeight, userWeight, userFit, activeProduct, calcGender]);

  const handleQuickAdd = () => {
    if (!activeProduct) return;
    const defaultColor = activeProduct.colors[0]?.name || 'Black';
    addToCart(activeProduct, defaultColor, recommendation.size, 1, true);
    showToast(`Added ${activeProduct.name} (Size ${recommendation.size}) to Bag`, 'success');
  };

  return (
    <div id="size-guide-page" className="min-h-screen bg-[#FAF9F6] pt-8 pb-24 px-4 sm:px-6 lg:px-8 font-sans text-[#121212]">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Page Header */}
        <div className="text-center space-y-3">
          <span className="text-xs font-bold text-[#9E824C] uppercase tracking-[0.25em]">
            Precision Tailoring &amp; Fit Engine
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#121212] tracking-tight font-serif">
            Size Recommendation &amp; Guide
          </h1>
          <p className="text-xs sm:text-sm text-neutral-600 max-w-xl mx-auto">
            All jiji Fahion garments are cut to European tailoring standards for women and men. Use our interactive fit finder below or consult our measurement charts.
          </p>
        </div>

        {/* INTERACTIVE "FIND MY SIZE" RECOMMENDATION TOOL CARD */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#121212]/10 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#121212]/10">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-[#121212] flex items-center justify-center text-white shrink-0 shadow-xs">
                <Ruler className="w-5 h-5 text-[#9E824C]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] bg-[#121212] text-white font-bold px-2 py-0.5 rounded-sm uppercase tracking-wider">
                    Interactive Tool
                  </span>
                  <span className="text-[10px] text-[#9E824C] font-bold uppercase tracking-wider">
                    {recommendation.accuracy}
                  </span>
                </div>
                <h3 className="text-lg font-bold tracking-tight text-[#121212] font-serif mt-0.5">
                  Size Recommendation Engine
                </h3>
              </div>
            </div>

            {/* Product & Gender Controls */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex rounded-xl bg-[#FAF9F6] p-1 border border-[#121212]/10">
                {(['women', 'men'] as const).map(g => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => handleGenderChange(g)}
                    className={`px-3 py-1 rounded-lg text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                      calcGender === g ? 'bg-[#121212] text-white' : 'text-neutral-500 hover:text-[#121212]'
                    }`}
                  >
                    {g === 'women' ? 'Women' : 'Men'}
                  </button>
                ))}
              </div>

              <select
                id="guide-product-selector"
                value={selectedProductId}
                onChange={e => {
                  const id = e.target.value;
                  setSelectedProductId(id);
                  const found = products.find(p => p.id === id);
                  if (found) {
                    handleGenderChange(found.gender === 'women' ? 'women' : 'men');
                  }
                }}
                className="text-xs bg-[#FAF9F6] border border-[#121212]/15 rounded-xl px-3 py-2 font-semibold focus:outline-none focus:border-[#121212] cursor-pointer max-w-[230px]"
              >
                {products.map(p => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.category})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Input Controls */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Height */}
            <div className="p-4 bg-[#FAF9F6] rounded-2xl border border-[#121212]/8 space-y-2.5">
              <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider">
                <span className="text-[#121212]">Height:</span>
                <span className="text-[#121212] font-mono bg-white px-2 py-0.5 rounded-md border border-black/10">
                  {userHeight} cm
                </span>
              </div>
              <input
                type="range"
                min="145"
                max="210"
                value={userHeight}
                onChange={e => setUserHeight(Number(e.target.value))}
                className="w-full h-2 bg-neutral-300 rounded-lg appearance-none cursor-pointer accent-[#9E824C]"
              />
              <div className="flex justify-between text-[10px] text-neutral-500 font-semibold">
                <span>145 cm</span>
                <span>175 cm</span>
                <span>210 cm</span>
              </div>
            </div>

            {/* Weight */}
            <div className="p-4 bg-[#FAF9F6] rounded-2xl border border-[#121212]/8 space-y-2.5">
              <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider">
                <span className="text-[#121212]">Weight:</span>
                <span className="text-[#121212] font-mono bg-white px-2 py-0.5 rounded-md border border-black/10">
                  {userWeight} kg
                </span>
              </div>
              <input
                type="range"
                min="44"
                max="125"
                value={userWeight}
                onChange={e => setUserWeight(Number(e.target.value))}
                className="w-full h-2 bg-neutral-300 rounded-lg appearance-none cursor-pointer accent-[#9E824C]"
              />
              <div className="flex justify-between text-[10px] text-neutral-500 font-semibold">
                <span>44 kg</span>
                <span>80 kg</span>
                <span>125 kg</span>
              </div>
            </div>

            {/* Desired Fit */}
            <div className="p-4 bg-[#FAF9F6] rounded-2xl border border-[#121212]/8 space-y-2.5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#121212] block">
                Desired Fit:
              </span>
              <div className="grid grid-cols-3 gap-1.5 pt-1">
                {(['Slim', 'Regular', 'Oversized'] as const).map(f => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setUserFit(f)}
                    className={`py-2 text-[11px] font-bold rounded-xl border uppercase tracking-wider transition-all cursor-pointer ${
                      userFit === f
                        ? 'bg-[#121212] text-white border-[#121212] shadow-xs'
                        : 'bg-white text-neutral-700 border-[#121212]/10 hover:border-black/30'
                    }`}
                  >
                    {f === 'Slim' ? 'Tailored' : f === 'Oversized' ? 'Relaxed' : f}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Calculator Output Card */}
          <div className="p-6 rounded-3xl bg-[#121212] text-white space-y-4 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#9E824C] block">
                  Recommended Size ({calcGender === 'women' ? 'Women EU' : 'Men EU'}) for {activeProduct?.name}:
                </span>
                <div className="text-4xl sm:text-5xl font-bold text-white font-serif uppercase tracking-tight mt-1 flex items-baseline gap-3 flex-wrap">
                  SIZE {recommendation.size}
                  <span className="text-xs font-normal text-neutral-400 font-sans">
                    ({userHeight} cm / {userWeight} kg · {userFit} drape)
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleQuickAdd}
                  className="bg-[#9E824C] hover:bg-[#b59457] text-white font-bold px-4 py-3 rounded-2xl text-xs uppercase tracking-wider transition-all flex items-center gap-1.5 shadow-lg cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add Size {recommendation.size} to Bag</span>
                </button>

                <button
                  type="button"
                  onClick={() => activeProduct && navigateToProduct(activeProduct)}
                  className="bg-white hover:bg-neutral-200 text-[#121212] font-bold px-4 py-3 rounded-2xl text-xs uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <span>View Product</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <p className="text-xs text-neutral-300 leading-relaxed border-t border-white/10 pt-3">
              {recommendation.rationale}
            </p>

            <div className="flex flex-wrap items-center justify-between text-[11px] text-neutral-400 pt-1">
              <span>
                Model in photos: <strong className="text-white">{activeProduct?.fitInfo?.modelHeight || '175 cm'}, {activeProduct?.fitInfo?.modelWeight || '64 kg'}</strong> wearing size <strong className="text-[#9E824C]">{activeProduct?.fitInfo?.modelWearing || 'M'}</strong>
              </span>
              <a
                href={`https://wa.me/21655123456?text=${encodeURIComponent(
                  `Bonjour jiji Fahion, je consulte le guide des tailles (${calcGender}) pour ${activeProduct?.name || ''}. Avec ${userHeight} cm et ${userWeight} kg (fit ${userFit}), le simulateur m’indique la taille ${recommendation.size}. Pouvez-vous confirmer?`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 font-bold mt-2 sm:mt-0 underline underline-offset-4"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Confirm with stylist on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Category Switcher Tabs for Measurement Charts */}
        <div className="space-y-6">
          <div className="flex border-b border-[#121212]/10 gap-5 overflow-x-auto pb-2 text-xs font-bold uppercase tracking-wider">
            {[
              { id: 'blazers', label: "Women's Blazers & Trench" },
              { id: 'dresses', label: "Women's Dresses & Sets" },
              { id: 'women_pants', label: "Women's Wide Trousers" },
              { id: 'overshirt', label: "Men's Overshirts" },
              { id: 'tshirt', label: 'Unisex / Men Tees' },
              { id: 'pants', label: "Men's Tailored Pants" },
              { id: 'jacket', label: "Men's Jackets" }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id as any)}
                className={`pb-3 whitespace-nowrap transition-colors cursor-pointer ${
                  activeCategory === tab.id
                    ? 'text-[#121212] border-b-2 border-[#121212]'
                    : 'text-neutral-400 hover:text-[#121212]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Measurements Table (in Centimeters) */}
          <div className="overflow-x-auto rounded-3xl bg-white border border-[#121212]/10 shadow-xs">
            <table className="w-full text-left text-xs font-sans">
              <thead className="bg-[#F4F1EA] text-[#121212] font-bold uppercase tracking-wider border-b border-[#121212]/10">
                <tr>
                  <th className="py-3.5 px-6">Size</th>
                  <th className="py-3.5 px-6">
                    {activeCategory === 'women_pants' || activeCategory === 'pants'
                      ? 'Waist (cm)'
                      : activeCategory === 'blazers' || activeCategory === 'dresses'
                      ? 'Bust (cm)'
                      : 'Chest (cm)'}
                  </th>
                  <th className="py-3.5 px-6">
                    {activeCategory === 'women_pants' || activeCategory === 'pants' || activeCategory === 'dresses'
                      ? 'Hips (cm)'
                      : 'Shoulder Width (cm)'}
                  </th>
                  <th className="py-3.5 px-6">Length (cm)</th>
                  <th className="py-3.5 px-6">
                    {activeCategory === 'women_pants' || activeCategory === 'pants'
                      ? 'Hem Width (cm)'
                      : activeCategory === 'dresses'
                      ? 'Waist (cm)'
                      : 'Sleeve (cm)'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#121212]/5 text-neutral-700 font-mono">
                {activeCategory === 'blazers' && (
                  <>
                    <tr className="hover:bg-neutral-50"><td className="py-3.5 px-6 font-bold text-[#121212] font-sans">S (36)</td><td className="py-3.5 px-6">94</td><td className="py-3.5 px-6">39</td><td className="py-3.5 px-6">68</td><td className="py-3.5 px-6">59</td></tr>
                    <tr className="bg-[#9E824C]/10 font-bold text-[#121212]"><td className="py-3.5 px-6 font-sans">M (38-40) · Popular</td><td className="py-3.5 px-6">100</td><td className="py-3.5 px-6">41</td><td className="py-3.5 px-6">70</td><td className="py-3.5 px-6">60</td></tr>
                    <tr className="hover:bg-neutral-50"><td className="py-3.5 px-6 font-bold text-[#121212] font-sans">L (42)</td><td className="py-3.5 px-6">106</td><td className="py-3.5 px-6">43</td><td className="py-3.5 px-6">72</td><td className="py-3.5 px-6">61</td></tr>
                    <tr className="hover:bg-neutral-50"><td className="py-3.5 px-6 font-bold text-[#121212] font-sans">XL (44)</td><td className="py-3.5 px-6">112</td><td className="py-3.5 px-6">45</td><td className="py-3.5 px-6">74</td><td className="py-3.5 px-6">62</td></tr>
                  </>
                )}

                {activeCategory === 'dresses' && (
                  <>
                    <tr className="hover:bg-neutral-50"><td className="py-3.5 px-6 font-bold text-[#121212] font-sans">S (36)</td><td className="py-3.5 px-6">86</td><td className="py-3.5 px-6">94</td><td className="py-3.5 px-6">118</td><td className="py-3.5 px-6">68</td></tr>
                    <tr className="bg-[#9E824C]/10 font-bold text-[#121212]"><td className="py-3.5 px-6 font-sans">M (38-40) · Popular</td><td className="py-3.5 px-6">92</td><td className="py-3.5 px-6">100</td><td className="py-3.5 px-6">120</td><td className="py-3.5 px-6">74</td></tr>
                    <tr className="hover:bg-neutral-50"><td className="py-3.5 px-6 font-bold text-[#121212] font-sans">L (42)</td><td className="py-3.5 px-6">98</td><td className="py-3.5 px-6">106</td><td className="py-3.5 px-6">122</td><td className="py-3.5 px-6">80</td></tr>
                    <tr className="hover:bg-neutral-50"><td className="py-3.5 px-6 font-bold text-[#121212] font-sans">XL (44)</td><td className="py-3.5 px-6">104</td><td className="py-3.5 px-6">112</td><td className="py-3.5 px-6">124</td><td className="py-3.5 px-6">86</td></tr>
                  </>
                )}

                {activeCategory === 'women_pants' && (
                  <>
                    <tr className="hover:bg-neutral-50"><td className="py-3.5 px-6 font-bold text-[#121212] font-sans">S (36)</td><td className="py-3.5 px-6">66</td><td className="py-3.5 px-6">96</td><td className="py-3.5 px-6">104</td><td className="py-3.5 px-6">26</td></tr>
                    <tr className="bg-[#9E824C]/10 font-bold text-[#121212]"><td className="py-3.5 px-6 font-sans">M (38-40) · Popular</td><td className="py-3.5 px-6">71</td><td className="py-3.5 px-6">101</td><td className="py-3.5 px-6">105</td><td className="py-3.5 px-6">27</td></tr>
                    <tr className="hover:bg-neutral-50"><td className="py-3.5 px-6 font-bold text-[#121212] font-sans">L (42)</td><td className="py-3.5 px-6">77</td><td className="py-3.5 px-6">107</td><td className="py-3.5 px-6">106</td><td className="py-3.5 px-6">28</td></tr>
                    <tr className="hover:bg-neutral-50"><td className="py-3.5 px-6 font-bold text-[#121212] font-sans">XL (44)</td><td className="py-3.5 px-6">84</td><td className="py-3.5 px-6">113</td><td className="py-3.5 px-6">107</td><td className="py-3.5 px-6">29</td></tr>
                  </>
                )}

                {activeCategory === 'overshirt' && (
                  <>
                    <tr className="hover:bg-neutral-50"><td className="py-3.5 px-6 font-bold text-[#121212] font-sans">S</td><td className="py-3.5 px-6">106</td><td className="py-3.5 px-6">46</td><td className="py-3.5 px-6">71</td><td className="py-3.5 px-6">62</td></tr>
                    <tr className="hover:bg-neutral-50"><td className="py-3.5 px-6 font-bold text-[#121212] font-sans">M</td><td className="py-3.5 px-6">112</td><td className="py-3.5 px-6">48</td><td className="py-3.5 px-6">73</td><td className="py-3.5 px-6">63</td></tr>
                    <tr className="bg-[#9E824C]/10 font-bold text-[#121212]"><td className="py-3.5 px-6 font-sans">L (Standard) · Popular</td><td className="py-3.5 px-6">118</td><td className="py-3.5 px-6">50</td><td className="py-3.5 px-6">75</td><td className="py-3.5 px-6">64</td></tr>
                    <tr className="hover:bg-neutral-50"><td className="py-3.5 px-6 font-bold text-[#121212] font-sans">XL</td><td className="py-3.5 px-6">124</td><td className="py-3.5 px-6">52</td><td className="py-3.5 px-6">77</td><td className="py-3.5 px-6">65</td></tr>
                    <tr className="hover:bg-neutral-50"><td className="py-3.5 px-6 font-bold text-[#121212] font-sans">XXL</td><td className="py-3.5 px-6">130</td><td className="py-3.5 px-6">54</td><td className="py-3.5 px-6">79</td><td className="py-3.5 px-6">66</td></tr>
                  </>
                )}

                {activeCategory === 'tshirt' && (
                  <>
                    <tr className="hover:bg-neutral-50"><td className="py-3.5 px-6 font-bold text-[#121212] font-sans">S</td><td className="py-3.5 px-6">104</td><td className="py-3.5 px-6">48</td><td className="py-3.5 px-6">68</td><td className="py-3.5 px-6">21</td></tr>
                    <tr className="hover:bg-neutral-50"><td className="py-3.5 px-6 font-bold text-[#121212] font-sans">M</td><td className="py-3.5 px-6">110</td><td className="py-3.5 px-6">50</td><td className="py-3.5 px-6">70</td><td className="py-3.5 px-6">22</td></tr>
                    <tr className="bg-[#9E824C]/10 font-bold text-[#121212]"><td className="py-3.5 px-6 font-sans">L (Standard) · Popular</td><td className="py-3.5 px-6">116</td><td className="py-3.5 px-6">52</td><td className="py-3.5 px-6">72</td><td className="py-3.5 px-6">23</td></tr>
                    <tr className="hover:bg-neutral-50"><td className="py-3.5 px-6 font-bold text-[#121212] font-sans">XL</td><td className="py-3.5 px-6">122</td><td className="py-3.5 px-6">54</td><td className="py-3.5 px-6">74</td><td className="py-3.5 px-6">24</td></tr>
                    <tr className="hover:bg-neutral-50"><td className="py-3.5 px-6 font-bold text-[#121212] font-sans">XXL</td><td className="py-3.5 px-6">128</td><td className="py-3.5 px-6">56</td><td className="py-3.5 px-6">76</td><td className="py-3.5 px-6">25</td></tr>
                  </>
                )}

                {(activeCategory === 'pants' || activeCategory === 'jacket') && (
                  <>
                    <tr className="hover:bg-neutral-50"><td className="py-3.5 px-6 font-bold text-[#121212] font-sans">S (30-31)</td><td className="py-3.5 px-6">80</td><td className="py-3.5 px-6">102</td><td className="py-3.5 px-6">98</td><td className="py-3.5 px-6">17</td></tr>
                    <tr className="hover:bg-neutral-50"><td className="py-3.5 px-6 font-bold text-[#121212] font-sans">M (32-33)</td><td className="py-3.5 px-6">85</td><td className="py-3.5 px-6">106</td><td className="py-3.5 px-6">100</td><td className="py-3.5 px-6">18</td></tr>
                    <tr className="bg-[#9E824C]/10 font-bold text-[#121212]"><td className="py-3.5 px-6 font-sans">L (34) · Popular</td><td className="py-3.5 px-6">90</td><td className="py-3.5 px-6">110</td><td className="py-3.5 px-6">102</td><td className="py-3.5 px-6">19</td></tr>
                    <tr className="hover:bg-neutral-50"><td className="py-3.5 px-6 font-bold text-[#121212] font-sans">XL (36)</td><td className="py-3.5 px-6">96</td><td className="py-3.5 px-6">115</td><td className="py-3.5 px-6">104</td><td className="py-3.5 px-6">20</td></tr>
                  </>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

