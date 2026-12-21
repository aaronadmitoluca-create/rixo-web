import { Header } from "@/components/sections/Header";
import { Announcements, Hero } from "@/components/sections/Hero";
import { Departments } from "@/components/sections/Departments";
import { Benefits } from "@/components/sections/Benefits";
import { Offers } from "@/components/sections/Offers";
import { Catalog } from "@/components/sections/Catalog";
import { Branches } from "@/components/sections/Branches";
import { Wholesale } from "@/components/sections/Wholesale";
import { About } from "@/components/sections/About";
import { Careers } from "@/components/sections/Careers";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat";

export default function Home() {
  return (
    <>
      <Header />
      <main id="contenido">
        <Hero />
        <Announcements />
        <Departments />
        <Offers />
        <Benefits />
        <Catalog />
        <Branches />
        <Wholesale />
        <About />
        <Careers />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
