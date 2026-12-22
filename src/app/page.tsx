import { Calls } from "@/components/calls";
import { Closing } from "@/components/closing";
import { Faq } from "@/components/faq";
import { Features } from "@/components/features";
import { FilmSection } from "@/components/film-section";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Install } from "@/components/install";
import { NotchNav } from "@/components/notch-nav";
import { Privacy } from "@/components/privacy";
import { Sessions } from "@/components/sessions";
import { downloadFacts } from "@/lib/download-facts";
import { download, site } from "@/lib/site";

export default function Page() {
  const file = downloadFacts();

  // What search engines are told about the app. Nothing here that the page does not say.
  const about = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: site.name,
    description: site.description,
    applicationCategory: "DeveloperApplication",
    operatingSystem: `${download.minimumSystem} or later`,
    softwareVersion: download.version,
    ...(file ? { fileSize: file.size } : {}),
    license: site.license,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };

  return (
    <>
      <NotchNav />
      <main id="main">
        <Hero />
        <FilmSection />
        <Calls />
        <Features />
        <Sessions />
        <Privacy />
        <Install />
        <Faq />
        <Closing />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(about).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
