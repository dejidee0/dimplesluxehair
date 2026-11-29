// lib/productVariants.js
// Shared helpers for length-based pricing variants and pre-order metadata
// Compatible with existing Supabase `products` schema (lengths: text[], meta_description: text)

const PREORDER_PREFIX_RE = /^\[PREORDER(?::([^\]]*))?\]\s*/i;

export function parsePreorderMeta(product) {
  if (!product) return { isPreorder: false, preorderNote: "", cleanMetaDescription: "" };

  const rawMeta = String(product.meta_description || "");
  const match = rawMeta.match(PREORDER_PREFIX_RE);

  if (product.is_preorder || match) {
    return {
      isPreorder: true,
      preorderNote: (product.preorder_note || match?.[1] || "Ships in 7–14 business days").trim(),
      cleanMetaDescription: rawMeta.replace(PREORDER_PREFIX_RE, "").trim(),
    };
  }

  return {
    isPreorder: false,
    preorderNote: "",
    cleanMetaDescription: rawMeta,
  };
}

export function encodePreorderMeta(isPreorder, preorderNote, metaDescription = "") {
  const cleanMeta = String(metaDescription || "").replace(PREORDER_PREFIX_RE, "").trim();
  if (!isPreorder) return cleanMeta;
  const note = String(preorderNote || "").replace(/[\[\]]/g, "").trim();
  const tag = note ? `[PREORDER:${note}]` : "[PREORDER]";
  return cleanMeta ? `${tag} ${cleanMeta}` : tag;
}

export function normalizeLengthLabel(value) {
  return String(value || "")
    .trim()
    .replace(/"+$/g, "")
    .trim();
}

export function parseLengthVariants(product) {
  const basePrice = Number(product?.price) || 0;
  const baseOriginal = product?.original_price ? Number(product.original_price) : null;
  const rawLengths = Array.isArray(product?.lengths) ? product.lengths : [];

  const variants = [];
  for (const entry of rawLengths) {
    const raw = String(entry || "").trim();
    if (!raw) continue;

    if (raw.includes("|")) {
      const [lenPart, pricePart, origPart] = raw.split("|");
      const length = normalizeLengthLabel(lenPart);
      if (!length) continue;
      const parsedPrice = Number.parseFloat(pricePart);
      const parsedOrig = Number.parseFloat(origPart);
      variants.push({
        raw,
        length,
        price: Number.isFinite(parsedPrice) && parsedPrice > 0 ? parsedPrice : basePrice,
        originalPrice: Number.isFinite(parsedOrig) && parsedOrig > 0 ? parsedOrig : baseOriginal,
      });
    } else {
      variants.push({
        raw,
        length: normalizeLengthLabel(raw),
        price: basePrice,
        originalPrice: baseOriginal,
      });
    }
  }

  return variants;
}

export function serializeLengthVariants(variants = []) {
  return variants
    .map((v) => {
      const length = normalizeLengthLabel(v?.length);
      if (!length) return null;
      const price = Number.parseFloat(v?.price);
      const orig = Number.parseFloat(v?.originalPrice);
      if (Number.isFinite(price) && price > 0) {
        if (Number.isFinite(orig) && orig > price) {
          return `${length}|${price.toFixed(2)}|${orig.toFixed(2)}`;
        }
        return `${length}|${price.toFixed(2)}`;
      }
      return length;
    })
    .filter(Boolean);
}

export function getVariantPrice(product, selectedLength) {
  const basePrice = Number(product?.price) || 0;
  const baseOriginal = product?.original_price ? Number(product.original_price) : null;
  const variants = parseLengthVariants(product);

  if (!variants.length) {
    return { price: basePrice, originalPrice: baseOriginal, length: selectedLength || "" };
  }

  if (!selectedLength) {
    return variants[0];
  }

  const target = normalizeLengthLabel(selectedLength).toLowerCase();
  const matched =
    variants.find((v) => v.length.toLowerCase() === target) ||
    variants.find((v) => v.length.toLowerCase().replace(/\s*inches?$/i, "") === target.replace(/\s*inches?$/i, ""));

  return matched || { price: basePrice, originalPrice: baseOriginal, length: selectedLength };
}

export function getProductPriceRange(product) {
  const basePrice = Number(product?.price) || 0;
  const variants = parseLengthVariants(product);
  if (!variants.length) {
    return { minPrice: basePrice, maxPrice: basePrice, hasRange: false };
  }
  const prices = variants.map((v) => v.price).filter((p) => Number.isFinite(p) && p > 0);
  if (!prices.length) {
    return { minPrice: basePrice, maxPrice: basePrice, hasRange: false };
  }
  const minPrice = Math.min(...prices);
  const maxPrice = Math.max(...prices);
  return { minPrice, maxPrice, hasRange: maxPrice > minPrice };
}
