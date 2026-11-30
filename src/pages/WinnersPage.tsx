import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Winners from '../components/Winners';

const WinnersPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#fffbeb] relative">
      <div className="fixed top-0 left-0 h-full w-8 z-50 hidden lg:flex flex-row">
        <div className="w-1/4 bg-black h-full"></div>
        <div className="w-3/4 pixel-border-strip h-full border-r-4 border-black"></div>
      </div>

      <div className="fixed top-0 right-0 h-full w-8 z-50 hidden lg:flex flex-row-reverse">
        <div className="w-1/4 bg-black h-full"></div>
        <div className="w-3/4 pixel-border-strip h-full border-l-4 border-black"></div>
      </div>

      <div className="lg:mx-8 px-0">
        <Navbar />
        <main className="pt-[66px] md:pt-[74px]">
          <Winners />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default WinnersPage;
