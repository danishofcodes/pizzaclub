import Image from "next/image";
import Navbar from "./components/Navbar/Navbar";
import HeroSection from "./components/HeroSection";
import TrendingPizzas from "./components/Sections/TrendingPizzas";
import AboutSection from "./components/Sections/AboutSection";
import Footer from "./components/Footer/Footer";
import InstagramPost from "./components/InstaFrame";
import InstagramSection from "./components/Sections/InstagramSection";
import PizzMore from "./components/Sections/PIzzMore";
import MarqueeBandSection from "./components/Sections/MarqueeBandSection";

export default function Home() {
  return (
    <main className="min-h-screen ">
      <Navbar />
      <div className="pt-10 text-center text-white text-3xl">
         <HeroSection/>
         <TrendingPizzas/>
         <AboutSection/>
          <InstagramSection/>
          <MarqueeBandSection/>
          <PizzMore/>
       
      </div>
        <Footer/>
    </main>
  );
}
