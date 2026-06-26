import { allProducts } from "@/data/allProducts";

const baseUrl = "https://mahadevratnam.com";

function generateUrl(path, priority = 0.7, changeFreq = "weekly") {
  return {
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: changeFreq,
    priority: priority,
  };
}

export default function sitemap() {
  const staticUrls = [
    generateUrl("", 1.0, "daily"),
    generateUrl("/products", 0.9, "daily"),
    generateUrl("/cart", 0.7, "weekly"),
    generateUrl("/login", 0.5, "monthly"),
    generateUrl("/register", 0.5, "monthly"),
    generateUrl("/profile", 0.5, "weekly"),
    generateUrl("/wishlist", 0.6, "weekly"),
    generateUrl("/live-rate", 0.8, "hourly"),
    generateUrl("/gold-calculator", 0.7, "weekly"),
    generateUrl("/bulk-order", 0.7, "weekly"),
  ];

  // Category pages
  const categories = [
    "rings", "earrings", "chains", "necklaces", 
    "pendants", "bangles", "bracelets", "bridal"
  ];
  
  const categoryUrls = categories.map(cat =>
    generateUrl(`/products/${cat}`, 0.8, "weekly")
  );

  // Product pages
  const productUrls = allProducts.map(product =>
    generateUrl(`/products/${product.slug}`, 0.6, "monthly")
  );

  return [...staticUrls, ...categoryUrls, ...productUrls];
}
