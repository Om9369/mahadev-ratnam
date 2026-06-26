export default function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function ProductJsonLd({ product }) {
  const data = {
    "@context": "https://schema.org/",
    "@type": "Product",
    name: product.name,
    image: [product.image],
    description: product.description || `Premium ${product.category} by Mahadev Ratnam`,
    brand: {
      "@type": "Brand",
      name: "Mahadev Ratnam"
    },
    offers: {
      "@type": "Offer",
      url: `https://mahadevratnam.com/products/${product.slug}`,
      priceCurrency: "INR",
      price: product.price22k || product.price18k,
      availability: product.availability === "Available" 
        ? "https://schema.org/InStock" 
        : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition"
    },
    category: product.category,
    additionalProperty: [
      {
        "@type": "PropertyValue",
        name: "Purity",
        value: Array.isArray(product.purity) ? product.purity.join(", ") : product.purity
      },
      {
        "@type": "PropertyValue", 
        name: "Weight",
        value: product.weight
      }
    ]
  };

  return <JsonLd data={data} />;
}

export function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Mahadev Ratnam",
    url: "https://mahadevratnam.com",
    logo: "https://mahadevratnam.com/logo.png",
    description: "Premium Gold Jewellery Wholesaler - Bridal collections, rings, earrings, necklaces and wholesale jewellery solutions",
    address: {
      "@type": "PostalAddress",
      addressCountry: "IN"
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-93698-95157",
      contactType: "sales"
    },
    sameAs: [
      "https://wa.me/919369895157"
    ]
  };

  return <JsonLd data={data} />;
}

export function WebSiteJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Mahadev Ratnam",
    url: "https://mahadevratnam.com",
    description: "Premium Gold Jewellery Wholesaler",
    potentialAction: {
      "@type": "SearchAction",
      target: "https://mahadevratnam.com/products?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };

  return <JsonLd data={data} />;
}
