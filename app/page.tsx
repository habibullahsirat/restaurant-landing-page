import Navbar from "@/components/restaura/Navbar";
import Hero from "@/components/restaura/Hero";
import History from "@/components/restaura/History";
import FeaturedSlide from "@/components/restaura/FeaturedSlide";
import Features from "@/components/restaura/Features";
import OurMenu from "@/components/restaura/OurMenu";
import BookTable from "@/components/restaura/BookTable";
import Testimonials from "@/components/restaura/Testimonials";
import Blog from "@/components/restaura/Blog";
import PromoVideo from "@/components/restaura/PromoVideo";
import Footer from "@/components/restaura/Footer";

export default function Home() {
  return (
    <main className="relative overflow-x-hidden">
      <Navbar />
      <Hero />
      <History />
      <FeaturedSlide />
      <Features />
      <OurMenu />
      <BookTable />
      <Testimonials />
      <Blog />
      <PromoVideo />
      <Footer />
    </main>
  );
}
