import Image from "next/image";
import PrecastIndustriesLanding from "./components/page";
import Hero from "./components/Hero";
import ProductCategories from "./components/ProductCategories";
import HeroSection from "./components/HeroSection";
import BannersSection from "./components/BannersSection";

export default function Home() {
  return (
    <div>
      <HeroSection/>
      <BannersSection/>
      <PrecastIndustriesLanding />
      <Hero/>
      <ProductCategories/>
    </div>
  );
}
