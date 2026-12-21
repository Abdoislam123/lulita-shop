import BestSellers from "../../components/BestSellers";
import CategoryCards from "../../components/CategoryCards";
import Hero from "../../components/Hero";
import PromoBanner from "../../components/PromoBanner";
import WhyLulita from "../../components/WhyLulita";

export default function Home() {
 
  return (
    <>
    <Hero />
    <CategoryCards />
      <BestSellers />
       <WhyLulita />
      <PromoBanner />
    </>
   
  );
}
