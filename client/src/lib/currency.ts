export const currencies = {
  GBP: { symbol: '£', rate: 1 },
  USD: { symbol: '$', rate: 1.25 },
  NGN: { symbol: '₦', rate: 1100 },
};

export type Currency = keyof typeof currencies;

export function convertPrice(price: number, currency: Currency): string {
  const converted = price * currencies[currency].rate;
  return `${currencies[currency].symbol}${converted.toFixed(2)}`;
}

export function formatPrice(price: string | number, currency: Currency): string {
  const numPrice = typeof price === 'string' ? parseFloat(price) : price;
  return convertPrice(numPrice, currency);
}
