import {
  AboutSection,
  ContactSection,
  Footer,
  GallerySection,
  HeroSection,
  Navbar,
  ServiceSection,
} from "@/components";
import Image from "next/image";

export default function Home() {
  return (
    <div className="">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ServiceSection />
      <GallerySection />
      <ContactSection />
      <Footer />
    </div>
  );
}
