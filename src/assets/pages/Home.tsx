import BestSellers from "../../components/BestSellers";
import CategoryCards from "../../components/CategoryCards";
import Hero from "../../components/Hero";
import PromoBanner from "../../components/PromoBanner";
import Reveal from "../../components/Reveal";
import WhyLulita from "../../components/WhyLulita";

export default function Home() {
 
  return (
    <>
    <Hero />
    <Reveal><CategoryCards /></Reveal>
      <Reveal><BestSellers /></Reveal>
      <Reveal><WhyLulita /></Reveal>
      <Reveal><PromoBanner /></Reveal>
    </>
   
  );
}
