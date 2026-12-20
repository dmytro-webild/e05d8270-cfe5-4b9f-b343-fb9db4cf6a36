import HeroWordmarkDial from "@/components/sections/hero/HeroWordmarkDial";
import ProductPartsLedger from "@/components/sections/product/ProductPartsLedger";
import FeaturesCalloutWatch from "@/components/sections/features/FeaturesCalloutWatch";
import GallerySinglePart from "@/components/sections/gallery/GallerySinglePart";
import FeaturesVerticalWordmark from "@/components/sections/features/FeaturesVerticalWordmark";
import PricingAxisColumns from "@/components/sections/pricing/PricingAxisColumns";
import TestimonialAxisCounter from "@/components/sections/testimonial/TestimonialAxisCounter";
import ContactAnchorDetails from "@/components/sections/contact/ContactAnchorDetails";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import ModelStage from "@/components/kit/ModelStage";
import CinemaCamera from "@/components/models/CinemaCamera";

export default function HomePage() {
  return (
    <>
      <ScrollToneBackdrop />

      {/* Persistent 3D Cinema Camera Stage with Exposed Lens */}
      <ModelStage
        model={<CinemaCamera />}
        scale={1.85}
      />

      {/* 1. HERO SECTION */}
      <div id="hero" data-webild-section="HeroWordmarkDial" data-webild-section-id="HeroWordmarkDial-1" data-section="hero">
        <HeroWordmarkDial
          title="UNDEFINED VISUALS"
          subtitle="CREATIVITY HAS NO DEFINITION."
          support="Photography. Cinematography. Stories without limits."
          exploreText="EXPLORE THE WORK"
          exploreHref="#work"
          createText="CREATE WITH JABRIL"
          createHref="#contact"
        />
      </div>

      {/* 2. FEATURED WORK: BEYOND THE FRAME */}
      <div id="work" data-webild-section="ProductPartsLedger" data-webild-section-id="ProductPartsLedger-1" data-section="work">
        <ProductPartsLedger
          label="FEATURED WORK"
          title="BEYOND THE FRAME"
          description="A curated selection of cinematic motion, high-end editorial stills, and visual storytelling by Jabril Rowe."
          model={{
            rx: 12,
            ry: 160,
            scale: 0.8,
            x: -0.32,
          }}
          media="model"
        />
      </div>

      {/* 3. PHOTOGRAPHY PORTFOLIO */}
      <div id="photography" data-webild-section="GallerySinglePart" data-webild-section-id="GallerySinglePart-1" data-section="photography">
        <GallerySinglePart
          counter="01 // PHOTOGRAPHY"
          title="STILLS WITH INTENTION"
          script="PHOTOGRAPHY PORTFOLIO"
          description="Capturing emotion, raw light, and distinct human character. Every image is color-graded with precision."
          model={{
            rx: -10,
            ry: 290,
            scale: 0.85,
            x: 0.35,
          }}
          media="model"
        />
      </div>

      {/* 4. FILMS & CINEMATOGRAPHY */}
      <div id="films" data-webild-section="FeaturesVerticalWordmark" data-webild-section-id="FeaturesVerticalWordmark-1" data-section="films">
        <FeaturesVerticalWordmark
          title="FILMS & CINEMATOGRAPHY"
          script="02 // CINEMATIC MOTION"
          model={{
            rx: 15,
            ry: 420,
            scale: 0.8,
            x: -0.35,
          }}
          media="model"
        />
      </div>

      {/* 5. JABRIL ROWE / ABOUT */}
      <div id="jabril" data-webild-section="FeaturesCalloutWatch" data-webild-section-id="FeaturesCalloutWatch-1" data-section="jabril">
        <FeaturesCalloutWatch
          script="03 // FOUNDER & CREATIVE DIRECTOR"
          title="CREATIVITY HAS NO DEFINITION"
          model={{
            rx: 5,
            ry: 510,
            scale: 0.82,
            x: 0.32,
          }}
          media="model"
        />
      </div>

      {/* 6. SERVICES & PRODUCTION PACKAGES */}
      <div id="services" data-webild-section="PricingAxisColumns" data-webild-section-id="PricingAxisColumns-1" data-section="services">
        <PricingAxisColumns
          counter="04 // SERVICES & RATES"
          title="PRODUCTION PACKAGES"
          description="Tailored creative packages built for visual impact. Inquire for custom scope and availability."
          model={{
            rx: -15,
            ry: 600,
            scale: 0.75,
            x: -0.35,
          }}
          media="model"
        />
      </div>

      {/* 7. CLIENT TESTIMONIALS */}
      <div id="testimonials" data-webild-section="TestimonialAxisCounter" data-webild-section-id="TestimonialAxisCounter-1" data-section="testimonials">
        <TestimonialAxisCounter
          script="05 // CLIENT PERSPECTIVES"
          model={{
            rx: 10,
            ry: 690,
            scale: 0.78,
          }}
          media="model"
        />
      </div>

      {/* 8. CONTACT & INQUIRIES */}
      <div id="contact" data-webild-section="ContactAnchorDetails" data-webild-section-id="ContactAnchorDetails-1" data-section="contact">
        <ContactAnchorDetails
          title="LET'S CREATE"
          script="06 // INQUIRIES & BOOKING"
          model={{
            rx: -12,
            ry: 780,
            scale: 0.78,
          }}
          media="model"
        />
      </div>
    </>
  );
}
