import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/home/Hero";
import WhyBothMatter from "@/components/home/WhyBothMatter";
import HowItWorks from "@/components/home/HowItWorks";
import Tracks from "@/components/home/Tracks";
import Founder from "@/components/home/Founder";
import BiggerPicture from "@/components/home/BiggerPicture";
import CTA from "@/components/home/CTA";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <WhyBothMatter />
        <HowItWorks />
        <Tracks />
        <Founder />
        <BiggerPicture />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
