import { motion } from "framer-motion";
import PropTypes from "prop-types";

export const WeaponView = ({ weapon }) => (
  <motion.div className="space-y-4">
    <div className="flex justify-between items-center border-b border-white/10 pb-3">
      <h3 className="text-xl font-bold text-white/90">{weapon.name}</h3>
      <span className="text-xs bg-white/10 px-2 py-1 rounded">
        Lv.{weapon.level}
      </span>
    </div>
    <div className="flex gap-4 items-center">
      <div className="w-16 h-16 bg-gradient-to-br from-slate-700 to-cyan-900 rounded-2xl flex items-center justify-center text-3xl">
        ⚔️
      </div>
      <div>
        <p className="text-sm">
          Base ATK <span className="text-cyan-300 font-bold">{weapon.atk}</span>{" "}
          &nbsp;| CRIT Rate {weapon.critRate}%
        </p>
        <p className="text-xs text-white/50">Rank {weapon.rank}</p>
      </div>
    </div>
    <div className="bg-black/30 p-3  rounded-xl border border-white/10 max-h-48 overflow-y-auto custom-scroll">
      <p className="text-xs leading-relaxed text-gray-300">
        {weapon.description}
      </p>
    </div>
    <div className="flex gap-3 pt-2">
      <button className="flex-1 py-2 bg-cyan-600/40 border border-cyan-400 rounded-lg text-sm font-semibold backdrop-blur hover:bg-cyan-600/60 transition">
        SWITCH
      </button>
      <button className="flex-1 py-2 bg-white/10 border border-white/20 rounded-lg text-sm font-semibold">
        UPGRADE
      </button>
    </div>
  </motion.div>
);

WeaponView.propTypes = {
  weapon: PropTypes.object.isRequired,
};
