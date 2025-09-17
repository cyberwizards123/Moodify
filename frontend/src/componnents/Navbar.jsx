import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Music } from 'lucide-react'; // Using lucide for icons

const Navbar = () => {

    const navigate = useNavigate();
  return (
    <header className="flex items-center justify-between whitespace-nowrap px-10 py-6 bg-[#131118]">
      <div className="flex items-center gap-3 text-white">
        <Music className="text-[#5b13ec] w-7 h-7" />
        <h2 className="text-white text-xl font-bold tracking-tight">Moodify</h2>
      </div>

      <div className="flex flex-1 justify-end gap-8 items-center">
        <div className="hidden md:flex items-center gap-8">
          <NavLink 
            to="/" 
            className={({ isActive }) => 
              `transition-colors text-sm font-medium ${isActive ? 'text-white' : 'text-white/80 hover:text-white'}`
            }
          >
            Home
          </NavLink>
          <NavLink 
            to="/favorites" 
            className={({ isActive }) => 
              `transition-colors text-sm font-medium ${isActive ? 'text-white' : 'text-white/80 hover:text-white'}`
            }
          >
            Favorites
          </NavLink>
          <NavLink 
            to="/recentlyplayed" 
            className={({ isActive }) => 
              `transition-colors text-sm font-medium ${isActive ? 'text-white' : 'text-white/80 hover:text-white'}`
            }
          >
            Recently Played
          </NavLink>
        </div>

        <button onClick={()=>navigate('/moodselection')} className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 px-6 bg-[#5b13ec] hover:bg-[#4a0fb8] transition-all duration-300 shadow-lg shadow-[#5b13ec]/20 text-white text-sm font-bold tracking-wide">
          <span className="truncate">Start Listening</span>
        </button>
      </div>
    </header>
  );
}

export default Navbar;