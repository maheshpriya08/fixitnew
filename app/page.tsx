import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";
import HowItWorks from "@/components/HowItWorks";
import BookingForm from "@/components/BookingForm";
import Reviews from "@/components/Reviews";
import Professionals from "@/components/Professionals";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <Services />
        <WhyChooseUs />
        <HowItWorks />
        <BookingForm />
        <Reviews />
        <Professionals />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
