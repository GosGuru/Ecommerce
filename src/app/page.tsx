import { HomeContent } from "@/components/home/home-content";

export default function Home() {
  return (
    <>
      <HomeContent />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ClothingStore",
            name: "Lulu Clothes",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Durazno",
              addressCountry: "UY",
            },
            areaServed: "Uruguay",
            url: "https://luluclothes.uy",
          }),
        }}
      />
    </>
  );
}
