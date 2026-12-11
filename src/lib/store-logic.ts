import { PRODUCTS, SALE_OFFERS, type Product } from "./catalog";

export interface CartLine {
  productId: string;
  size: string;
  quantity: number;
}

export interface CartSummary {
  subtotal: number;
  campaignSavings: number;
  shipping: number;
  total: number;
  freeShippingThreshold: number;
  qualifiesForFreeShipping: boolean;
}

export const FREE_SHIPPING_THRESHOLD = 1499;
export const STANDARD_SHIPPING_FEE = 99;

export function calculateCartSummary(
  lines: CartLine[],
  products: Product[] = PRODUCTS,
): CartSummary {
  const productById = new Map(products.map((product) => [product.id, product]));
  let subtotal = 0;
  let campaignSavings = 0;
  let teeUnitPrices: number[] = [];

  for (const line of lines) {
    const product = productById.get(line.productId);
    if (!product || line.quantity < 1) continue;

    const lineSubtotal = product.price * line.quantity;
    subtotal += lineSubtotal;

    if (product.category === "t-shirts") {
      teeUnitPrices = teeUnitPrices.concat(Array.from({ length: line.quantity }, () => product.price));
      continue;
    }

    if (product.category === "hoodies" || product.category === "shirts" || product.category === "bottoms") {
      const offer = SALE_OFFERS[product.category];
      if (offer.mode === "percent") campaignSavings += (lineSubtotal * offer.percent) / 100;
    }
  }

  const freeTeeCount = Math.floor(teeUnitPrices.length / 3);
  teeUnitPrices.sort((a, b) => a - b);
  campaignSavings += teeUnitPrices.slice(0, freeTeeCount).reduce((sum, price) => sum + price, 0);

  const roundedSubtotal = Math.round(subtotal);
  const roundedSavings = Math.min(roundedSubtotal, Math.round(campaignSavings));
  const amountAfterCampaign = roundedSubtotal - roundedSavings;
  const qualifiesForFreeShipping = amountAfterCampaign > FREE_SHIPPING_THRESHOLD;
  const shipping = qualifiesForFreeShipping ? 0 : STANDARD_SHIPPING_FEE;

  return {
    subtotal: roundedSubtotal,
    campaignSavings: roundedSavings,
    shipping,
    total: amountAfterCampaign + shipping,
    freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
    qualifiesForFreeShipping,
  };
}