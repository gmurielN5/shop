const priceFormatter = new Intl.NumberFormat('en-GB', {
  style: 'currency',
  currency: 'GBP',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

export const formatPrice = (price: number) =>
  priceFormatter.format(price);

// Ask Cloudinary for a modern format at the size we display.
export const optimizeImage = (url: string, width: number) =>
  url.replace(
    /(res\.cloudinary\.com\/[^/]+\/image\/upload\/)(?=v\d+\/)/,
    `$1f_auto,q_auto,w_${width}/`
  );

// Product and collection names are stored in lowercase in Firestore
export const capitalize = (text: string) =>
  text.charAt(0).toUpperCase() + text.slice(1);
