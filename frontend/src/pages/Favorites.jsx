import React, { useState, useRef, useEffect } from "react";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Shuffle,
  Repeat,
  Volume2,
  ListMusic,
  Mic,
  Heart,
  X,
} from "lucide-react";

const Favorites = () => {
  const tracks = [
    {
      id: 1,
      title: "Serenity's Embrace",
      artist: "Luna Whisper",
      album: "Tranquil Echoes",
      date: "2024-07-20",
      time: "3:45",
      preview_url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    },
    {
      id: 2,
      title: "Rhythmic Heartbeat",
      artist: "Neon Pulse",
      album: "Pulse of Life",
      date: "2024-07-19",
      time: "4:12",
      preview_url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    },
    {
      id: 3,
      title: "Whispers of the Wind",
      artist: "Aura",
      album: "Nature's Symphony",
      date: "2024-07-18",
      time: "2:58",
      preview_url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    },
    {
      id: 4,
      title: "Celestial Dance",
      artist: "Stardust",
      album: "Cosmic Rhythms",
      date: "2024-07-17",
      time: "5:01",
      preview_url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    },
    {
      id: 5,
      title: "Golden Hour",
      artist: "Sol",
      album: "Sunset Melodies",
      date: "2024-07-16",
      time: "3:30",
      preview_url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
    },
  ];

  const [currentTrack, setCurrentTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  // handle play/pause
  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play();
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrack]);

  const handlePlayTrack = (track) => {
    setCurrentTrack(track);
    setIsPlaying(true);
  };

  const handleClosePlayer = () => {
    setIsPlaying(false);
    setCurrentTrack(null);
  };

  return (
    <div className="bg-[#121212] text-white min-h-screen flex flex-col">
      <main className="px-10 py-8 lg:px-20 xl:px-40 flex-grow">
        <div className="max-w-7xl mx-auto">
          {/* Playlist Header */}
          <div className="flex items-center gap-8 mb-8">
            <div className="bg-gradient-to-br from-purple-600 to-indigo-800 rounded-lg shadow-lg w-48 h-48 flex items-center justify-center">
              <Heart size={100} className="text-white" />
            </div>
            <div>
              <h2 className="text-5xl font-bold tracking-tighter">
                Liked Songs
              </h2>
              <p className="text-gray-400 mt-2">
                Your collection of favorite tracks.
              </p>
            </div>
          </div>

          {/* Track Table */}
          <div className="bg-[#181818] rounded-lg shadow-xl">
            <table className="w-full text-left">
              <thead className="border-b border-[#2e2839]">
                <tr>
                  <th className="px-6 py-4 text-sm font-medium text-gray-400 w-12">
                    #
                  </th>
                  <th className="px-6 py-4 text-sm font-medium text-gray-400">
                    Title
                  </th>
                  <th className="px-6 py-4 text-sm font-medium text-gray-400">
                    Album
                  </th>
                  <th className="px-6 py-4 text-sm font-medium text-gray-400 hidden md:table-cell">
                    Date Added
                  </th>
                  <th className="px-6 py-4 text-sm font-medium text-gray-400 text-right">
                    ⏱
                  </th>
                </tr>
              </thead>
              <tbody>
                {tracks.map((track, index) => (
                  <tr
                    key={track.id}
                    className="hover:bg-[#1f1c27] transition-colors duration-300 group"
                  >
                    <td className="px-6 py-4 text-gray-400">{index + 1}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <div
                          className="bg-center bg-no-repeat aspect-square bg-cover rounded-md w-12 h-12"
                          style={{
                            backgroundImage: `url(https://picsum.photos/seed/${track.id}/200)`,
                          }}
                        ></div>
                        <div>
                          <p className="font-semibold">{track.title}</p>
                          <p className="text-sm text-gray-400">
                            {track.artist}
                          </p>
                        </div>
                        {/* Play Button */}
                        <button
                          onClick={() => handlePlayTrack(track)}
                          className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity text-white"
                        >
                          <Play size={18} />
                        </button>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-400">{track.album}</td>
                    <td className="px-6 py-4 text-gray-400 hidden md:table-cell">
                      {track.date}
                    </td>
                    <td className="px-6 py-4 text-gray-400 text-right">
                      {track.time}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Sticky Footer Player */}
      {currentTrack && (
        <footer className="sticky bottom-0 bg-[#181818]/80 backdrop-blur-md border-t border-[#2e2839] z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-24">
              {/* Track Info */}
              <div className="flex items-center gap-4 w-1/3">
                <div
                  className="bg-center bg-no-repeat aspect-square bg-cover rounded-lg size-16 shrink-0"
                  style={{
                    backgroundImage: `url(https://picsum.photos/seed/${currentTrack.id}/200)`,
                  }}
                ></div>
                <div>
                  <p className="font-semibold text-lg">
                    {currentTrack.title}
                  </p>
                  <p className="text-sm text-gray-400">{currentTrack.artist}</p>
                </div>
              </div>

              {/* Player Controls */}
              <div className="flex flex-col items-center gap-2 w-1/3">
                <div className="flex items-center gap-4">
                  <button className="text-gray-400 hover:text-white">
                    <Shuffle size={20} />
                  </button>
                  <button className="text-gray-400 hover:text-white">
                    <SkipBack size={28} />
                  </button>
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="flex items-center justify-center rounded-full w-12 h-12 bg-[var(--primary-color)] text-white hover:bg-opacity-80"
                  >
                    {isPlaying ? <Pause size={28} /> : <Play size={28} />}
                  </button>
                  <button className="text-gray-400 hover:text-white">
                    <SkipForward size={28} />
                  </button>
                  <button className="text-gray-400 hover:text-white">
                    <Repeat size={20} />
                  </button>
                </div>
                <div className="flex items-center gap-2 w-full max-w-sm">
                  <span className="text-xs text-gray-400">0:00</span>
                  <div className="w-full bg-gray-600 rounded-full h-1">
                    <div className="bg-white h-1 rounded-full w-2/5"></div>
                  </div>
                  <span className="text-xs text-gray-400">
                    {currentTrack.time}
                  </span>
                </div>
              </div>

              {/* Extra Controls + Close Btn */}
              <div className="flex items-center justify-end gap-4 w-1/3">
                <button className="text-gray-400 hover:text-white">
                  <Mic size={20} />
                </button>
                <button className="text-gray-400 hover:text-white">
                  <ListMusic size={20} />
                </button>
                <button className="text-gray-400 hover:text-white">
                  <Volume2 size={20} />
                </button>
                {/* Close Button */}
                <button
                  onClick={handleClosePlayer}
                  className="text-gray-400 hover:text-red-400"
                >
                  <X size={22} />
                </button>
              </div>
            </div>
          </div>

          {/* hidden audio element */}
          <audio
            ref={audioRef}
            src={currentTrack.preview_url}
            autoPlay
            onEnded={() => setIsPlaying(false)}
            className="hidden"
          />
        </footer>
      )}
    </div>
  );
};

export default Favorites;