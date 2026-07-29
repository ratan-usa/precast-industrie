import Image from "next/image";
import PrecastIndustriesLanding from "./components/page";
import Hero from "./components/Hero";
import ProductCategories from "./components/ProductCategories";
import HeroSection from "./components/HeroSection";
import BannersSection from "./components/BannersSection";
import ContactSupportSection from "./components/ContactSupportSection";
import TradeShowsSection from "./components/TradeShowsSection";
import FeaturedProductsSection from "./components/FeaturedProductsSection";

export default function Home() {
  return (
    <div>
      <HeroSection/>
      <BannersSection/>
      <FeaturedProductsSection/>
      {/* <TradeShowsSection/> */}
      {/* <ContactSupportSection/> */}
      <PrecastIndustriesLanding />
      <Hero/>
      <ProductCategories/>
    </div>
  );
}
