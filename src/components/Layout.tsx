import { Outlet } from "react-router-dom";
import NavbarHairlineRing from "@/components/navbars/NavbarHairlineRing";
import FooterWordmark from "@/components/sections/footer/FooterWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-[#080808] text-foreground" data-button="outline" data-card="hairline" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarHairlineRing
          brand="UNDEFINED VISUALS"
          links={[
            { text: "Work", href: "#work" },
            { text: "Jabril", href: "#jabril" },
            { text: "Photography", href: "#photography" },
            { text: "Films", href: "#films" },
            { text: "Process", href: "#process" },
            { text: "Services", href: "#services" },
            { text: "Contact", href: "#contact" },
          ]}
          button={{
            text: "LET'S CREATE",
            href: "#contact",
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
              title: "Portfolio",
              links: [
                {
                  text: "Featured Work",
                  href: "#work",
                },
                {
                  text: "Photography Stills",
                  href: "#photography",
                },
                {
                  text: "Cinematic Films",
                  href: "#films",
                },
              ],
            },
            {
              title: "Studio",
              links: [
                {
                  text: "About Jabril Rowe",
                  href: "#jabril",
                },
                {
                  text: "Creative Process",
                  href: "#process",
                },
                {
                  text: "Services & Rates",
                  href: "#services",
                },
                {
                  text: "Inquiries & Booking",
                  href: "#contact",
                },
              ],
            },
            {
              title: "Connect",
              links: [
                {
                  text: "Inquire via Form",
                  href: "#contact",
                },
                {
                  text: "Instagram",
                  href: "#",
                },
              ],
            },
          ]}
          bottomLinks={[
            {
              text: "© 2026 Undefined Visuals. Founded by Jabril Rowe.",
              href: "#hero",
            },
            {
              text: "Privacy Policy",
              href: "#",
            },
            {
              text: "Terms of Service",
              href: "#",
            },
          ]}
        />
      </footer>
    </div>
  );
}
