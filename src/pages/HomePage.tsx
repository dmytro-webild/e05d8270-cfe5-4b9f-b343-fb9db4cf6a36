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
import LoaderRingProgress from "@/components/loaders/LoaderRingProgress";

export default function HomePage() {
  return (
    <>
      <ScrollToneBackdrop

      />

      <ModelStage
        src="https://storage.googleapis.com/webild/default/models/rev-camera/model.2ff7b8bc68ec.glb"
        scale={1.9}
      />

      <LoaderRingProgress

      />

      <div id="hero" data-webild-section="HeroWordmarkDial" data-webild-section-id="HeroWordmarkDial-1" data-section="hero">
        <HeroWordmarkDial
          title="UV 8K"
          modelPose={{}}
          colorLabel="Finish"
          items={[
            {
              name: "Obsidian Black"
            }
          ]}
          modelLabel="Sensor"
          model="8K-RAW"
          introDelay={2.6}
          media="model"
          productImageAlt="Professional cinema camera setup with prime lens in a dark studio setting"
        />
      </div>

      <div id="parts" data-webild-section="ProductPartsLedger" data-webild-section-id="ProductPartsLedger-1" data-section="parts">
        <ProductPartsLedger
          label="SPECS"
          title="CINEMA"
          items={[
            {
              title: "Sensor System",
              type: "Hardware",
              value: "8K Full"
            },
            {
              title: "Color Profile",
              type: "Digital",
              value: "16-Bit RAW"
            },
            {
              title: "Dynamic Range",
              type: "Optics",
              value: "16+ Stops"
            },
            {
              title: "Frame Rate",
              type: "Performance",
              value: "120 FPS"
            },
            {
              title: "Lens Mount",
              type: "Hardware",
              value: "PL Mount"
            },
            {
              title: "Audio Capture",
              type: "Sound",
              value: "4-Channel"
            },
            {
              title: "Color Space",
              type: "Grading",
              value: "Log Gamma"
            },
            {
              title: "Master Format",
              type: "Delivery",
              value: "ProRes 4K"
            }
          ]}
          model={{
            rx: -15,
            ry: 380,
            scale: 0.75
          }}
          media="model"
          productImageSrc="https://img.b2bpic.net/free-photo/professional-movie-camera-lens-movie-set_1268-15952.jpg"
          productImageAlt="Professional movie camera lens on a movie set"
        />
      </div>

      <div id="details" data-webild-section="FeaturesCalloutWatch" data-webild-section-id="FeaturesCalloutWatch-1" data-section="details">
        <FeaturesCalloutWatch
          items={[
            {
              title: "Intention & Emotion",
              description: "Every shot is crafted with purpose to evoke genuine feeling and lasting impact."
            },
            {
              title: "Cinematic Storytelling",
              description: "Framing, lighting, and pacing tuned to create high-end visual narratives."
            },
            {
              title: "Uncompromising Quality",
              description: "Precision focus and high-definition capture from concept to final edit."
            }
          ]}
          model={{
            ry: 360,
            radius: 5.5,
            scale: 0.7,
            sm: {
              radius: 8,
              scale: 0.8
            }
          }}
          media="model"
          productImageSrc="https://img.b2bpic.net/free-photo/man-filming-with-professional-camera-new-movie_23-2149066387.jpg"
          productImageAlt="Man filming with a professional camera for a new movie"
        />
      </div>

      <div id="profile" data-webild-section="GallerySinglePart" data-webild-section-id="GallerySinglePart-1" data-section="profile">
        <GallerySinglePart
          counter="01 / 07"
          title="Fashion Editorial"
          description="High contrast editorial photography capturing raw emotion and cinematic lighting in every single frame."
          model={{
            ry: 360,
            rz: -90,
            rx: -108,
            radius: 4,
            scale: 2.1,
            y: -0.45,
            sm: {
              radius: 6,
              scale: 1.3,
              y: -0.3
            }
          }}
          media="image"
          productImageSrc="https://img.b2bpic.net/free-photo/close-up-portrait-charming-elegant-girl-with-long-dark-hair-is-holding-retro-camera-smiling-beige-background_291650-2373.jpg"
          productImageAlt="Close up portrait of charming elegant girl with long dark hair is holding retro camera and smiling over beige background"
        />
      </div>

      <div id="finishes" data-webild-section="FeaturesVerticalWordmark" data-webild-section-id="FeaturesVerticalWordmark-1" data-section="finishes">
        <FeaturesVerticalWordmark
          title="FILM"
          items={[
            {
              title: "Visual Storytelling",
              description: "Every frame holds intention and emotion. We capture raw energy and fine details that make moments unforgettable."
            },
            {
              title: "Cinematic Production",
              description: "From initial concept to final color cut, our tailored filmmaking process brings bold creative visions to life in full motion."
            }
          ]}
          model={{
            ry: 360
          }}
          media="image"
          productImageAlt="Professional cinema camera setup on dark film studio production set"
        />
      </div>

      <div id="pricing" data-webild-section="PricingAxisColumns" data-webild-section-id="PricingAxisColumns-1" data-section="pricing">
        <PricingAxisColumns
          counter="03 RATES"
          title="Packages"
          description="Custom visual packages for frame, film, and complete creative storytelling."
          items={[
            {
              name: "Photo",
              price: "Inquire",
              features: [
                "Stills with intention",
                "Full color grading",
                "High-res deliverables"
              ],
              button: {
                text: "Start Project",
                href: "#contact"
              }
            },
            {
              name: "Film",
              price: "Inquire",
              features: [
                "Cinematic 8K capture",
                "Concept to final cut",
                "Sound design & mix"
              ],
              button: {
                text: "Start Project",
                href: "#contact"
              }
            },
            {
              name: "Creative",
              price: "Custom",
              features: [
                "Photo & film suite",
                "Creative direction",
                "Complete visual story"
              ],
              button: {
                text: "Start Project",
                href: "#contact"
              }
            }
          ]}
          model={{
            rx: -27,
            ry: 360,
            radius: 7,
            scale: 0.85,
            sm: {
              radius: 9
            }
          }}
          media="image"
        />
      </div>

      <div id="testimonials" data-webild-section="TestimonialAxisCounter" data-webild-section-id="TestimonialAxisCounter-1" data-section="testimonials">
        <TestimonialAxisCounter
          items={[
            {
              quote: "Jabril captured our brand vision with incredible emotion and cinematic flair.",
              name: "Ethan Ramirez",
              role: "Commercial Client"
            },
            {
              quote: "Every frame held intentional light and story. Undefined Visuals elevated our film.",
              name: "Lauren Patel",
              role: "Campaign Client"
            },
            {
              quote: "Working with Jabril was seamless. The final visual cut exceeded all expectations.",
              name: "Caleb Henderson",
              role: "Documentary Client"
            },
            {
              quote: "The atmospheric detail and mood in our video production were unmatched.",
              name: "Rachel Reid",
              role: "Creative Client"
            }
          ]}
          model={{
            ry: 380,
            rx: -15,
            radius: 7,
            scale: 0.75,
            sm: {
              radius: 9
            }
          }}
          media="image"
        />
      </div>

      <div id="contact" data-webild-section="ContactAnchorDetails" data-webild-section-id="ContactAnchorDetails-1" data-section="contact">
        <ContactAnchorDetails
          title="Get In Touch"
          model={{
            ry: 380,
            rx: -15,
            radius: 6,
            scale: 0.77
          }}
          media="image"
          details={[
            {
              label: "Founder",
              value: "Jabril Rowe"
            },
            {
              label: "Email",
              value: "contact@undefinedvisuals.com",
              href: "mailto:contact@undefinedvisuals.com"
            },
            {
              label: "Phone",
              value: "+1 (310) 853-2041",
              href: "tel:+13108532041"
            },
            {
              label: "Location",
              value: "Los Angeles & Worldwide"
            }
          ]}
          nameLabel="Your Name"
          emailLabel="Email Address"
          messageLabel="Project Details"
          submitText="Inquire Now"
          successText="Thank you. We will respond within 24 hours."
          sendingText="Sending..."
          errorText="Something went wrong. Please try again."
        />
      </div>
    </>
  );
}
