import { motion } from "framer-motion";
import PropTypes from "prop-types";
import { Zap } from "lucide-react";

export const ForteNode = ({ label, level, maxLevel, type }) => {
  const isMaxed = level === maxLevel;
  const percentage = (level / maxLevel) * 100;

  const typeColor =
    {
      basic: "from-blue-400 to-cyan-300",
      skill: "from-purple-400 to-pink-300",
      liberation: "from-orange-400 to-red-300",
      circuit: "from-green-400 to-emerald-300",
      intro: "from-indigo-400 to-blue-300",
      outro: "from-rose-400 to-pink-300",
    }[type] || "from-cyan-400 to-blue-500";

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className={`p-3 rounded-xl border transition-all ${
        isMaxed
          ? "border-cyan-500/60 bg-cyan-950/30 shadow-[0_0_15px_rgba(34,211,238,0.3)]"
          : "border-white/10 bg-black/30 hover:border-white/20"
      }`}
    >
      <div className="flex justify-between items-start">
        <div className="flex items-center gap-2">
          <Zap size={12} className="text-cyan-400" />
          <p className="text-[11px] text-white/50 uppercase tracking-wider">
            {label}
          </p>
        </div>
        <span className="text-[10px] bg-white/10 px-1.5 py-0.5 rounded font-mono">
          {level}/{maxLevel}
        </span>
      </div>
      <div className="mt-2">
        <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 0.4 }}
            className={`h-full bg-gradient-to-r ${typeColor} rounded-full shadow-[0_0_6px_cyan]`}
          />
        </div>
      </div>
      {isMaxed && (
        <div className="mt-2 text-[9px] text-cyan-300 text-right">
          MAX LEVEL
        </div>
      )}
    </motion.div>
  );
};

ForteNode.propTypes = {
  label: PropTypes.string.isRequired,
  level: PropTypes.number.isRequired,
  maxLevel: PropTypes.number,
  type: PropTypes.oneOf([
    "basic",
    "skill",
    "liberation",
    "circuit",
    "intro",
    "outro",
  ]),
};

ForteNode.defaultProps = {
  maxLevel: 10,
  type: "basic",
};
