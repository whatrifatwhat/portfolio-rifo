import { Scene3D } from './components/Scene3D';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Reach } from './components/Reach';
import { Audience } from './components/Audience';
import { PostsAndWork } from './components/PostsAndWork';
import { Rates } from './components/Rates';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#08090A] text-[#F2F4F3]">
      <Scene3D />
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <Reach />
          <Audience />
          <PostsAndWork />
          <Rates />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}
