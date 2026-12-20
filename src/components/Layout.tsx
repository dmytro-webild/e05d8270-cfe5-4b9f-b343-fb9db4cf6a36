import { Outlet } from "react-router-dom";
import NavbarHairlineRing from "@/components/navbars/NavbarHairlineRing";
import FooterWordmark from "@/components/sections/footer/FooterWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="outline" data-card="hairline" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarHairlineRing
          brand="UNDEFINED VISUALS"
          button={{
            text: "LET'S CREATE",
            href: "#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-button="outline" data-card="hairline" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterWordmark
          title="UNDEFINED VISUALS"
          media="image"
          fit
          columns={[
            {
              title: "Explore",
              links: [
                {
                  text: "Featured Work",
                  href: "#profile"
                },
                {
                  text: "Our Specialties",
                  href: "#finishes"
                },
                {
                  text: "About Jabril",
                  href: "#details"
                }
              ]
            },
            {
              title: "Services",
              links: [
                {
                  text: "Photography",
                  href: "#finishes"
                },
                {
                  text: "Videography",
                  href: "#finishes"
                },
                {
                  text: "Creative Production",
                  href: "#finishes"
                }
              ]
            },
            {
              title: "Connect",
              links: [
                {
                  text: "jabril@undefinedvisuals.com",
                  href: "mailto:jabril@undefinedvisuals.com"
                },
                {
                  text: "Start a Project",
                  href: "#contact"
                },
                {
                  text: "Instagram",
                  href: "#"
                }
              ]
            }
          ]}
          bottomLinks={[
            {
              text: "© 2026 Undefined Visuals",
              href: "#hero"
            },
            {
              text: "Privacy Policy",
              href: "#"
            },
            {
              text: "Terms of Service",
              href: "#"
            }
          ]}
        />
      </footer>
    </div>
  );
}
