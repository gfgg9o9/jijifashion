export type Language = 'en' | 'fr' | 'ar';

export interface TranslationDictionary {
  // Common & Navigation
  siteTitle: string;
  tagline: string;
  navShop: string;
  navMen: string;
  navWomen: string;
  navNewArrivals: string;
  navBestSellers: string;
  navOutfits: string;
  genderAll: string;
  genderMen: string;
  genderWomen: string;
  genderUnisex: string;
  shopMenCta: string;
  shopWomenCta: string;
  navSizeGuide: string;
  navDelivery: string;
  navAbout: string;
  navFaq: string;
  navContact: string;
  navAdmin: string;
  searchPlaceholder: string;
  searchTitle: string;
  searchNoResults: string;
  searchQuickLinks: string;
  cartTitle: string;
  cartEmpty: string;
  cartEmptySubtitle: string;
  startShopping: string;
  subtotal: string;
  delivery: string;
  freeDelivery: string;
  deliveryFeeNote: string;
  couponCode: string;
  applyCoupon: string;
  couponApplied: string;
  discount: string;
  total: string;
  checkoutBtn: string;
  viewCart: string;
  continueShopping: string;
  currency: string;
  languageSelect: string;
  autoDetected: string;

  // Announcement Bar
  announcementText: string;

  // Hero Section
  heroPretitle: string;
  heroTitle: string;
  heroTitleAccent: string;
  heroSubtitle: string;
  heroCtaShop: string;
  heroCtaSize: string;
  heroCta: string;
  heroSecondaryCta: string;
  badgeCod: string;
  badgeCodDesc: string;
  badgeDelivery: string;
  badgeDeliveryDesc: string;
  badgeExchange: string;
  badgeExchangeDesc: string;
  badgeQuality: string;
  badgeQualityDesc: string;

  // Sections
  newArrivalsTitle: string;
  newArrivalsSubtitle: string;
  bestSellersTitle: string;
  bestSellersSubtitle: string;
  viewAllProducts: string;
  shopTheLookTitle: string;
  shopTheLookSubtitle: string;
  bundleSave: string;
  addFullLookToBag: string;
  lookTotal: string;
  whyRaqiTitle: string;
  whyRaqiSubtitle: string;
  communityTitle: string;
  communitySubtitle: string;

  // Product Card & Details
  newBadge: string;
  bestSellerBadge: string;
  quickView: string;
  addToBag: string;
  selectSize: string;
  colorLabel: string;
  sizeLabel: string;
  stockLow: string;
  outOfStock: string;
  inStock: string;
  quantityLabel: string;
  buyNowCod: string;
  findMySize: string;
  sizeRecommendationAvailable: string;
  sizeRecommendationBadge: string;
  consultStylistWhatsApp: string;
  tabDescription: string;
  tabDetails: string;
  tabDeliveryPolicy: string;
  tabCare: string;
  tabReviews: string;
  verifiedReviewsTitle: string;
  writeReview: string;
  relatedProducts: string;

  // Size Assistant Modal
  sizeAssistantTitle: string;
  sizeAssistantSubtitle: string;
  yourHeight: string;
  yourWeight: string;
  yourFitPreference: string;
  fitSlim: string;
  fitSlimDesc: string;
  fitRegular: string;
  fitRegularDesc: string;
  fitOversized: string;
  fitOversizedDesc: string;
  recommendedSizeHeading: string;
  recommendedSizeReason: string;
  applySizeToProduct: string;
  addWithRecommendedSize: string;
  askStylistConfirm: string;

  // Checkout Page
  checkoutHeading: string;
  checkoutSubheading: string;
  codNotice: string;
  customerInfoHeading: string;
  fullNameLabel: string;
  fullNamePlaceholder: string;
  phoneLabel: string;
  phonePlaceholder: string;
  altPhoneLabel: string;
  governorateLabel: string;
  governoratePlaceholder: string;
  cityLabel: string;
  cityPlaceholder: string;
  addressLabel: string;
  addressPlaceholder: string;
  notesLabel: string;
  notesPlaceholder: string;
  whatsappOptInText: string;
  orderSummaryHeading: string;
  placeOrderBtn: string;
  placingOrder: string;
  secureCodGuarantee: string;

  // Order Confirmation
  thankYouHeading: string;
  orderNumberLabel: string;
  phoneConfirmationNotice: string;
  deliveryAddressHeading: string;
  paymentMethodCod: string;
  orderedItemsHeading: string;
  backToHome: string;
  trackWhatsAppBtn: string;

  // Footer & Policies
  footerAboutText: string;
  footerQuickLinks: string;
  footerCustomerCare: string;
  footerContactText: string;
  footerRights: string;
  deliveryTimeEstimate: string;
  tunisiaGovernoratesCoverage: string;

  // Toast Messages
  toastAddedToBag: string;
  toastWishlistAdded: string;
  toastWishlistRemoved: string;
  toastCouponSuccess: string;
  toastCouponError: string;
  toastOrderSuccess: string;

  // User Account & My Orders
  myAccount: string;
  myOrders: string;
  trackOrders: string;
  orderLookup: string;
  orderLookupDesc: string;
  searchByPhoneOrNumber: string;
  activeOrders: string;
  pastOrders: string;
  noOrdersFound: string;
  noOrdersFoundDesc: string;
  viewDetailsAndTrack: string;
  deliveryTracker: string;
  trackingTimeline: string;
  estimatedArrival: string;
  courierDeliveryNote: string;
  contactSupportWhatsApp: string;
  callSupportPhone: string;
  orderStatusNew: string;
  orderStatusConfirmed: string;
  orderStatusPreparing: string;
  orderStatusShipped: string;
  orderStatusDelivered: string;
  orderStatusUnreachable: string;
  orderStatusCancelled: string;
  orderStatusReturned: string;
  accountProfile: string;
  saveProfileSuccess: string;
  cartContinueShopping: string;

  // Additional Cart, Filter & Checkout UI Keys
  cartSubtotal: string;
  cartDelivery: string;
  cartFreeDelivery: string;
  cartTotal: string;
  cartCheckout: string;
  cartSummary: string;
  cartRemove: string;
  filterColor: string;
  filterSize: string;
  checkoutTitle: string;
  checkoutSubtitle: string;
  checkoutStep1: string;
  checkoutStep2: string;
  checkoutFullName: string;
  checkoutPhone: string;
  checkoutAltPhone: string;
  checkoutGov: string;
  checkoutCity: string;
  checkoutAddress: string;
  checkoutNotes: string;
  checkoutPromoCode: string;
  checkoutApply: string;
  checkoutTotalDue: string;
  checkoutConfirmBtn: string;
  saveDetails: string;
}

export const translations: Record<Language, TranslationDictionary> = {
  // -------------------------------------------------------------
  // ENGLISH
  // -------------------------------------------------------------
  en: {
    siteTitle: 'jiji Fahion',
    tagline: 'Define Your Style',
    navShop: 'Shop All',
    navMen: 'Men',
    navWomen: 'Women',
    navNewArrivals: 'New Arrivals',
    navBestSellers: 'Best Sellers',
    navOutfits: 'Shop Looks',
    genderAll: 'All Collections',
    genderMen: 'Men',
    genderWomen: 'Women',
    genderUnisex: 'Unisex',
    shopMenCta: 'Shop Men',
    shopWomenCta: 'Shop Women',
    navSizeGuide: 'Size Guide',
    navDelivery: 'Delivery & COD',
    navAbout: 'About Us',
    navFaq: 'FAQ',
    navContact: 'Contact',
    navAdmin: 'Admin CRM',
    searchPlaceholder: 'Search blazers, overshirts, dresses, boxy tees, trousers...',
    searchTitle: 'Search Catalog',
    searchNoResults: 'No garments found matching your search.',
    searchQuickLinks: 'Quick Categories:',
    cartTitle: 'Your Bag',
    cartEmpty: 'Your bag is empty',
    cartEmptySubtitle: 'Explore our latest drops and elevate your daily silhouette.',
    startShopping: 'Explore Catalog',
    subtotal: 'Subtotal',
    delivery: 'Delivery',
    freeDelivery: 'FREE',
    deliveryFeeNote: 'Free shipping on orders over 150 DT across all 24 governorates.',
    couponCode: 'Promo Code',
    applyCoupon: 'Apply',
    couponApplied: 'Discount applied',
    discount: 'Discount',
    total: 'Total',
    checkoutBtn: 'Proceed to COD Checkout',
    viewCart: 'View Bag',
    continueShopping: 'Continue Shopping',
    currency: 'DT',
    languageSelect: 'Language',
    autoDetected: 'Auto-detected',

    announcementText: 'FREE DELIVERY ACROSS TUNISIA OVER 150 DT • 100% CASH ON DELIVERY • 7-DAY EASY EXCHANGE',

    heroPretitle: 'MEN & WOMEN COLLECTION • TUNISIA',
    heroTitle: 'DEFINE YOUR',
    heroTitleAccent: 'SILHOUETTE',
    heroSubtitle: 'Contemporary menswear and womenswear crafted with heavyweight natural cottons and linen blends, tailored proportions, and Cash on Delivery across all 24 governorates.',
    heroCtaShop: 'EXPLORE COLLECTION',
    heroCtaSize: 'SMART SIZE GUIDE',
    heroCta: 'EXPLORE ALL',
    heroSecondaryCta: 'DISCOVER THE HOUSE',
    badgeCod: 'Cash On Delivery',
    badgeCodDesc: 'Inspect upon arrival',
    badgeDelivery: '24/48h Shipping',
    badgeDeliveryDesc: 'All 24 governorates',
    badgeExchange: '7-Day Easy Exchange',
    badgeExchangeDesc: 'Hassle-free doorstep swap',
    badgeQuality: 'Heavyweight GSM',
    badgeQualityDesc: 'Premium dense cotton',

    newArrivalsTitle: 'NEW ARRIVALS',
    newArrivalsSubtitle: 'Fresh silhouettes designed for effortless layering and modern presence.',
    bestSellersTitle: 'BEST SELLERS',
    bestSellersSubtitle: 'The garments most trusted and worn by our Tunisian community.',
    viewAllProducts: 'View All Pieces',
    shopTheLookTitle: 'CURATED OUTFITS',
    shopTheLookSubtitle: 'Complete styled combinations. Bundle all pieces together and save 15%.',
    bundleSave: 'Bundle & Save 15%',
    addFullLookToBag: 'Add Full Look to Bag',
    lookTotal: 'Bundle Price',
    whyRaqiTitle: 'THE jiji Fahion STANDARD',
    whyRaqiSubtitle: 'Built in Tunisia with uncompromising quality, transparent sizing, and customer-first service.',
    communityTitle: 'WORN BY THE COMMUNITY',
    communitySubtitle: 'Tag @jijifahion.tn to be featured in our style lookbook.',

    newBadge: 'NEW DROP',
    bestSellerBadge: 'BESTSELLER',
    quickView: 'Quick View',
    addToBag: 'Add to Bag',
    selectSize: 'Select Size',
    colorLabel: 'Color',
    sizeLabel: 'Size',
    stockLow: 'Only few left in stock!',
    outOfStock: 'Out of Stock',
    inStock: 'In Stock (Ships in 24h)',
    quantityLabel: 'Quantity',
    buyNowCod: 'Express Buy (COD)',
    findMySize: 'FIND MY SIZE',
    sizeRecommendationAvailable: 'Personalized fit assistant ready',
    sizeRecommendationBadge: 'Recommended Fit',
    consultStylistWhatsApp: 'Ask Stylist on WhatsApp',
    tabDescription: 'Description',
    tabDetails: 'Details & Fabric',
    tabDeliveryPolicy: 'Delivery & Exchange',
    tabCare: 'Care Guide',
    tabReviews: 'Customer Reviews',
    verifiedReviewsTitle: 'Verified Client Reviews',
    writeReview: 'Write a Review',
    relatedProducts: 'You May Also Like',

    sizeAssistantTitle: 'SMART SIZE ASSISTANT',
    sizeAssistantSubtitle: 'Get the exact recommended size tailored to your height, weight, and preferred drape.',
    yourHeight: 'Height',
    yourWeight: 'Weight',
    yourFitPreference: 'Fit Preference',
    fitSlim: 'Slim Fit',
    fitSlimDesc: 'Closer to body, clean tailored cut',
    fitRegular: 'Regular Fit',
    fitRegularDesc: 'Balanced daily comfort',
    fitOversized: 'Oversized / Boxy',
    fitOversizedDesc: 'Relaxed streetwear drape with dropped shoulders',
    recommendedSizeHeading: 'Your Recommended Size',
    recommendedSizeReason: 'Why this size fits you best:',
    applySizeToProduct: 'Apply Size to Garment',
    addWithRecommendedSize: 'Add to Bag with Recommended Size',
    askStylistConfirm: 'Confirm Fit with Stylist on WhatsApp',

    checkoutHeading: 'EXPRESS CASH ON DELIVERY',
    checkoutSubheading: 'Order in under 30 seconds. No credit card required. Pay cash when driver arrives.',
    codNotice: '100% Cash on Delivery: Inspect your items before paying.',
    customerInfoHeading: 'Recipient Information',
    fullNameLabel: 'Full Name',
    fullNamePlaceholder: 'e.g. Yassine Mansour',
    phoneLabel: 'Phone Number (Tunisia)',
    phonePlaceholder: 'e.g. 55 123 456',
    altPhoneLabel: 'Secondary Phone (Optional)',
    governorateLabel: 'Governorate',
    governoratePlaceholder: 'Select your governorate',
    cityLabel: 'City / Delegation',
    cityPlaceholder: 'e.g. La Marsa, Ennasr, Sousse...',
    addressLabel: 'Exact Street Address',
    addressPlaceholder: 'Building, Floor, Appt, Street details...',
    notesLabel: 'Delivery Instructions (Optional)',
    notesPlaceholder: 'e.g. Call before arrival, deliver after 2 PM...',
    whatsappOptInText: 'Send me order confirmation & dispatch updates via WhatsApp',
    orderSummaryHeading: 'Order Summary',
    placeOrderBtn: 'CONFIRM ORDER (PAY ON ARRIVAL)',
    placingOrder: 'Processing your order...',
    secureCodGuarantee: 'Our team will call your phone to verify before dispatching the driver.',

    thankYouHeading: 'THANK YOU',
    orderNumberLabel: 'Order Ref',
    phoneConfirmationNotice: 'Our dispatch department will call your phone within a few hours to confirm your address and schedule delivery.',
    deliveryAddressHeading: 'Delivery Destination',
    paymentMethodCod: 'Cash on Delivery (Paiement à la livraison)',
    orderedItemsHeading: 'Ordered Items',
    backToHome: 'Return to Store',
    trackWhatsAppBtn: 'Confirm Instantly on WhatsApp',

    footerAboutText: 'jiji Fahion is a contemporary Tunisian fashion house crafting tailored essentials for men and women with enduring natural fabrics and architectural simplicity.',
    footerQuickLinks: 'Quick Links',
    footerCustomerCare: 'Client Support',
    footerContactText: 'Tunis, Tunisia • Mon-Sat 9AM-8PM',
    footerRights: 'All rights reserved.',
    deliveryTimeEstimate: '24h in Greater Tunis • 48h for all other governorates',
    tunisiaGovernoratesCoverage: 'Delivering to all 24 Tunisian Governorates with Cash on Delivery',

    toastAddedToBag: 'Added to your bag',
    toastWishlistAdded: 'Saved to wishlist',
    toastWishlistRemoved: 'Removed from wishlist',
    toastCouponSuccess: 'Coupon code applied successfully!',
    toastCouponError: 'Invalid coupon code or minimum order not met.',
    toastOrderSuccess: 'Order placed successfully! We will call you soon.',

    // User Account & My Orders
    myAccount: 'My Account',
    myOrders: 'My Orders',
    trackOrders: 'Track Delivery',
    orderLookup: 'Look Up Orders by Phone',
    orderLookupDesc: 'Enter your phone number or order number to see all previous orders and real-time delivery status.',
    searchByPhoneOrNumber: 'Search by phone (+216 ...) or order # (JIJI-...)',
    activeOrders: 'Active Deliveries',
    pastOrders: 'Delivered / Past',
    noOrdersFound: 'No orders found',
    noOrdersFoundDesc: 'You haven’t placed an order yet or no orders match your search.',
    viewDetailsAndTrack: 'View Tracking & Details',
    deliveryTracker: 'Live Delivery Tracker',
    trackingTimeline: 'Tracking Timeline',
    estimatedArrival: 'Estimated Delivery',
    courierDeliveryNote: 'Package dispatched from Tunis Atelier via express courier with Cash On Delivery.',
    contactSupportWhatsApp: 'Chat with Courier Support on WhatsApp',
    callSupportPhone: 'Call Support (+216 55 123 456)',
    orderStatusNew: 'Order Received',
    orderStatusConfirmed: 'Confirmed by Phone',
    orderStatusPreparing: 'Preparing at Atelier',
    orderStatusShipped: 'Out with Courier',
    orderStatusDelivered: 'Delivered & Paid',
    orderStatusUnreachable: 'Attempted Delivery',
    orderStatusCancelled: 'Cancelled',
    orderStatusReturned: 'Returned',
    accountProfile: 'Delivery Profile',
    saveProfileSuccess: 'Delivery details saved for future fast orders',
    cartContinueShopping: 'Continue Shopping',
    cartSubtotal: 'Subtotal',
    cartDelivery: 'Delivery Fee',
    cartFreeDelivery: 'FREE',
    cartTotal: 'Total',
    cartCheckout: 'Proceed to COD Checkout',
    cartSummary: 'Order Summary',
    cartRemove: 'Remove',
    filterColor: 'Color',
    filterSize: 'Size',
    checkoutTitle: 'Express COD Checkout',
    checkoutSubtitle: 'Pay cash on delivery after parcel inspection. Zero credit card needed.',
    checkoutStep1: 'Recipient Information',
    checkoutStep2: 'Delivery Address',
    checkoutFullName: 'Full Name',
    checkoutPhone: 'Phone Number',
    checkoutAltPhone: 'Secondary Phone (Optional)',
    checkoutGov: 'Governorate',
    checkoutCity: 'City / Delegation',
    checkoutAddress: 'Street Address',
    checkoutNotes: 'Delivery Instructions',
    checkoutPromoCode: 'Promo Code',
    checkoutApply: 'Apply',
    checkoutTotalDue: 'Total Cash Due',
    checkoutConfirmBtn: 'Confirm Order (Pay Cash)',
    saveDetails: 'Save Details'
  },

  // -------------------------------------------------------------
  // FRENCH (Français)
  // -------------------------------------------------------------
  fr: {
    siteTitle: 'jiji Fahion',
    tagline: 'Définissez Votre Style',
    navShop: 'Boutique',
    navMen: 'Homme',
    navWomen: 'Femme',
    navNewArrivals: 'Nouveautés',
    navBestSellers: 'Meilleures Ventes',
    navOutfits: 'Looks & Ensembles',
    genderAll: 'Toute la Collection',
    genderMen: 'Homme',
    genderWomen: 'Femme',
    genderUnisex: 'Unisexe',
    shopMenCta: 'Collection Homme',
    shopWomenCta: 'Collection Femme',
    navSizeGuide: 'Guide des Tailles',
    navDelivery: 'Livraison & COD',
    navAbout: 'À Propos',
    navFaq: 'FAQ',
    navContact: 'Contact',
    navAdmin: 'Administration',
    searchPlaceholder: 'Rechercher blazer, surchemise, robe, pantalon, t-shirt...',
    searchTitle: 'Recherche dans le catalogue',
    searchNoResults: 'Aucun article trouvé pour cette recherche.',
    searchQuickLinks: 'Catégories rapides :',
    cartTitle: 'Votre Panier',
    cartEmpty: 'Votre panier est vide',
    cartEmptySubtitle: 'Découvrez nos dernières créations et sublimez votre silhouette.',
    startShopping: 'Explorer la Boutique',
    subtotal: 'Sous-total',
    delivery: 'Livraison',
    freeDelivery: 'GRATUITE',
    deliveryFeeNote: 'Livraison offerte dès 150 DT sur les 24 gouvernorats.',
    couponCode: 'Code Promo',
    applyCoupon: 'Appliquer',
    couponApplied: 'Remise appliquée',
    discount: 'Remise',
    total: 'Total',
    checkoutBtn: 'Commander (Paiement à la Livraison)',
    viewCart: 'Voir le Panier',
    continueShopping: 'Continuer mes achats',
    currency: 'DT',
    languageSelect: 'Langue',
    autoDetected: 'Détectée automatiquement',

    announcementText: 'LIVRAISON GRATUITE SUR TOUTE LA TUNISIE DÈS 150 DT • PAIEMENT À LA LIVRAISON (COD) • ÉCHANGE 7 JOURS',

    heroPretitle: 'COLLECTION HOMME & FEMME • TUNISIE',
    heroTitle: 'DÉFINISSEZ VOTRE',
    heroTitleAccent: 'ALLURE',
    heroSubtitle: 'Prêt-à-porter contemporain homme et femme confectionné en lin et cotons haute densité. Coupes architecturales et paiement en espèces à la livraison dans toute la Tunisie.',
    heroCtaShop: 'DÉCOUVRIR LA COLLECTION',
    heroCtaSize: 'CALCULER MA TAILLE',
    heroCta: 'VOIR LA COLLECTION',
    heroSecondaryCta: 'NOTRE HISTOIRE',
    badgeCod: 'Paiement à la Livraison',
    badgeCodDesc: 'Payez en espèces après inspection',
    badgeDelivery: 'Livraison 24/48h',
    badgeDeliveryDesc: 'Dans les 24 gouvernorats',
    badgeExchange: 'Échange Facile 7 Jours',
    badgeExchangeDesc: 'À votre domicile sans tracas',
    badgeQuality: 'Grammage Lourd (GSM)',
    badgeQualityDesc: 'Coton dense de qualité supérieure',

    newArrivalsTitle: 'NOUVEAUTÉS',
    newArrivalsSubtitle: 'Nouvelles coupes et matières pour composer des silhouettes affirmées.',
    bestSellersTitle: 'MEILLEURES VENTES',
    bestSellersSubtitle: 'Les pièces incontournables plébiscitées par la communauté jiji Fahion en Tunisie.',
    viewAllProducts: 'Voir tous les articles',
    shopTheLookTitle: 'LOOKS & ENSEMBLES',
    shopTheLookSubtitle: 'Tenues complètes coordonnées. Commandez l’ensemble et bénéficiez de -15%.',
    bundleSave: 'Pack Complet : -15%',
    addFullLookToBag: 'Ajouter le Look au Panier',
    lookTotal: 'Prix du Pack',
    whyRaqiTitle: 'LE STANDARD jiji Fahion',
    whyRaqiSubtitle: 'Conçu en Tunisie avec un savoir-faire exigeant, un taillage précis et un service client dévoué.',
    communityTitle: 'PORTÉ PAR LA COMMUNAUTÉ',
    communitySubtitle: 'Mentionnez @jijifahion.tn sur Instagram pour figurer dans notre lookbook.',

    newBadge: 'NOUVEAUTÉ',
    bestSellerBadge: 'TOP VENTE',
    quickView: 'Aperçu Rapide',
    addToBag: 'Ajouter au Panier',
    selectSize: 'Choisir la Taille',
    colorLabel: 'Couleur',
    sizeLabel: 'Taille',
    stockLow: 'Plus que quelques pièces !',
    outOfStock: 'Épuisé',
    inStock: 'En stock (Expédition sous 24h)',
    quantityLabel: 'Quantité',
    buyNowCod: 'Commander Direct (COD)',
    findMySize: 'TROUVER MA TAILLE',
    sizeRecommendationAvailable: 'Simulateur de taille personnalisé',
    sizeRecommendationBadge: 'Taille Conseillée',
    consultStylistWhatsApp: 'Conseil Styliste sur WhatsApp',
    tabDescription: 'Description',
    tabDetails: 'Détails & Matière',
    tabDeliveryPolicy: 'Livraison & Échange',
    tabCare: 'Entretien',
    tabReviews: 'Avis Clients',
    verifiedReviewsTitle: 'Avis Clients Vérifiés',
    writeReview: 'Laisser un avis',
    relatedProducts: 'Vous pourriez aussi aimer',

    sizeAssistantTitle: 'ASSISTANT TAILLE INTELLIGENT',
    sizeAssistantSubtitle: 'Obtenez la recommandation exacte selon votre taille, poids et coupe souhaitée.',
    yourHeight: 'Votre Taille',
    yourWeight: 'Votre Poids',
    yourFitPreference: 'Coupe Souhaitée',
    fitSlim: 'Coupe Slim',
    fitSlimDesc: 'Ajustée près du corps',
    fitRegular: 'Coupe Regular',
    fitRegularDesc: 'Équilibrée et confortable au quotidien',
    fitOversized: 'Coupe Oversized',
    fitOversizedDesc: 'Ample, tombé streetwear et épaules basses',
    recommendedSizeHeading: 'Votre Taille Recommandée',
    recommendedSizeReason: 'Pourquoi cette taille vous convient :',
    applySizeToProduct: 'Appliquer cette taille',
    addWithRecommendedSize: 'Ajouter au panier avec cette taille',
    askStylistConfirm: 'Valider avec un styliste sur WhatsApp',

    checkoutHeading: 'COMMANDE EXPRESS EN CASH',
    checkoutSubheading: 'Commandez en 30 secondes sans carte bancaire. Payez le livreur en espèces.',
    codNotice: 'Paiement 100% à la livraison (COD) : vérifiez votre colis avant de régler.',
    customerInfoHeading: 'Informations de Livraison',
    fullNameLabel: 'Nom & Prénom',
    fullNamePlaceholder: 'ex : Yassine Mansour',
    phoneLabel: 'Numéro de Téléphone (Tunisie)',
    phonePlaceholder: 'ex : 55 123 456',
    altPhoneLabel: 'Numéro alternatif (Facultatif)',
    governorateLabel: 'Gouvernorat',
    governoratePlaceholder: 'Sélectionnez votre gouvernorat',
    cityLabel: 'Ville / Délégation',
    cityPlaceholder: 'ex : La Marsa, Ennasr, Sousse...',
    addressLabel: 'Adresse exacte de livraison',
    addressPlaceholder: 'Bâtiment, Étage, Appartement, Rue...',
    notesLabel: 'Instructions pour le livreur (Facultatif)',
    notesPlaceholder: 'ex : Appeler avant d’arriver, disponible après 14h...',
    whatsappOptInText: 'Recevoir le suivi et la confirmation de livraison par WhatsApp',
    orderSummaryHeading: 'Récapitulatif de Commande',
    placeOrderBtn: 'CONFIRMER MA COMMANDE (PAYER À LA LIVRAISON)',
    placingOrder: 'Validation en cours...',
    secureCodGuarantee: 'Notre équipe vous appellera par téléphone pour confirmer votre commande avant l’expédition.',

    thankYouHeading: 'MERCI',
    orderNumberLabel: 'N° Commande',
    phoneConfirmationNotice: 'Notre équipe d’expédition va vous appeler dans quelques heures pour confirmer votre adresse avant le départ du livreur.',
    deliveryAddressHeading: 'Adresse de Livraison',
    paymentMethodCod: 'Paiement en espèces à la livraison (COD)',
    orderedItemsHeading: 'Articles Commandés',
    backToHome: 'Retour à la Boutique',
    trackWhatsAppBtn: 'Confirmer Directement sur WhatsApp',

    footerAboutText: 'jiji Fahion est une maison de prêt-à-porter tunisienne pour homme et femme dédiée aux matières nobles et aux silhouettes architecturales.',
    footerQuickLinks: 'Navigation',
    footerCustomerCare: 'Service Client',
    footerContactText: 'Tunis, Tunisie • Lun-Sam 9h-20h',
    footerRights: 'Tous droits réservés.',
    deliveryTimeEstimate: '24h sur le Grand Tunis • 48h sur le reste de la Tunisie',
    tunisiaGovernoratesCoverage: 'Livraison sur les 24 gouvernorats tunisiens avec paiement à la livraison',

    toastAddedToBag: 'Ajouté au panier',
    toastWishlistAdded: 'Ajouté aux favoris',
    toastWishlistRemoved: 'Retiré des favoris',
    toastCouponSuccess: 'Code promo appliqué avec succès !',
    toastCouponError: 'Code invalide ou montant minimum non atteint.',
    toastOrderSuccess: 'Commande enregistrée ! Nous allons vous appeler.',

    // User Account & My Orders
    myAccount: 'Mon Compte',
    myOrders: 'Mes Commandes',
    trackOrders: 'Suivi de Livraison',
    orderLookup: 'Retrouver mes commandes par Téléphone',
    orderLookupDesc: 'Entrez votre numéro de téléphone tunisien ou n° de commande pour voir vos commandes précédentes et le statut du livreur.',
    searchByPhoneOrNumber: 'Rechercher par tél (+216 ...) ou réf (JIJI-...)',
    activeOrders: 'Livraisons en Cours',
    pastOrders: 'Livrées / Historique',
    noOrdersFound: 'Aucune commande trouvée',
    noOrdersFoundDesc: 'Vous n’avez pas encore passé de commande ou aucun résultat ne correspond.',
    viewDetailsAndTrack: 'Suivre la livraison & détails',
    deliveryTracker: 'Suivi de Livraison en Direct',
    trackingTimeline: 'Étapes d’Acheminement',
    estimatedArrival: 'Délai Estimé',
    courierDeliveryNote: 'Colis expédié depuis notre atelier de Tunis via coursier express avec paiement à la réception.',
    contactSupportWhatsApp: 'Contacter le service livraison sur WhatsApp',
    callSupportPhone: 'Appeler le support (+216 55 123 456)',
    orderStatusNew: 'Commande Reçue',
    orderStatusConfirmed: 'Confirmée par Téléphone',
    orderStatusPreparing: 'Préparation à l’Atelier',
    orderStatusShipped: 'Avec le Livreur',
    orderStatusDelivered: 'Livrée & Payée',
    orderStatusUnreachable: 'Tentative de Livraison',
    orderStatusCancelled: 'Annulée',
    orderStatusReturned: 'Retournée',
    accountProfile: 'Coordonnées de Livraison',
    saveProfileSuccess: 'Coordonnées enregistrées pour vos prochaines commandes rapides',
    cartContinueShopping: 'Continuer mes achats',
    cartSubtotal: 'Sous-total',
    cartDelivery: 'Livraison',
    cartFreeDelivery: 'GRATUITE',
    cartTotal: 'Total',
    cartCheckout: 'Passer la commande (COD)',
    cartSummary: 'Récapitulatif',
    cartRemove: 'Retirer',
    filterColor: 'Couleur',
    filterSize: 'Taille',
    checkoutTitle: 'Commande Express (COD)',
    checkoutSubtitle: 'Payez en espèces à la livraison après inspection. Aucune carte bancaire requise.',
    checkoutStep1: 'Informations Client',
    checkoutStep2: 'Adresse de Livraison',
    checkoutFullName: 'Nom & Prénom',
    checkoutPhone: 'Numéro de Téléphone',
    checkoutAltPhone: 'Téléphone Secondaire (Optionnel)',
    checkoutGov: 'Gouvernorat',
    checkoutCity: 'Ville / Délégation',
    checkoutAddress: 'Adresse Complète',
    checkoutNotes: 'Instructions de Livraison',
    checkoutPromoCode: 'Code Promo',
    checkoutApply: 'Appliquer',
    checkoutTotalDue: 'Total à Payer',
    checkoutConfirmBtn: 'Confirmer la Commande (COD)',
    saveDetails: 'Enregistrer'
  },

  // -------------------------------------------------------------
  // ARABIC (Tunisian Dialect / Derja Tounsia - تونسية)
  // -------------------------------------------------------------
  ar: {
    siteTitle: 'جيجي فاشن | jiji Fahion',
    tagline: 'عرّف ستايلك وخوذ راحتك',
    navShop: 'الكوليكسيون الكل',
    navMen: 'الرجال',
    navWomen: 'النساء',
    navNewArrivals: 'جديد الكوليكسيون',
    navBestSellers: 'أكثر مبيعات',
    navOutfits: 'لوكات وتنسيقات',
    genderAll: 'الكل (رجال ونساء)',
    genderMen: 'الرجال',
    genderWomen: 'النساء',
    genderUnisex: 'للجنسين',
    shopMenCta: 'تسوّق للرجال',
    shopWomenCta: 'تسوّق للنساء',
    navSizeGuide: 'دليل القياسات',
    navDelivery: 'التوصيل والدفع',
    navAbout: 'شكون نحنا',
    navFaq: 'الأسئلة الشائعة',
    navContact: 'اتصل بينا',
    navAdmin: 'لوحة الإدارة',
    searchPlaceholder: 'لوّج على بلايزر، فستان، سورتيش، تريكو، سروال...',
    searchTitle: 'البحث في الكتالوج',
    searchNoResults: 'ما لقينا حتى قطعة مطابقة لبحثك.',
    searchQuickLinks: 'أقسام سريعة:',
    cartTitle: 'قفتك',
    cartEmpty: 'قفتك ما زالت فارغة',
    cartEmptySubtitle: 'تفضل تفرّج في جديد الكوليكسيون واختار اللوك اللي يواتيك.',
    startShopping: 'اكتشف الكوليكسيون',
    subtotal: 'المجموع الجزئي',
    delivery: 'التوصيل',
    freeDelivery: 'بلاش (مجاني)',
    deliveryFeeNote: 'توصيل مجاني لكامل تراب الجمهورية (24 ولاية) ابتداءً من 150 د.ت.',
    couponCode: 'كود برومو',
    applyCoupon: 'طبّق الكود',
    couponApplied: 'تم تطبيق التخفيض',
    discount: 'التخفيض',
    total: 'المجموع الجملي',
    checkoutBtn: 'كمّل الكوموند (الدفع كاش عند الاستلام)',
    viewCart: 'شوف القفة',
    continueShopping: 'كمّل التسوّق',
    currency: 'د.ت',
    languageSelect: 'اللغة',
    autoDetected: 'تم التعرّف تلقائياً',

    announcementText: 'توصيل بلاش لكامل تراب تونس ابتداءً من 150 د.ت • الخلاص كاش عند الاستلام • التبديل ساهل في 7 أيام',

    heroPretitle: 'كوليكسيون الرجال والنساء • تونس',
    heroTitle: 'عرّف ستايلك',
    heroTitleAccent: 'بأناقة وراحة',
    heroSubtitle: 'أزياء عصرية للرجال والنساء بأقمشة قطن وكتان عالية الجودة وقصات راقية. التوصيل لباب الدار والدفع كاش في الـ 24 ولاية.',
    heroCtaShop: 'اكتشف الكوليكسيون',
    heroCtaSize: 'احسب قياسك بالدقة',
    heroCta: 'تصفح المجموعة',
    heroSecondaryCta: 'قصة الدار',
    badgeCod: 'الدفع عند الاستلام',
    badgeCodDesc: 'شوف وقيس واخلص كاش',
    badgeDelivery: 'ديلفري 24/48 ساعة',
    badgeDeliveryDesc: 'لكامل الـ 24 ولاية',
    badgeExchange: 'تبديل ساهل في 7 أيام',
    badgeExchangeDesc: 'نبدلولك لباب الدار',
    badgeQuality: 'قطن سميك وثقيل',
    badgeQualityDesc: 'جودة تدوم وتلبس بالمرتاح',

    newArrivalsTitle: 'جديد الكوليكسيون',
    newArrivalsSubtitle: 'قطع جديدة بقصات معاصرة تعطيك ثقة وحضور في كل بلاصة.',
    bestSellersTitle: 'الأكثر طلباً ومبيعاً',
    bestSellersSubtitle: 'القطع المفضلة عند حرفائنا في كامل أنحاء تونس.',
    viewAllProducts: 'شوف القطع الكل',
    shopTheLookTitle: 'لوكات وتنسيقات كاملة',
    shopTheLookSubtitle: 'لبسة متناسقة وحاضرة. خوذ اللوك كامل واربح 15% تخفيض.',
    bundleSave: 'تخفيض الباك: 15% أقل',
    addFullLookToBag: 'حط اللوك كامل في القفة',
    lookTotal: 'سوم اللوك كامل',
    whyRaqiTitle: 'علاش تختار جيجي فاشن؟',
    whyRaqiSubtitle: 'صنع في تونس بحب وإتقان، قياسات مضبوطة وخدمة حريف قريبة منك ديما.',
    communityTitle: 'ستايل حرفائنا في تونس',
    communitySubtitle: 'طاقينا في إنستغرام @jijifahion.tn باش تظهر في صفحتنا.',

    newBadge: 'جديد',
    bestSellerBadge: 'أكثر مبيعاً',
    quickView: 'نظرة سريعة',
    addToBag: 'حط في القفة',
    selectSize: 'اختار القياس',
    colorLabel: 'اللون',
    sizeLabel: 'القياس',
    stockLow: 'قعدو كعبات برك في الستوك!',
    outOfStock: 'وفات الكمية',
    inStock: 'متوفر (يخرج في 24 ساعة)',
    quantityLabel: 'الكمية',
    buyNowCod: 'كموندي توا (الدفع كاش)',
    findMySize: 'عاوني نختار قياسي',
    sizeRecommendationAvailable: 'حاسبة القياس الدقيقة متوفرة',
    sizeRecommendationBadge: 'القياس المنصوح بيه',
    consultStylistWhatsApp: 'اسأل ستايليست على الواتساب',
    tabDescription: 'الوصف',
    tabDetails: 'المادة والتفاصيل',
    tabDeliveryPolicy: 'التوصيل والتبديل',
    tabCare: 'طريقة الغسيل',
    tabReviews: 'آراء الحرفاء',
    verifiedReviewsTitle: 'تقييمات موثقة من حرفائنا',
    writeReview: 'أكتب رايك في القطعة',
    relatedProducts: 'قطع تنجم تعجبك زادة',

    sizeAssistantTitle: 'مساعد القياس الذكي',
    sizeAssistantSubtitle: 'دخل طولك ووزنك ونوع القصّة اللي تفضلها ونعطيوك القياس المريgل ليك بالضبط.',
    yourHeight: 'طولك (بالسنتمتر)',
    yourWeight: 'وزنك (بالكيلوغرام)',
    yourFitPreference: 'نوع القصّة اللي تحبها',
    fitSlim: 'قصّة سليم (لاصقة شوي)',
    fitSlimDesc: 'مفصلة على البدن ونظيفة',
    fitRegular: 'قصّة عادية (ستاندار)',
    fitRegularDesc: 'مريحة ومتوازنة لكل يوم',
    fitOversized: 'قصّة أوفرسايز (واسعة)',
    fitOversizedDesc: 'أكتاف طايحة وستايل ستريتوير عريض',
    recommendedSizeHeading: 'القياس اللي يواتيك',
    recommendedSizeReason: 'علاش هالقياس هو الأنسب ليك:',
    applySizeToProduct: 'ثبّت هالقياس',
    addWithRecommendedSize: 'حط في القفة بالقياس المنصوح بيه',
    askStylistConfirm: 'ثبّت مع ستايليست في الواتساب',

    checkoutHeading: 'تأكيد الكوموند في 30 ثانية',
    checkoutSubheading: 'بلا بطاقة بنكية. عمّر معلوماتك وادفع كاش كي يجيك الليفرور لباب الدار.',
    codNotice: '100% الدفع عند الاستلام كاش: تفرّج في سلعتك وقيسها ومبعد اخلص.',
    customerInfoHeading: 'معلومات التوصيل',
    fullNameLabel: 'الاسم واللقب',
    fullNamePlaceholder: 'مثلاً: ياسين منصور',
    phoneLabel: 'رقم الهاتف الجوال',
    phonePlaceholder: 'مثلاً: 55 123 456',
    altPhoneLabel: 'رقم هاتف ثاني (اختياري)',
    governorateLabel: 'الولاية',
    governoratePlaceholder: 'اختار ولايتك',
    cityLabel: 'المدينة / المعتمدية',
    cityPlaceholder: 'مثلاً: المرسى، النصر، سوسة...',
    addressLabel: 'العنوان بالتفصيل',
    addressPlaceholder: 'العمارة، الطابق، الشارع، علامة مميزة...',
    notesLabel: 'ملاحظة لليفرور (اختياري)',
    notesPlaceholder: 'مثلاً: كلمني قبل ما توصل، ديسبونيبل بعد ماضي ساعتين...',
    whatsappOptInText: 'وصّلني إشعار التوصيل والتتبع على الواتساب',
    orderSummaryHeading: 'ملخص الكوموند',
    placeOrderBtn: 'ثبّت الكوموند (الخلاص عند الاستلام كاش)',
    placingOrder: 'قاعدين نسجلوا في الكوموند...',
    secureCodGuarantee: 'فريقنا باش يكلمك في التليفون لتأكيد العنوان والتوقيت قبل خروج الليفرور.',

    thankYouHeading: 'يعطيك الصحة',
    orderNumberLabel: 'رقم الكوموند',
    phoneConfirmationNotice: 'فريق التوصيل باش يتصل بيك في التليفون في أقرب وقت لتأكيد العنوان وموعد التسليم.',
    deliveryAddressHeading: 'عنوان التوصيل',
    paymentMethodCod: 'الدفع عند الاستلام كاش (Paiement à la livraison)',
    orderedItemsHeading: 'القطع المطلوبة',
    backToHome: 'ارجع للرئيسية',
    trackWhatsAppBtn: 'أكّد الكوموند ديراكت على الواتساب',

    footerAboutText: 'جيجي فاشن (jiji Fahion) دار أزياء تونسية عصرية للرجال والنساء تصنع ملابس راقية بأقمشة قطن وكتان عالية الجودة وتفصيل أنيق.',
    footerQuickLinks: 'أقسام الموقع',
    footerCustomerCare: 'خدمة الحرفاء',
    footerContactText: 'تونس العاصمة • من الاثنين للسبت 9ص-8م',
    footerRights: 'جميع الحقوق محفوظة.',
    deliveryTimeEstimate: '24 ساعة في تونس الكبرى • 48 ساعة في بقية الولايات',
    tunisiaGovernoratesCoverage: 'نوصلو لـ 24 ولاية تونسية مع الدفع كاش عند الاستلام',

    toastAddedToBag: 'تحطت في القفة بنجاح',
    toastWishlistAdded: 'تسجلت في المفضلة',
    toastWishlistRemoved: 'تنحات من المفضلة',
    toastCouponSuccess: 'الكود برومو تفعّل بنجاح!',
    toastCouponError: 'الكود غالط أو المجموع أقل من المطلوب.',
    toastOrderSuccess: 'الكوموند تسجلت بنجاح! باش نكلموك في أقرب وقت.',

    // User Account & My Orders
    myAccount: 'حسابي',
    myOrders: 'طلبياتي',
    trackOrders: 'تتبع مسار التوصيل',
    orderLookup: 'لوّج على طلبياتك برقم التليفون',
    orderLookupDesc: 'حط نيمرو تليفونك التونسي ولا ريفيرونس الكوموند باش تشوف طلبياتك وحالة الليفرور مباشرة.',
    searchByPhoneOrNumber: 'لوّج بالنيمرو (+216 ...) أو رقم الطلبية (JIJI-...)',
    activeOrders: 'طلبيات في الطريق',
    pastOrders: 'الطلبيات المسلمة',
    noOrdersFound: 'ما فما حتى كوموند مسجلة',
    noOrdersFoundDesc: 'ما زلت ما عديت حتى كوموند ولا النيمرو اللي لوّجت عليه ما عندوش طلبيات مسجلة.',
    viewDetailsAndTrack: 'تتبع الطلبية وتفاصيلها',
    deliveryTracker: 'تتبع مسار التوصيل المباشر',
    trackingTimeline: 'مراحل التوصيل',
    estimatedArrival: 'الوقت المتوقع لوصول الكوموند',
    courierDeliveryNote: 'الباكو يخرج من ورشة تونس مع شركة توصيل سريعة، والخلاص كاش عند الاستلام.',
    contactSupportWhatsApp: 'تواصل مع خدمة التوصيل عالواتساب',
    callSupportPhone: 'كلمنا في التليفون (+216 55 123 456)',
    orderStatusNew: 'الكوموند تسجلت',
    orderStatusConfirmed: 'تأكدت في التليفون',
    orderStatusPreparing: 'الباكو قاعد يتجهز في الورشة',
    orderStatusShipped: 'الباكو مع الليفرور في الطريق',
    orderStatusDelivered: 'الباكو وصل وخلصت',
    orderStatusUnreachable: 'الليفرور حاول يتصل بيك',
    orderStatusCancelled: 'الكوموند ملغاة',
    orderStatusReturned: 'الباكو رجع',
    accountProfile: 'معلومات التوصيل المسجلة',
    saveProfileSuccess: 'تسجلت معلومات التوصيل لطلبياتك الجاية بالسرعة',
    cartContinueShopping: 'واصل التسوق',
    cartSubtotal: 'المجموع الجزئي',
    cartDelivery: 'التوصيل',
    cartFreeDelivery: 'مجاني',
    cartTotal: 'المجموع الجملي',
    cartCheckout: 'تأكيد الطلب (الدفع عند الاستلام)',
    cartSummary: 'ملخص الطلبية',
    cartRemove: 'حذف',
    filterColor: 'اللون',
    filterSize: 'القياس',
    checkoutTitle: 'إتمام الطلب السريع',
    checkoutSubtitle: 'الدفع كاش عند الاستلام بعد معاينة الطلبية.',
    checkoutStep1: 'معلومات الحريف',
    checkoutStep2: 'عنوان التوصيل',
    checkoutFullName: 'الاسم واللقب',
    checkoutPhone: 'رقم الهاتف',
    checkoutAltPhone: 'هاتف احتياطي (اختياري)',
    checkoutGov: 'الولاية',
    checkoutCity: 'المدينة / المعتمدية',
    checkoutAddress: 'العنوان المفصّل',
    checkoutNotes: 'ملاحظات للتوصيل',
    checkoutPromoCode: 'كود برومو',
    checkoutApply: 'تطبيق',
    checkoutTotalDue: 'المبلغ المطلوب عند الاستلام',
    checkoutConfirmBtn: 'تأكيد الكوموند (الدفع كاش)',
    saveDetails: 'حفظ المعلومات'
  }
};
