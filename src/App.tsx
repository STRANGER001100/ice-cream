import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustBar from "./components/TrustBar";
import FeaturedDesserts from "./components/FeaturedDesserts";
import MangoFeature from "./components/MangoFeature";
import WhySweetSpoon from "./components/WhySweetSpoon";
import Menu from "./components/Menu";
import Reviews from "./components/Reviews";
import OrderCTA from "./components/OrderCTA";
import Location from "./components/Location";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-[#fffaf2] font-sans text-[#3a2318] antialiased">
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <FeaturedDesserts />
        <MangoFeature />
        <WhySweetSpoon />
        <Menu />
        <Reviews />
        <OrderCTA />
        <Location />
      </main>
      <Footer />
    </div>
  );
}
