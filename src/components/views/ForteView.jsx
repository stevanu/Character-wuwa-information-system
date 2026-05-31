import { motion } from "framer-motion";
import PropTypes from "prop-types";

export const ForteView = ({ levels }) => {
  const labels = [
    "Normal Attack",
    "Resonance Skill",
    "Resonance Liberation",
    "Forte Circuit",
    "Intro Skill",
    "Outro Skill",
  ];

  return (
    <motion.div className="grid grid-cols-2 gap-3">
      {labels.map((label, idx) => (
        <div
          key={idx}
          className={`p-3 rounded-xl border ${
            levels[idx] === 10
              ? "border-cyan-500/60 bg-cyan-950/30 shadow-[0_0_15px_rgba(34,211,238,0.3)]"
              : "border-white/10 bg-black/30"
          }`}
        >
          <p className="text-[11px] text-white/50 uppercase">{label}</p>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-xl font-bold">{levels[idx]}</span>
            <span className="text-white/40">/10</span>
            {levels[idx] === 10 && (
              <span className="text-[10px] bg-cyan-500/40 px-1 rounded">
                MAX
              </span>
            )}
          </div>
          <div className="h-1 w-full bg-white/10 rounded-full mt-2 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full"
              style={{ width: `${(levels[idx] / 10) * 100}%` }}
            />
          </div>
        </div>
      ))}
    </motion.div>
  );
};

ForteView.propTypes = {
  levels: PropTypes.arrayOf(PropTypes.number).isRequired,
};
