import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Sword,
  Zap,
  GitBranch,
  Link2,
  Info,
} from "lucide-react";
import PropTypes from "prop-types";

const NAV_ITEMS = [
  { id: "overview", label: "OVERVIEW", icon: LayoutDashboard },
  { id: "weapon", label: "WEAPON", icon: Sword },
  { id: "echo", label: "ECHO", icon: Zap },
  { id: "forte", label: "FORTE", icon: GitBranch },
  { id: "chain", label: "CHAIN", icon: Link2 },
  { id: "info", label: "INFO", icon: Info },
];

export const GameScreenLayout = ({
  activeTab,
  onTabChange,
  leftPanel,
  rightRoster,
  characterCanvas,
}) => {
  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[radial-gradient(ellipse_at_top,_#0f172a,_#030712)] text-white font-sans">
      {/* Top Bar */}

      {/* DESKTOP LAYOUT (≥1024px) */}
      <div className="hidden lg:flex h-full w-full">
        {/* Left Navigation */}
        <div className="w-24 h-full flex flex-col items-center py-8 gap-6 border-r border-white/10 bg-black/20 backdrop-blur-md z-20">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`relative group flex flex-col items-center gap-1 transition-all duration-200 w-full py-2 ${
                  isActive ? "text-cyan-300" : "text-gray-400 hover:text-white"
                }`}
              >
                <div
                  className={`p-2 rounded-xl transition-all ${isActive ? "bg-cyan-500/20 shadow-[0_0_10px_#00aaff]" : ""}`}
                >
                  <Icon size={24} strokeWidth={1.8} />
                </div>
                <span className="text-[10px] tracking-wider font-medium">
                  {item.label}
                </span>
                {isActive && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute -right-[1px] top-1/2 -translate-y-1/2 w-1 h-8 bg-cyan-400 rounded-full shadow-[0_0_8px_cyan]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Center-Left Panel */}
        <div className="w-[380px] h-full flex flex-col p-5 border-r border-white/10 bg-black/20 backdrop-blur-sm z-10 overflow-y-auto custom-scroll">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-xs text-cyan-300 tracking-[0.2em] font-semibold">
              RESONATOR PROFILE
            </h1>
            <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded">
              Lv.MAX
            </span>
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
              className="flex-1"
            >
              {leftPanel}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Center Canvas */}
        <div className="flex-1 relative h-full">{characterCanvas}</div>

        {/* Right Roster (Desktop) */}
        <div className="w-28 h-full flex flex-col items-center py-6 gap-5 border-l border-white/10 bg-black/20 backdrop-blur-md overflow-y-auto custom-scroll">
          {rightRoster}
        </div>
      </div>

      {/* TABLET/MOBILE LAYOUT (<1024px) */}
      <div className="lg:hidden h-full flex flex-col">
        {/* Horizontal Scrollable Roster */}
        <div
          className="flex overflow-x-auto overflow-y-hidden gap-3 p-3 border-b border-white/10 bg-black/30 backdrop-blur-sm custom-scroll"
          style={{ WebkitOverflowScrolling: "touch" }}
        >
          <div className="flex gap-3" style={{ minWidth: "min-content" }}>
            {rightRoster}
          </div>
        </div>

        {/* Konten Utama */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-4">
            <div className="mb-4">
              <h1 className="text-xs text-cyan-300 tracking-[0.2em] font-semibold">
                RESONATOR PROFILE
              </h1>
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {leftPanel}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="fixed bottom-0 left-0 right-0 bg-black/80 backdrop-blur-xl border-t border-white/10 flex justify-around py-3 z-50">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`p-2 rounded-full transition-all ${isActive ? "text-cyan-400 bg-cyan-500/20" : "text-gray-400"}`}
              >
                <Icon size={22} />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

GameScreenLayout.propTypes = {
  activeTab: PropTypes.string.isRequired,
  onTabChange: PropTypes.func.isRequired,
  leftPanel: PropTypes.node.isRequired,
  rightRoster: PropTypes.node.isRequired,
  characterCanvas: PropTypes.node.isRequired,
};
