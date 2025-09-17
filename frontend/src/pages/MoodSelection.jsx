import React from "react";
import { Smile, Frown, Brain, Flower } from "lucide-react";
import { useNavigate } from "react-router-dom";

const moods = [
  { label: "Happy", value: "happy", color: "yellow-300", icon: <Smile size={48} className="text-yellow-300" /> },
  { label: "Sad", value: "sad", color: "blue-400", icon: <Frown size={48} className="text-blue-400" /> },
  { label: "Focus", value: "focus", color: "orange-500", icon: <Brain size={48} className="text-orange-500" /> },
  { label: "Relax", value: "relax", color: "green-400", icon: <Flower size={48} className="text-green-400" /> },
];

const MoodSelection = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-[#131118] text-white min-h-screen flex flex-col">
      <main className="flex flex-1 flex-col items-center justify-center px-4 py-10">
        <div className="w-full max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">
            How are you feeling today?
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {moods.map((mood) => (
              <button
                key={mood.value}
                onClick={() => navigate(`/playlist/${mood.value}`)}
                className="group"
              >
                <div
                  className={`relative aspect-square flex items-center justify-center rounded-2xl bg-${mood.color}/20 border border-transparent hover:border-${mood.color} transition-all duration-300 shadow-lg`}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br from-${mood.color}/10 to-transparent rounded-2xl`}></div>
                  <div className="text-center">
                    {mood.icon}
                    <p className="mt-2 text-xl font-bold">{mood.label}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default MoodSelection;