import React from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {

  const navigate = useNavigate();
  return (
    <div
      className='relative flex h-auto min-h-screen w-full flex-col bg-[#131118] overflow-x-hidden'
      style={{ fontFamily: '"Spline Sans", "Noto Sans", sans-serif' }}
    >
      <div className='layout-container flex h-full grow flex-col'>
        

        {/* Hero Section */}
        <div className='px-4 md:px-10 flex flex-1 items-center justify-center py-16'>
          <div
            className='w-full h-full max-w-7xl min-h-[60vh] rounded-3xl flex flex-col items-center justify-center text-center p-8 bg-cover bg-center'
            style={{
              backgroundImage:
                'linear-gradient(rgba(19, 17, 24, 0.8), rgba(19, 17, 24, 0.9)), url("https://images.unsplash.com/photo-1511379938547-c1f69419868d")',
            }}
          >
            <div className='max-w-3xl flex flex-col gap-6 items-center'>
              <h1 className='text-white text-5xl md:text-7xl font-black tracking-tighter'>
                Find Your Perfect Soundtrack
              </h1>
              <p className='text-white/80 text-lg md:text-xl max-w-2xl'>
                Moodify creates playlists tailored to your mood. Whether you're
                feeling happy, sad, focused, or relaxed, we've got the perfect
                music for you.
              </p>
              <button onClick={()=> navigate('/moodselection')} className='flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-12 px-8 mt-4 bg-[#5b13ec] hover:bg-[#4a0fb8] transition-all duration-300 shadow-lg shadow-[#5b13ec]/30 text-white text-base font-bold tracking-wide transform hover:scale-105'>
                <span className='truncate'>Start Listening Now</span>
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className='w-full border-t border-white/10 mt-16'>
          <div className='max-w-7xl mx-auto px-10 py-8'>
            <div className='flex flex-col md:flex-row justify-between items-center gap-6'>
              <div className='flex flex-wrap items-center justify-center gap-x-8 gap-y-4'>
                <a
                  className='text-[#a69db9] hover:text-white transition-colors text-sm'
                  href='#'
                >
                  About
                </a>
                <a
                  className='text-[#a69db9] hover:text-white transition-colors text-sm'
                  href='#'
                >
                  Contact
                </a>
                <a
                  className='text-[#a69db9] hover:text-white transition-colors text-sm'
                  href='#'
                >
                  Privacy Policy
                </a>
              </div>
              <p className='text-[#a69db9] text-sm'>
                © 2024 Moodify. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Home;