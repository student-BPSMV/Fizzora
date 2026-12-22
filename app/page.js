import Image from "next/image";
import Navbar from "@/components/Navbar";
import Index from "@/components/Index";
import Story from "@/components/Story";
import Moments from "@/components/Moments";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import LandingPage from "@/components/LandingPage";


export default function Home() {
  return (
    <>
   <Navbar/>
   <LandingPage/>
   <Index/>
   <Story/>
   <Moments/>
   <Testimonials/>
   <Footer/>
   </>
  );
}
