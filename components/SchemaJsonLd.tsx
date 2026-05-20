export default function SchemaJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    name: "Sandoval Auto Repair",
    description:
      "Family-owned Fresno auto repair shop on N Wilson Avenue since 1982. Engine diagnostics, transmission service and rebuilds, brake repair, electrical, heating and cooling, and tire service.",
    url: "https://sandovalautorepair.com",
    telephone: "+1-559-266-2535",
    foundingDate: "1982",
    address: {
      "@type": "PostalAddress",
      streetAddress: "525 N Wilson Ave",
      addressLocality: "Fresno",
      addressRegion: "CA",
      postalCode: "93728",
      addressCountry: "US",
    },
    areaServed: ["Fresno, CA", "Fresno County, CA"],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.3",
      bestRating: "5",
      ratingCount: "166",
    },
    serviceType: [
      "Engine Diagnostics",
      "Transmission Service",
      "Brake Repair",
      "Electrical Repair",
      "Heating and Cooling Repair",
      "Tire Service",
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
