import React, { useState } from 'react';
import { Product, ProductCategory, ProductColor, ProductGender, Size } from '../../types';
import { X, Trash2, Image as ImageIcon, Sparkles } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

interface ProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  productToEdit?: Product | null;
}

const CATEGORIES: ProductCategory[] = [
  'Blazers & Coats',
  'Dresses & Sets',
  'Overshirts',
  'T-Shirts',
  'Pants',
  'Hoodies & Knits',
  'Jackets',
  'Accessories'
];

const ALL_SIZES: Size[] = ['S', 'M', 'L', 'XL', 'XXL'];

const PRESET_COLORS: ProductColor[] = [
  { name: 'Pitch Black', hex: '#111215' },
  { name: 'Pure White', hex: '#F9FAFB' },
  { name: 'Chalk Cream', hex: '#F4F1EA' },
  { name: 'Sand Camel', hex: '#C2A886' },
  { name: 'Sand Beige', hex: '#D1C7BD' },
  { name: 'Slate Gray', hex: '#4B5563' },
  { name: 'Olive Sage', hex: '#6B7763' },
  { name: 'Olive Drab', hex: '#3D4A3E' },
  { name: 'Midnight Navy', hex: '#1E293B' },
  { name: 'Espresso Charcoal', hex: '#262423' },
  { name: 'Taupe Melange', hex: '#8B7E74' }
];

export const ProductModal: React.FC<ProductModalProps> = ({
  isOpen,
  onClose,
  productToEdit
}) => {
  const { addProduct, updateProduct, showToast, language } = useStore();
  const isEditing = Boolean(productToEdit);

  // Form states
  const [name, setName] = useState(productToEdit?.name || '');
  const [gender, setGender] = useState<ProductGender>(productToEdit?.gender || 'women');
  const [category, setCategory] = useState<ProductCategory>(productToEdit?.category || 'Blazers & Coats');
  const [price, setPrice] = useState<number>(productToEdit?.price || 89);
  const [originalPrice, setOriginalPrice] = useState<number | undefined>(productToEdit?.originalPrice);
  const [description, setDescription] = useState(productToEdit?.description || '');
  
  // Details list
  const [detailsText, setDetailsText] = useState(
    productToEdit?.details?.join('\n') || 'Heavyweight structured premium fabric\nRelaxed modern drape\nReinforced seams'
  );

  // Fit info
  const [modelHeight, setModelHeight] = useState(productToEdit?.fitInfo?.modelHeight || '182 cm');
  const [modelWeight, setModelWeight] = useState(productToEdit?.fitInfo?.modelWeight || '75 kg');
  const [modelWearing, setModelWearing] = useState<Size>(productToEdit?.fitInfo?.modelWearing || 'L');
  const [fitType, setFitType] = useState<'Slim' | 'Regular' | 'Relaxed / Oversized'>(
    productToEdit?.fitInfo?.fitType || 'Regular'
  );

  // Flags
  const [isNewArrival, setIsNewArrival] = useState(productToEdit?.isNewArrival ?? true);
  const [isBestSeller, setIsBestSeller] = useState(productToEdit?.isBestSeller ?? false);

  // Selected sizes
  const [selectedSizes, setSelectedSizes] = useState<Size[]>(
    productToEdit?.sizes || ['S', 'M', 'L', 'XL']
  );

  // Colors list
  const [colors, setColors] = useState<ProductColor[]>(
    productToEdit?.colors || [
      { name: 'Pitch Black', hex: '#111215' },
      { name: 'Sand Beige', hex: '#D1C7BD' }
    ]
  );

  // Custom Color Input
  const [customColorName, setCustomColorName] = useState('');
  const [customColorHex, setCustomColorHex] = useState('#2563EB');

  // Images
  const [images, setImages] = useState({
    front: productToEdit?.images?.front || 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=1000&q=85',
    back: productToEdit?.images?.back || 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=1000&q=85',
    side: productToEdit?.images?.side || 'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&w=1000&q=85',
    detail: productToEdit?.images?.detail || 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=1000&q=85',
    model: productToEdit?.images?.model || 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1000&q=85'
  });

  // Initial Inventory builder
  const [inventory, setInventory] = useState<Record<string, Record<Size, number>>>(() => {
    if (productToEdit?.inventory) return productToEdit.inventory;
    const inv: Record<string, Record<Size, number>> = {};
    (productToEdit?.colors || [{ name: 'Pitch Black', hex: '#111215' }]).forEach(c => {
      inv[c.name] = { S: 15, M: 25, L: 30, XL: 20, XXL: 10 };
    });
    return inv;
  });

  if (!isOpen) return null;

  const toggleSize = (size: Size) => {
    if (selectedSizes.includes(size)) {
      if (selectedSizes.length === 1) {
        showToast('At least one size must be selected.', 'error');
        return;
      }
      setSelectedSizes(selectedSizes.filter(s => s !== size));
    } else {
      setSelectedSizes([...selectedSizes, size]);
    }
  };

  const handleAddPresetColor = (preset: ProductColor) => {
    if (colors.some(c => c.name.toLowerCase() === preset.name.toLowerCase())) {
      showToast('This color is already added.', 'info');
      return;
    }
    const updatedColors = [...colors, preset];
    setColors(updatedColors);

    // add to inventory
    setInventory(prev => ({
      ...prev,
      [preset.name]: prev[preset.name] || { S: 15, M: 20, L: 25, XL: 15, XXL: 5 }
    }));
  };

  const handleAddCustomColor = () => {
    if (!customColorName.trim()) return;
    if (colors.some(c => c.name.toLowerCase() === customColorName.trim().toLowerCase())) {
      showToast('Color already exists', 'error');
      return;
    }
    const newCol: ProductColor = { name: customColorName.trim(), hex: customColorHex };
    setColors([...colors, newCol]);
    setInventory(prev => ({
      ...prev,
      [newCol.name]: { S: 10, M: 20, L: 20, XL: 10, XXL: 5 }
    }));
    setCustomColorName('');
  };

  const handleRemoveColor = (colorName: string) => {
    if (colors.length <= 1) {
      showToast('At least one color is required.', 'error');
      return;
    }
    setColors(colors.filter(c => c.name !== colorName));
    const nextInv = { ...inventory };
    delete nextInv[colorName];
    setInventory(nextInv);
  };

  const handleStockChange = (colorName: string, size: Size, value: number) => {
    setInventory(prev => ({
      ...prev,
      [colorName]: {
        ...(prev[colorName] || { S: 0, M: 0, L: 0, XL: 0, XXL: 0 }),
        [size]: Math.max(0, value)
      }
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      showToast('Please enter a product name.', 'error');
      return;
    }

    if (price <= 0) {
      showToast('Price must be greater than 0 DT.', 'error');
      return;
    }

    if (colors.length === 0) {
      showToast('Please add at least one color.', 'error');
      return;
    }

    if (selectedSizes.length === 0) {
      showToast('Please select at least one size.', 'error');
      return;
    }

    const isValidImageSrc = (src: string) =>
      /^https?:\/\/.+/i.test(src) || src.startsWith('/') || src.startsWith('data:image/');

    const frontImg = (images.front || '').trim();
    if (!frontImg || !isValidImageSrc(frontImg)) {
      showToast('Please enter a valid front image URL or asset path.', 'error');
      return;
    }

    const backImg = (images.back || '').trim() || frontImg;
    const sideImg = (images.side || '').trim() || frontImg;
    const detailImg = (images.detail || '').trim() || frontImg;
    const modelImg = (images.model || '').trim() || frontImg;

    if (![backImg, sideImg, detailImg, modelImg].every(isValidImageSrc)) {
      showToast('Image links must start with https://, http://, /, or data:image/.', 'error');
      return;
    }

    const cleanedImages = {
      front: frontImg,
      back: backImg,
      side: sideImg,
      detail: detailImg,
      model: modelImg
    };

    const detailsArray = detailsText
      .split('\n')
      .map(d => d.trim())
      .filter(Boolean);

    const slug = name
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');

    const finalProductData: Omit<Product, 'id'> = {
      slug: slug || `jiji-item-${Date.now()}`,
      name: name.trim(),
      gender,
      price: Number(price),
      ...(originalPrice ? { originalPrice: Number(originalPrice) } : {}),
      category,
      description: description.trim() || `Modern luxury ${category} designed for effortless style.`,
      details: detailsArray.length > 0 ? detailsArray : ['Premium structured fabric', 'Pre-shrunk finish', 'Bar-tack reinforcement'],
      fitInfo: {
        modelHeight,
        modelWeight,
        modelWearing,
        fitType
      },
      careInstructions: [
        'Machine wash cold at 30°C on gentle cycle',
        'Wash with similar colors inside out',
        'Hang dry in shade to preserve fit and finish',
        'Warm iron if needed'
      ],
      colors,
      sizes: selectedSizes,
      inventory,
      images: cleanedImages,
      isNewArrival,
      isBestSeller,
      rating: productToEdit?.rating || 5.0,
      reviewCount: productToEdit?.reviewCount || 1,
      createdAt: productToEdit?.createdAt || new Date().toISOString().split('T')[0]
    };

    try {
      if (isEditing && productToEdit) {
        await updateProduct(productToEdit.id, finalProductData);
        showToast(`Product "${name}" updated successfully!`, 'success');
      } else {
        await addProduct(finalProductData);
        showToast(`Product "${name}" created and published to database!`, 'success');
      }
      onClose();
    } catch (err) {
      console.error(err);
      showToast('Failed to save product. Please try again.', 'error');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0A0A0A]/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto font-sans"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl bg-white rounded-3xl border border-neutral-200 shadow-2xl overflow-hidden my-auto animate-in zoom-in-95 duration-200 text-[#0A0A0A]"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b border-neutral-200 bg-[#F5F2ED] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#121212] text-white flex items-center justify-center font-bold">
              <Sparkles className="w-5 h-5 text-[#C8B38A]" />
            </div>
            <div>
              <h2 className="text-lg font-bold uppercase tracking-wide text-[#0A0A0A] font-display">
                {isEditing ? (language === 'ar' ? 'تعديل المنتج' : 'Edit Product') : (language === 'ar' ? 'إضافة منتج جديد' : 'Add New Product')}
              </h2>
              <p className="text-xs text-neutral-500">
                {language === 'ar' ? 'قاعدة بيانات Firestore الفورية' : 'Live Firestore Realtime Database'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-neutral-400 hover:text-[#0A0A0A] hover:bg-neutral-200/60 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          {/* Basic Info */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#9E824C] border-b border-neutral-100 pb-1.5">
              1. {language === 'ar' ? 'المعلومات الأساسية' : 'General Information'}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-neutral-700 mb-1">
                  {language === 'ar' ? 'اسم المنتج' : 'Product Name'} *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. jiji Fahion Tailored Linen Blazer"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full bg-[#F5F2ED]/40 border border-neutral-300 rounded-xl px-3.5 py-2.5 text-xs text-[#0A0A0A] font-medium focus:outline-none focus:border-[#0A0A0A]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-700 mb-1">
                  {language === 'ar' ? 'المجموعة (Collection)' : 'Collection'} *
                </label>
                <select
                  value={gender}
                  onChange={e => setGender(e.target.value as ProductGender)}
                  className="w-full bg-[#F5F2ED]/40 border border-neutral-300 rounded-xl px-3.5 py-2.5 text-xs text-[#0A0A0A] font-bold focus:outline-none focus:border-[#0A0A0A]"
                >
                  <option value="women">Women (Femme)</option>
                  <option value="men">Men (Homme)</option>
                  <option value="unisex">Unisex</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-700 mb-1">
                  {language === 'ar' ? 'الفئة (Category)' : 'Category'} *
                </label>
                <select
                  value={category}
                  onChange={e => setCategory(e.target.value as ProductCategory)}
                  className="w-full bg-[#F5F2ED]/40 border border-neutral-300 rounded-xl px-3.5 py-2.5 text-xs text-[#0A0A0A] font-bold focus:outline-none focus:border-[#0A0A0A]"
                >
                  {CATEGORIES.map(cat => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Pricing */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-neutral-700 mb-1">
                  {language === 'ar' ? 'سعر البيع (دينار تونسي)' : 'Retail Price (DT)'} *
                </label>
                <div className="relative">
                  <input
                    type="number"
                    min="1"
                    step="1"
                    required
                    placeholder="79"
                    value={price}
                    onChange={e => setPrice(Number(e.target.value))}
                    className="w-full bg-[#F5F2ED]/40 border border-neutral-300 rounded-xl px-3.5 py-2.5 text-xs font-mono font-bold text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A]"
                  />
                  <span className="absolute right-3.5 top-2.5 text-xs font-bold text-neutral-400">
                    DT
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-700 mb-1">
                  {language === 'ar' ? 'السعر الأصلي قبل التخفيض (اختياري)' : 'Original / Compare Price (Optional)'}
                </label>
                <div className="relative">
                  <input
                    type="number"
                    min="0"
                    step="1"
                    placeholder="99"
                    value={originalPrice || ''}
                    onChange={e => setOriginalPrice(e.target.value ? Number(e.target.value) : undefined)}
                    className="w-full bg-[#F5F2ED]/40 border border-neutral-300 rounded-xl px-3.5 py-2.5 text-xs font-mono text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A]"
                  />
                  <span className="absolute right-3.5 top-2.5 text-xs text-neutral-400">DT</span>
                </div>
              </div>
            </div>

            {/* Badges / Flags */}
            <div className="flex flex-wrap gap-6 pt-1">
              <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
                <input
                  type="checkbox"
                  checked={isNewArrival}
                  onChange={e => setIsNewArrival(e.target.checked)}
                  className="rounded border-neutral-300 text-[#0A0A0A] focus:ring-0 w-4 h-4"
                />
                <span>{language === 'ar' ? 'جديد (New Arrival Badge)' : 'Mark as New Arrival'}</span>
              </label>

              <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
                <input
                  type="checkbox"
                  checked={isBestSeller}
                  onChange={e => setIsBestSeller(e.target.checked)}
                  className="rounded border-neutral-300 text-[#9E824C] focus:ring-0 w-4 h-4"
                />
                <span>{language === 'ar' ? 'الأكثر طلباً (Best Seller Badge)' : 'Mark as Best Seller'}</span>
              </label>
            </div>

            {/* Description */}
            <div>
              <label className="block text-xs font-bold text-neutral-700 mb-1">
                {language === 'ar' ? 'الوصف' : 'Description'}
              </label>
              <textarea
                rows={2}
                placeholder="Product narrative, fabric weight, and silhouette highlights..."
                value={description}
                onChange={e => setDescription(e.target.value)}
                className="w-full bg-[#F5F2ED]/40 border border-neutral-300 rounded-xl p-3 text-xs text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A]"
              />
            </div>

            {/* Details Lines */}
            <div>
              <label className="block text-xs font-bold text-neutral-700 mb-1">
                {language === 'ar' ? 'نقاط المميزات (سطر لكل ميزة)' : 'Bullet Features (One per line)'}
              </label>
              <textarea
                rows={3}
                placeholder="Heavyweight 280 GSM cotton&#10;Relaxed boxy cut&#10;Reinforced seam stitching"
                value={detailsText}
                onChange={e => setDetailsText(e.target.value)}
                className="w-full bg-[#F5F2ED]/40 border border-neutral-300 rounded-xl p-3 text-xs text-[#0A0A0A] font-mono focus:outline-none focus:border-[#0A0A0A]"
              />
            </div>
          </div>

          {/* SIZES & FIT */}
          <div className="space-y-4 pt-2">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#9E824C] border-b border-neutral-100 pb-1.5">
              2. {language === 'ar' ? 'المقاسات والتفصيل' : 'Sizes & Fit Specifications'}
            </h3>

            {/* Available Sizes Toggle */}
            <div>
              <label className="block text-xs font-bold text-neutral-700 mb-2">
                {language === 'ar' ? 'المقاسات المتوفرة' : 'Available Sizes'}
              </label>
              <div className="flex flex-wrap gap-2">
                {ALL_SIZES.map(size => {
                  const active = selectedSizes.includes(size);
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => toggleSize(size)}
                      className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all ${
                        active
                          ? 'bg-[#0A0A0A] text-white shadow-md'
                          : 'bg-neutral-100 text-neutral-400 hover:bg-neutral-200'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Fit type & Model stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#F5F2ED]/60 p-4 rounded-2xl border border-neutral-200">
              <div>
                <label className="block text-[11px] font-bold text-neutral-600 mb-1">Fit Silhouette</label>
                <select
                  value={fitType}
                  onChange={e => setFitType(e.target.value as any)}
                  className="w-full bg-white border border-neutral-300 rounded-lg p-2 text-xs font-semibold"
                >
                  <option value="Slim">Slim</option>
                  <option value="Regular">Regular</option>
                  <option value="Relaxed / Oversized">Relaxed / Oversized</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-neutral-600 mb-1">Model Height</label>
                <input
                  type="text"
                  value={modelHeight}
                  onChange={e => setModelHeight(e.target.value)}
                  className="w-full bg-white border border-neutral-300 rounded-lg p-2 text-xs font-mono"
                  placeholder="182 cm"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-neutral-600 mb-1">Model Weight</label>
                <input
                  type="text"
                  value={modelWeight}
                  onChange={e => setModelWeight(e.target.value)}
                  className="w-full bg-white border border-neutral-300 rounded-lg p-2 text-xs font-mono"
                  placeholder="75 kg"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-neutral-600 mb-1">Model Wearing</label>
                <select
                  value={modelWearing}
                  onChange={e => setModelWearing(e.target.value as Size)}
                  className="w-full bg-white border border-neutral-300 rounded-lg p-2 text-xs font-bold"
                >
                  {ALL_SIZES.map(s => (
                    <option key={s} value={s}>
                      Size {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* COLORS & INVENTORY */}
          <div className="space-y-4 pt-2">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#9E824C] border-b border-neutral-100 pb-1.5">
              3. {language === 'ar' ? 'الألوان والمخزون' : 'Color Variants & Stock Inventory'}
            </h3>

            {/* Quick Presets */}
            <div>
              <label className="block text-xs font-bold text-neutral-700 mb-2">
                {language === 'ar' ? 'أضف من قائمة الألوان الجاهزة' : 'Add Preset Color'}
              </label>
              <div className="flex flex-wrap gap-2">
                {PRESET_COLORS.map(preset => {
                  const alreadyAdded = colors.some(c => c.name.toLowerCase() === preset.name.toLowerCase());
                  return (
                    <button
                      key={preset.name}
                      type="button"
                      disabled={alreadyAdded}
                      onClick={() => handleAddPresetColor(preset)}
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-medium transition-all ${
                        alreadyAdded
                          ? 'opacity-40 bg-neutral-100 border-neutral-200 cursor-not-allowed'
                          : 'bg-white border-neutral-300 hover:border-black'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-neutral-300"
                        style={{ backgroundColor: preset.hex }}
                      />
                      <span>{preset.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Custom Color Input */}
            <div className="flex items-center gap-3 bg-[#F5F2ED]/60 p-3 rounded-2xl border border-neutral-200">
              <input
                type="color"
                value={customColorHex}
                onChange={e => setCustomColorHex(e.target.value)}
                className="w-8 h-8 rounded-lg cursor-pointer border border-neutral-300 p-0"
              />
              <input
                type="text"
                placeholder="Custom Color Name (e.g. Forest Green)"
                value={customColorName}
                onChange={e => setCustomColorName(e.target.value)}
                className="flex-1 bg-white border border-neutral-300 rounded-xl px-3 py-1.5 text-xs text-[#0A0A0A]"
              />
              <button
                type="button"
                onClick={handleAddCustomColor}
                className="bg-[#121212] hover:bg-[#9E824C] text-white font-bold px-4 py-1.5 rounded-xl text-xs uppercase tracking-wider transition-colors cursor-pointer"
              >
                + Add
              </button>
            </div>

            {/* Active Colors & Stock Matrix */}
            <div className="space-y-3">
              <label className="block text-xs font-bold text-neutral-700">
                {language === 'ar' ? 'جدول المخزون حسب اللون والمقاس' : 'Stock Matrix by Color & Size'}
              </label>

              <div className="overflow-x-auto border border-neutral-200 rounded-2xl bg-white">
                <table className="w-full text-xs text-left">
                  <thead className="bg-[#F5F2ED] text-neutral-700 uppercase font-bold border-b border-neutral-200">
                    <tr>
                      <th className="p-3">Color</th>
                      {selectedSizes.map(sz => (
                        <th key={sz} className="p-3 text-center">
                          {sz}
                        </th>
                      ))}
                      <th className="p-3 text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100">
                    {colors.map(col => (
                      <tr key={col.name}>
                        <td className="p-3 font-bold flex items-center gap-2">
                          <span
                            className="w-4 h-4 rounded-full border border-neutral-300 shrink-0"
                            style={{ backgroundColor: col.hex }}
                          />
                          <span>{col.name}</span>
                        </td>

                        {selectedSizes.map(sz => (
                          <td key={sz} className="p-2 text-center">
                            <input
                              type="number"
                              min="0"
                              value={inventory[col.name]?.[sz] ?? 10}
                              onChange={e => handleStockChange(col.name, sz, Number(e.target.value))}
                              className="w-14 bg-[#F5F2ED]/80 border border-neutral-300 rounded-lg p-1.5 text-center font-mono font-bold text-xs"
                            />
                          </td>
                        ))}

                        <td className="p-3 text-center">
                          <button
                            type="button"
                            onClick={() => handleRemoveColor(col.name)}
                            className="text-neutral-400 hover:text-rose-500 p-1"
                            title="Remove color"
                          >
                            <Trash2 className="w-4 h-4 mx-auto" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* IMAGES */}
          <div className="space-y-4 pt-2">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#9E824C] border-b border-neutral-100 pb-1.5 flex items-center justify-between">
              <span>4. {language === 'ar' ? 'صور المنتج' : 'Product Visuals (Image URLs)'}</span>
              <ImageIcon className="w-4 h-4 text-neutral-400" />
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-bold text-neutral-700 mb-1">
                  {language === 'ar' ? 'الصورة الأمامية (الرئيسية)' : 'Front / Cover Image URL'} *
                </label>
                <input
                  type="text"
                  required
                  placeholder="https://... or /assets/..."
                  value={images.front}
                  onChange={e => setImages({ ...images, front: e.target.value })}
                  className="w-full bg-[#F5F2ED]/40 border border-neutral-300 rounded-xl p-2.5 text-xs text-[#0A0A0A] font-mono focus:outline-none focus:border-[#0A0A0A]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-neutral-700 mb-1">
                  {language === 'ar' ? 'صورة الظهر' : 'Back Angle Image URL'}
                </label>
                <input
                  type="text"
                  placeholder="https://... or /assets/..."
                  value={images.back}
                  onChange={e => setImages({ ...images, back: e.target.value })}
                  className="w-full bg-[#F5F2ED]/40 border border-neutral-300 rounded-xl p-2.5 text-xs text-[#0A0A0A] font-mono focus:outline-none focus:border-[#0A0A0A]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-neutral-700 mb-1">
                  {language === 'ar' ? 'صورة الجانب / الموديل' : 'Model Wearing Image URL'}
                </label>
                <input
                  type="text"
                  placeholder="https://... or /assets/..."
                  value={images.model}
                  onChange={e => setImages({ ...images, model: e.target.value })}
                  className="w-full bg-[#F5F2ED]/40 border border-neutral-300 rounded-xl p-2.5 text-xs text-[#0A0A0A] font-mono focus:outline-none focus:border-[#0A0A0A]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-neutral-700 mb-1">
                  {language === 'ar' ? 'صورة تفاصيل القماش' : 'Fabric / Detail Zoom URL'}
                </label>
                <input
                  type="text"
                  placeholder="https://... or /assets/..."
                  value={images.detail}
                  onChange={e => setImages({ ...images, detail: e.target.value })}
                  className="w-full bg-[#F5F2ED]/40 border border-neutral-300 rounded-xl p-2.5 text-xs text-[#0A0A0A] font-mono focus:outline-none focus:border-[#0A0A0A]"
                />
              </div>
            </div>

            {/* Preview image thumbnails */}
            <div className="flex items-center gap-3 pt-2">
              <span className="text-xs text-neutral-500 font-semibold">Live Preview:</span>
              <div className="flex gap-2">
                {[images.front, images.back, images.model].filter(Boolean).map((imgUrl, i) => (
                  <img
                    key={i}
                    src={imgUrl}
                    alt="Preview"
                    className="w-12 h-14 object-cover rounded-lg border border-neutral-300 bg-neutral-100"
                    onError={e => {
                      (e.target as HTMLElement).style.display = 'none';
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-6 border-t border-neutral-200 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 rounded-xl border border-neutral-300 hover:bg-neutral-100 text-neutral-700 text-xs font-bold uppercase tracking-wider transition-colors"
            >
              {language === 'ar' ? 'إلغاء' : 'Cancel'}
            </button>

            <button
              type="submit"
              className="bg-[#121212] hover:bg-[#9E824C] text-white px-8 py-3 rounded-xl text-xs font-black uppercase tracking-widest shadow-xl transition-all hover:-translate-y-0.5 cursor-pointer"
            >
              {isEditing
                ? (language === 'ar' ? 'حفظ التعديلات' : 'Save Changes')
                : (language === 'ar' ? 'نشر المنتج الآن' : 'Publish Product')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
