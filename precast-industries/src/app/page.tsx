import Image from "next/image";
import PrecastIndustriesLanding from "./components/page";
import Hero from "./components/Hero";
import ProductCategories from "./components/ProductCategories";

export default function Home() {
  return (
    <div>
      <PrecastIndustriesLanding />
      <Hero/>
      <ProductCategories/>
    </div>
  );
}
