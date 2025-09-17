import React from "react";
import { Play, Pause, SkipBack, SkipForward } from "lucide-react";

const RecentlyPlayed = () => {
  const tracks = [
    {
      id: 1,
      title: "Ophelia",
      artist: "The Lumineers · Cleopatra",
      time: "2:40",
      img: "https://picsum.photos/seed/ophelia/200",
    },
    {
      id: 2,
      title: "Adventure of a Lifetime",
      artist: "Coldplay · A Head Full of Dreams",
      time: "4:23",
      img: "https://picsum.photos/seed/coldplay/200",
    },
    {
      id: 3,
      title: "Shake It Off",
      artist: "Taylor Swift · 1989",
      time: "3:39",
      img: "https://picsum.photos/seed/taylorswift/200",
    },
    {
      id: 4,
      title: "Thinking Out Loud",
      artist: "Ed Sheeran · x",
      time: "4:41",
      img: "https://picsum.photos/seed/edsheeran/200",
    },
    {
      id: 5,
      title: "Hello",
      artist: "Adele · 25",
      time: "4:55",
      img: "https://picsum.photos/seed/adele/200",
    },
    {
      id: 6,
      title: "Sugar",
      artist: "Maroon 5 · V",
      time: "3:55",
      img: "https://picsum.photos/seed/maroon5/200",
    },
  ];

  return (
    <div
      className="bg-[#131118] text-white min-h-screen flex flex-col"
      style={{ fontFamily: '"Spline Sans", "Noto Sans", sans-serif' }}
    >
      {/* Main Section */}
      <main className="px-4 sm:px-10 lg:px-20 xl:px-40 py-8 flex flex-1 justify-center">
        <div className="flex flex-col max-w-[960px] flex-1 gap-6">
          {/* Title */}
          <div className="flex justify-between items-baseline p-4">
            <h1 className="text-4xl font-bold tracking-tight">
              Recently Played
            </h1>
          </div>

          {/* Track Items */}
          <div className="flex flex-col gap-2">
            {tracks.map((track) => (
              <div
                key={track.id}
                className="group flex items-center gap-4 hover:bg-[#2e2839]/60 rounded-lg px-4 py-2 justify-between transition-all duration-300"
              >
                <div className="flex items-center gap-4 w-full">
                  <div className="relative">
                    <div
                      className="bg-center bg-no-repeat aspect-square bg-cover rounded-md size-12 shadow-lg"
                      style={{ backgroundImage: `url(${track.img})` }}
                    ></div>
                    {/* Hover Play Button */}
                    <button className="absolute inset-0 bg-black/50 rounded-md items-center justify-center text-white hidden group-hover:flex">
                      <Play size={24} />
                    </button>
                  </div>
                  {/* Track Info */}
                  <div className="flex flex-col justify-center flex-grow">
                    <p className="text-white font-medium truncate">
                      {track.title}
                    </p>
                    <p className="text-[#a69db9] text-sm truncate">
                      {track.artist}
                    </p>
                  </div>
                  {/* Duration */}
                  <div className="shrink-0 ml-auto">
                    <p className="text-[#a69db9] text-sm">{track.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Sticky Footer Player */}
      <footer className="sticky bottom-0 z-10 w-full px-4 pb-4">
        <div className="max-w-[960px] mx-auto">
          <div className="flex flex-col gap-3 rounded-xl bg-[#2e2839]/80 backdrop-blur-md px-4 py-3 shadow-2xl border border-white/10">
            {/* Player Track Info */}
            <div className="flex items-center gap-4 overflow-hidden">
              <div
                className="bg-center bg-no-repeat aspect-square bg-cover rounded-lg size-14 shrink-0"
                style={{
                  backgroundImage: `url(https://picsum.photos/seed/weeknd/200)`,
                }}
              ></div>
              <div className="flex-1 min-w-0">
                <p className="text-white font-bold truncate">
                  Can't Feel My Face
                </p>
                <p className="text-[#a69db9] text-sm truncate">The Weeknd</p>
              </div>
              {/* Controls */}
              <div className="flex items-center gap-2">
                <button className="flex items-center justify-center rounded-full size-10 text-white hover:bg-white/10">
                  <SkipBack size={24} />
                </button>
                <button className="flex items-center justify-center rounded-full size-12 bg-[var(--primary-color)] text-white shadow-lg hover:bg-opacity-80 transition-all">
                  <Pause size={28} />
                </button>
                <button className="flex items-center justify-center rounded-full size-10 text-white hover:bg-white/10">
                  <SkipForward size={24} />
                </button>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="flex items-center gap-2">
              <p className="text-[#a69db9] text-xs">1:17</p>
              <div className="w-full bg-white/10 rounded-full h-1.5">
                <div className="bg-white rounded-full h-1.5 w-[45%]"></div>
              </div>
              <p className="text-[#a69db9] text-xs">2:23</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default RecentlyPlayed;