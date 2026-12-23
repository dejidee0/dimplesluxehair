// lib/productImage.js
// Provides live product images with a fallback to the branded category photography

export function getRealisticFallback(product) {
  const text = `${product?.name || ""} ${product?.slug || ""} ${product?.category?.name || ""} ${product?.category?.slug || ""} ${(product?.textures || []).join(" ")}`.toLowerCase();

  if (text.includes("crochet") || text.includes("crotchet")) {
    return "/images/category-crochet-hair-branded.png";
  }
  if (text.includes("straight")) {
    return "/images/category-straight-bundles-branded.png";
  }
  if (text.includes("curly") || text.includes("curl") || text.includes("bounce")) {
    return "/images/category-curly-bundles-branded.png";
  }
  return "/images/category-body-wave-branded.png";
}

export function getProductImage(product) {
  if (!product) return "/images/category-body-wave-branded.png";

  const media = Array.isArray(product.images) ? product.images : [];
  const normalized = media
    .map((item) => (typeof item === "string" ? { image_url: item } : item))
    .filter((item) => item?.image_url && !item.is_video);

  const primary =
    normalized.find((item) => item.is_primary)?.image_url ||
    normalized[0]?.image_url ||
    product.image_url;

  if (primary && typeof primary === "string" && !primary.includes("placeholder") && !primary.includes("unsplash.com/photo-1605980776566")) {
    return primary;
  }

  return getRealisticFallback(product);
}
