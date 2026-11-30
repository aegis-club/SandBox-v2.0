import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Sponsors from './components/Sponsors';
import About from './components/About';
import Tracks from './components/Tracks';
import Schedule from './components/Schedule';
import FAQ from './components/FAQ';
import Venue from './components/Venue';
import Gallery from './components/Gallery';
import Footer from './components/Footer';
import V3Popup from './components/V3Popup';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#fffbeb] relative">
      {/* Left Pixel Border Strip */}
      <div className="fixed top-0 left-0 h-full w-8 z-50 hidden lg:flex flex-row">
        <div className="w-1/4 bg-black h-full"></div>
        <div className="w-3/4 pixel-border-strip h-full border-r-4 border-black"></div>
      </div>

      {/* Right Pixel Border Strip */}
      <div className="fixed top-0 right-0 h-full w-8 z-50 hidden lg:flex flex-row-reverse">
        <div className="w-1/4 bg-black h-full"></div>
        <div className="w-3/4 pixel-border-strip h-full border-l-4 border-black"></div>
      </div>

      {/* Main Content Wrapper to prevent overlap */}
      <div className="lg:mx-8 px-0">
        <Navbar />
        <main>
          <Hero />
          <Sponsors />
          <About />
          <Tracks />
          <Schedule />
          <Gallery />
          {/* Blue Pixelated Banner */}
          <div className="pixel-bg-blue py-8 border-y-6 border-black mt-20"></div>
          <FAQ />
          <div className="w-full border-y-6 border-black mt-20 pixel-bg-yellow py-8"></div>
          <Venue />
        </main>
        <Footer />
      </div>
      <V3Popup />
    </div>
  );
};

export default App;
