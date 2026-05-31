import { motion } from "framer-motion";
import PropTypes from "prop-types";
import { Lock, Unlock } from "lucide-react";

export const ChainNode = ({ id, name, unlocked, description }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: id * 0.05 }}
      className={`p-3 rounded-xl border transition-all duration-300 ${
        unlocked
          ? "bg-cyan-950/20 border-cyan-400/40 shadow-[0_0_12px_rgba(34,211,238,0.2)]"
          : "bg-black/20 border-white/10 opacity-70"
      }`}
    >
      <div className="flex justify-between items-start">
        <div>
          <span className="text-xs text-white/40 font-mono">S{id}</span>
          <h4 className="font-bold text-sm mt-0.5">{name}</h4>
        </div>
        {unlocked ? (
          <Unlock size={14} className="text-cyan-400" />
        ) : (
          <Lock size={14} className="text-gray-500" />
        )}
      </div>
      <p className="text-xs text-white/60 mt-2 leading-relaxed">
        {description}
      </p>
      {unlocked && (
        <div className="mt-2 text-[10px] text-cyan-400/70 flex items-center gap-1">
          <span>✓ Unlocked</span>
        </div>
      )}
    </motion.div>
  );
};

ChainNode.propTypes = {
  id: PropTypes.number.isRequired,
  name: PropTypes.string.isRequired,
  unlocked: PropTypes.bool.isRequired,
  description: PropTypes.string.isRequired,
};
