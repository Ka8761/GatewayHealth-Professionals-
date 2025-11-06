import Image from "next/image";
// import styles from "./page.module.css";
import HeroSection from "@/components/hero/HeroSection";
import ContactSection from "@/components/contact/ContactSection";
import Highlights from "@/components/highlight/Highlight";
import Footer from "@/components/footer/Footer";

export default function Home() {
  return (
    <div>
      <HeroSection/>
      <Highlights/>
      <ContactSection/>
      <Footer/>
    </div>
  );
}
