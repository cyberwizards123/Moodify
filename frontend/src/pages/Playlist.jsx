import React, { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import { playlistsData } from "../assets/spotifyDummy";
import { Play, Heart, MoreVertical, Pause, X } from "lucide-react";

const Playlist = () => {
  const { mood } = useParams();
  const [playlist, setPlaylist] = useState(null);
  const [currentTrack, setCurrentTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    if (playlistsData[mood]) {
      setPlaylist(playlistsData[mood]);
    } else {
      setPlaylist(null);
    }
  }, [mood]);

  // Play/Pause handling
  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play();
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrack]);

  if (!playlist) {
    return <p className="text-white text-center mt-20">No playlist found ⚠️</p>;
  }

  const handlePlayPlaylist = () => {
    setCurrentTrack(playlist.tracks[0]);
    setIsPlaying(true);
  };

  const handlePlayTrack = (track) => {
    setCurrentTrack(track);
    setIsPlaying(true);
  };

  const handleClosePlayer = () => {
    setIsPlaying(false);
    setCurrentTrack(null);
  };

  return (
    <div className="bg-[#131118] text-white min-h-screen flex flex-col">
      <main className="container mx-auto px-6 py-12">
        {/* Playlist Header - changes based on currentTrack */}
        <div className="flex gap-8 mb-12">
          <img
            src={currentTrack ? currentTrack.cover : playlist.cover}
            alt={currentTrack ? currentTrack.title : playlist.name}
            className="w-48 h-48 rounded-lg shadow-xl"
          />
          <div>
            <p className="uppercase text-sm text-[#a69db9]">
              {currentTrack ? "Now Playing" : "Playlist"}
            </p>
            <h2 className="text-5xl font-bold mt-2">
              {currentTrack ? currentTrack.title : playlist.name}
            </h2>
            <p className="text-[#a69db9] mt-4">
              {currentTrack
                ? currentTrack.artist
                : playlist.description}
            </p>
            <div className="flex gap-4 mt-6">
              <button
                onClick={handlePlayPlaylist}
                className="bg-[#5b13ec] px-6 py-3 rounded-full flex gap-2 items-center"
              >
                <Play size={20} /> Play
              </button>
              <button className="border border-white/20 px-3 py-3 rounded-full">
                <Heart size={20} />
              </button>
              <button className="border border-white/20 px-3 py-3 rounded-full">
                <MoreVertical size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Track Table */}
        <div className="bg-[#18161d] rounded-lg overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="text-gray-400 text-sm border-b border-[#2e2839]">
                <th className="p-4">#</th>
                <th className="p-4">Title</th>
                <th className="p-4 hidden md:table-cell">Album</th>
                <th className="p-4 hidden lg:table-cell">Date Added</th>
                <th className="p-4">⏱</th>
              </tr>
            </thead>
            <tbody>
              {playlist.tracks.map((track, i) => (
                <tr
                  key={track.id}
                  className="hover:bg-[#1f1c27] transition cursor-pointer"
                  onClick={() => handlePlayTrack(track)}
                >
                  <td className="p-4">{i + 1}</td>
                  <td className="p-4 flex gap-4 items-center">
                    <img
                      src={track.cover}
                      alt={track.title}
                      className="w-12 h-12 rounded-md"
                    />
                    <div>
                      <p>{track.title}</p>
                      <p className="text-gray-400 text-sm">{track.artist}</p>
                    </div>
                  </td>
                  <td className="p-4 hidden md:table-cell text-gray-400">
                    {track.album}
                  </td>
                  <td className="p-4 hidden lg:table-cell text-gray-400">
                    {track.date}
                  </td>
                  <td className="p-4 text-gray-400">{track.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>

      {/* Sticky Footer Music Player */}
      {currentTrack && (
        <footer className="sticky bottom-0 bg-[#18161d]/90 backdrop-blur-sm p-4 mt-auto">
          <div className="container mx-auto flex items-center justify-between">
            {/* Song Info */}
            <div className="flex items-center gap-4">
              <img
                src={currentTrack.cover}
                alt={currentTrack.title}
                className="w-14 h-14 rounded-md"
              />
              <div>
                <p className="font-bold">{currentTrack.title}</p>
                <p className="text-sm text-[#a69db9]">
                  {currentTrack.artist}
                </p>
              </div>
            </div>

            {/* Controls */}
            <div className="flex gap-4 items-center">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="bg-white text-black rounded-full p-3"
              >
                {isPlaying ? <Pause size={20} /> : <Play size={20} />}
              </button>
            </div>

            {/* Close Button */}
            <button
              onClick={handleClosePlayer}
              className="text-gray-400 hover:text-white transition"
            >
              <X size={22} />
            </button>

            {/* Hidden audio element */}
            <audio
              ref={audioRef}
              src={currentTrack.preview_url}
              autoPlay
              onEnded={() => setIsPlaying(false)}
              className="hidden"
            />
          </div>
        </footer>
      )}
    </div>
  );
};

export default Playlist;