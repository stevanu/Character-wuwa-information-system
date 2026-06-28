import { useState } from "react";
import { motion } from "framer-motion";
import { GameScreenLayout } from "./components/layouts/GameScreenLayout";
import { OverviewView } from "./components/views/OverviewView";
import { WeaponView } from "./components/views/WeaponView";
import { EchoView } from "./components/views/EchoView";
import { ForteView } from "./components/views/ForteView";
import { InformationView } from "./components/views/InformationView";
import { characters } from "./constants/mockData";

function App() {
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedCharacter, setSelectedCharacter] = useState(
    characters.find((c) => c.id === "denia"),
  );

  const leftPanel = () => {
    switch (activeTab) {
      case "overview":
        return <OverviewView character={selectedCharacter} />;
      case "weapon":
        return <WeaponView weapon={selectedCharacter.weapon} />;
      case "echo":
        return <EchoView echoSet={selectedCharacter.echoSet} />;
      case "forte":
        return <ForteView levels={selectedCharacter.forteLevels} />;
      case "info":
        return <InformationView character={selectedCharacter} />;
      default:
        return <OverviewView character={selectedCharacter} />;
    }
  };

  const rightRoster = characters.map((char) => (
    <button
      key={char.id}
      onClick={() => setSelectedCharacter(char)}
      className={`relative flex-shrink-0  w-25 h-25 lg:w-20 lg:h-20 rounded-full bg-gradient-to-br from-slate-800/80 to-slate-900/80 border-2 transition-all duration-200 flex flex-col items-center justify-center backdrop-blur-sm hover:scale-105 ${
        selectedCharacter.id === char.id
          ? "border-cyan-400 shadow-[0_0_12px_cyan]"
          : "border-white/20"
      }`}
    >
      <img
        src={char.imageUrl}
        alt={char.name}
        className="w-full h-full object-cover object-top rounded-2xl"
      />
      <span className="text-[8px] absolute bottom-1 text-white/60">
        {char.element[0]}
      </span>
      {selectedCharacter.id === char.id && (
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-cyan-400 rounded-full animate-pulse" />
      )}
      <span
        className={`text-[10px] lg:text-xs font-medium transition-colors ${
          selectedCharacter.id === char.id ? "text-cyan-300" : "text-white/80"
        }`}
      >
        {char.name.split(" ")[0]}
      </span>
    </button>
  ));

  const characterCanvas = (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial from-cyan-500/10 via-transparent to-transparent opacity-40 pointer-events-none" />
      <motion.div
        key={selectedCharacter.id}
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="relative z-10 flex flex-col items-center"
      >
        <div className="w-84 h-68 lg:w-64 lg:h-69 rounded-3xl overflow-hidden border-2 border-cyan-400/50 shadow-2xl bg-gradient-to-tr from-slate-800/60 to-cyan-900/40">
          {selectedCharacter.imageUrl ? (
            <img
              src={selectedCharacter.imageUrl}
              alt={selectedCharacter.name}
              className="w-full h-full object-cover object-top"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-6xl">
              {selectedCharacter.element === "Glacio" ? "❄️" : "🌟"}
              {selectedCharacter.name[0]}
            </div>
          )}
        </div>
        {/* <div className="w-44 h-44 lg:w-64 lg:h-64 rounded-full bg-gradient-to-tr from-slate-800/60 to-cyan-900/40 backdrop-blur-sm border-2 border-white/20 flex items-center justify-center shadow-2xl">
          <span className="text-6xl filter drop-shadow-lg">
            ❄️{selectedCharacter.name[0]}
          </span>
        </div> */}
        {/* Main Profile Characters*/}
        <div className="mt-6 text-center bg-black/30 backdrop-blur px-6 py-2 rounded-2xl border border-cyan-400/40">
          <p className="text-2xl font-bold tracking-wider">
            {selectedCharacter.name}
          </p>
          <p className="text-[10px] text-cyan-300">
            {selectedCharacter.element} · {selectedCharacter.weaponType}
          </p>
        </div>
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[150%] h-8 bg-gradient-to-t from-cyan-400/20 to-transparent blur-md rounded-full" />
      </motion.div>
    </div>
  );

  return (
    <GameScreenLayout
      activeTab={activeTab}
      onTabChange={setActiveTab}
      leftPanel={leftPanel()}
      rightRoster={rightRoster}
      characterCanvas={characterCanvas}
    />
  );
}

export default App;
