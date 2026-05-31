import { motion } from "framer-motion";
import PropTypes from "prop-types";
import { Sword, TrendingUp, Shield } from "lucide-react";

export const WeaponCard = ({
  name,
  level,
  atk,
  critRate,
  rank,
  description,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      {/* Header */}
      <div className="flex justify-between items-center border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-cyan-500/20 rounded-xl">
            <Sword size={18} className="text-cyan-300" />
          </div>
          <h3 className="text-xl font-bold text-white/90">{name}</h3>
        </div>
        <span className="text-xs bg-white/10 px-2 py-1 rounded font-mono">
          Lv.{level}
        </span>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-black/30 p-2 rounded-lg border border-white/10">
          <p className="text-[10px] text-white/50 uppercase">Base ATK</p>
          <p className="text-lg font-mono font-bold text-cyan-300">{atk}</p>
        </div>
        <div className="bg-black/30 p-2 rounded-lg border border-white/10">
          <p className="text-[10px] text-white/50 uppercase">CRIT Rate</p>
          <p className="text-lg font-mono font-bold">{critRate}%</p>
        </div>
      </div>

      {/* Rank */}
      <div className="flex items-center gap-2 text-xs text-white/60">
        <TrendingUp size={12} />
        <span>Rank {rank}</span>
        <Shield size={12} className="ml-2" />
        <span>Max Refinement available</span>
      </div>

      {/* Description */}
      <div className="bg-black/30 p-3 rounded-xl border border-white/10 max-h-40 overflow-y-auto custom-scroll">
        <p className="text-xs leading-relaxed text-gray-300">{description}</p>
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-2">
        <button className="flex-1 py-2 bg-cyan-600/40 border border-cyan-400 rounded-lg text-sm font-semibold backdrop-blur hover:bg-cyan-600/60 transition">
          SWITCH
        </button>
        <button className="flex-1 py-2 bg-white/10 border border-white/20 rounded-lg text-sm font-semibold backdrop-blur hover:bg-white/20 transition">
          UPGRADE
        </button>
      </div>
    </motion.div>
  );
};

WeaponCard.propTypes = {
  name: PropTypes.string.isRequired,
  level: PropTypes.string.isRequired,
  atk: PropTypes.number.isRequired,
  critRate: PropTypes.number.isRequired,
  rank: PropTypes.number.isRequired,
  description: PropTypes.string.isRequired,
};
