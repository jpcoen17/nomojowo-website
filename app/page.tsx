import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Story from "./components/Story";
import MenuSection from "./components/MenuSection";
import Experience from "./components/Experience";
import Gallery from "./components/Gallery";
import MeetingRoom from "./components/MeetingRoom";
import Promo from "./components/Promo";
import Location from "./components/Location";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Story />
      <MenuSection />
      <Experience />
      <Gallery />
      <MeetingRoom />
      <Promo />
      <Location />
      <Footer />
    </main>
  );
}
