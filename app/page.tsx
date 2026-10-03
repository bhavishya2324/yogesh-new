import ServicesSection from "@/components/ServiceYogesh";
import YogeshHero from "@/components/YogeshHero";
import BuildShowcaseSection from "@/components/WebsiteSection";
import Image from "next/image";
import ReviewsSection from "@/components/ReviewSection";
import Footer from "@/components/Footer";



export default function Page() {
  return (
    <>
   
      <YogeshHero />
      <BuildShowcaseSection />
    
      <ServicesSection />
      <ReviewsSection />
      <Footer /> 
       
    </>
  );
}