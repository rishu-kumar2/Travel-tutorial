// import Image from "next/image";  
import Aurora from "./components/Aurora";
import Movingcards from "./components/Movingcards";
import Footer from "./components/Footer";
import CarouselDemo from "./components/CarouselDemo";
import { AnimatedTestimonialsDemo } from "./components/AnimatedTest";
import { BackgroundBoxesDemo } from "./components/BackgroundBox";

export default function Home() {
  return (
    <div>
      <main className="min-h-screen bg-gray-700 antialiased bg-grid-white/[0.02]">
        <Aurora />
        <div className="border-t border-white/10 w-full" />
        <BackgroundBoxesDemo />
        <div className="border-t border-white/10 w-full" />
        <Movingcards />
        <div className="border-t border-white/10 w-full" />
        <CarouselDemo />
        <div className="border-t border-white/10 w-full" />
        <AnimatedTestimonialsDemo />
        <div className="border-t border-white/10 w-full" />
        <Footer />
      </main>
    </div>
  );
}

