import Hero from "@/components/Hero";
import Services from "@/components/Services";
import About from "@/components/About";
import Booking from "@/components/Booking";
import Testimonials from "@/components/Testimonials";
import Gallery from "@/components/Gallery";
import Blog from "@/components/Blog";
import FacebookWidget from "@/components/FacebookWidget";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Booking />
      <About />
      <Testimonials />
      <Gallery />
      <Blog />
      <FacebookWidget />
      <Contact />
    </>
  );
}
