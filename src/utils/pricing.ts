export const PREMIUM_LOCATIONS = ['Asokoro', 'Maitama', 'Wuse 2', 'Guzampe'];

export const BASE_PRICES = {
  monthly: 50000,
  'bi-weekly': 30000,
  'thrice-weekly': 45000,
  'twice-weekly': 35000,
  'once-weekly': 20000,
};

export const calculatePrice = (basePrice: number, location: string) => {
  const isPremium = PREMIUM_LOCATIONS.some(
    (loc) => loc.toLowerCase() === location.trim().toLowerCase()
  );
  
  if (isPremium) {
    return basePrice * 1.50; // 50% increase as requested
  }
  
  return basePrice;
};
