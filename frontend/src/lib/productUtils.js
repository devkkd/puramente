export function slugifyProductName(name = "") {
  return String(name || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

export function getProductSlug(product) {
  if (!product) return "";
  if (product.productName) {
    const nameSlug = slugifyProductName(product.productName);
    if (nameSlug) {
      // Preserve explicit numeric disambiguation (e.g. "-2") if DB has duplicate product names,
      // otherwise use the full productName slug cleanly.
      if (product.slug && new RegExp(`^${nameSlug.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}-\\d+$`).test(product.slug)) {
        return product.slug;
      }
      return nameSlug;
    }
  }
  return product.slug || product._id || "";
}
