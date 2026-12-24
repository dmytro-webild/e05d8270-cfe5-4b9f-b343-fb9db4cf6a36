import HeroWordmarkDial from "@/components/sections/hero/HeroWordmarkDial";
import ProductPartsLedger from "@/components/sections/product/ProductPartsLedger";
import FounderSection from "@/components/sections/about/FounderSection";
import PhotographyGallery from "@/components/sections/gallery/PhotographyGallery";
import CinematographySection from "@/components/sections/films/CinematographySection";
import CreativeProcessSection from "@/components/sections/process/CreativeProcessSection";
import ServicesSection from "@/components/sections/services/ServicesSection";
import ContactFormSection from "@/components/sections/contact/ContactFormSection";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import ModelStage from "@/components/kit/ModelStage";

export default function HomePage() {
  return (
    <>
      <ScrollToneBackdrop />

      {/* Persistent 3D Sony Camera Stage */}
      <ModelStage
        src="https://storage.googleapis.com/webild/default/models/rev-camera/model.2ff7b8bc68ec.glb"
        float={0}
        pointer={0}
        autoRotate={0}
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
          model={{
            x: 0.35,
            rx: 6,
            ry: -25,
            scale: 0.85,
            sm: { x: 0, rx: 4, ry: -15, scale: 0.7 },
          }}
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
          }}
          media="model"
        />
      </div>

      {/* 3. FOUNDER: JABRIL ROWE (THE EYE BEHIND THE VISION) */}
      <div id="jabril" data-webild-section="FounderSection" data-webild-section-id="FounderSection-1" data-section="jabril">
        <FounderSection
          headline="THE EYE BEHIND THE VISION"
          name="JABRIL ROWE"
          label="Founder / Photographer / Filmmaker"
          bio="Jabril Rowe is the creative force behind Undefined Visuals. Through photography and filmmaking, he transforms moments, ideas, and emotions into imagery that stays with you. His approach puts storytelling, intention, and perspective at the center of every frame."
          ctaText="WORK WITH JABRIL"
          ctaHref="#contact"
          model={{
            rx: 5,
            ry: 290,
            scale: 0.82,
          }}
          media="model"
        />
      </div>

      {/* 4. PHOTOGRAPHY: MORE THAN A MOMENT */}
      <div id="photography" data-webild-section="PhotographyGallery" data-webild-section-id="PhotographyGallery-1" data-section="photography">
        <PhotographyGallery
          counter="01 // PHOTOGRAPHY"
          headline="MORE THAN A MOMENT"
          description="Capturing emotion, raw light, and distinct human character. Every image is color-graded with precision."
          model={{
            rx: -10,
            ry: 400,
            scale: 0.85,
          }}
          media="model"
        />
      </div>

      {/* 5. CINEMATOGRAPHY: STORIES IN MOTION */}
      <div id="films" data-webild-section="CinematographySection" data-webild-section-id="CinematographySection-1" data-section="films">
        <CinematographySection
          counter="02 // CINEMATOGRAPHY"
          headline="STORIES IN MOTION"
          description="Visual stories built on motion, pace, and conviction. Prioritizing genuine storytelling and atmospheric visuals."
          model={{
            rx: 15,
            ry: 510,
            scale: 0.8,
          }}
          media="model"
        />
      </div>

      {/* 6. CREATIVE PROCESS: FROM VISION TO FRAME */}
      <div id="process" data-webild-section="CreativeProcessSection" data-webild-section-id="CreativeProcessSection-1" data-section="process">
        <CreativeProcessSection
          counter="03 // CREATIVE PROCESS"
          headline="FROM VISION TO FRAME"
          model={{
            rx: -8,
            ry: 610,
            scale: 0.82,
          }}
          media="model"
        />
      </div>

      {/* 7. SERVICES: OUR SERVICES */}
      <div id="services" data-webild-section="ServicesSection" data-webild-section-id="ServicesSection-1" data-section="services">
        <ServicesSection
          counter="04 // SERVICES"
          headline="OUR SERVICES"
          description="Tailored visual solutions built for emotional impact and aesthetic rigor. Inquire for scope and availability."
          model={{
            rx: -15,
            ry: 710,
            scale: 0.75,
          }}
          media="model"
        />
      </div>

      {/* 8. CONTACT: YOUR STORY STARTS HERE */}
      <div id="contact" data-webild-section="ContactFormSection" data-webild-section-id="ContactFormSection-1" data-section="contact">
        <ContactFormSection
          counter="05 // INQUIRIES & BOOKING"
          headline="YOUR STORY STARTS HERE"
          description="Ready to create visual imagery without limits? Fill out the form below with your project concept, target dates, and scope."
          model={{
            rx: -12,
            ry: 810,
            scale: 0.78,
          }}
          media="model"
        />
      </div>
    </>
  );
}
