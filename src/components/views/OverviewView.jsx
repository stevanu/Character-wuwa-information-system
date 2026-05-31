import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { AttributePanel } from "../fragments/AttributePanel";
import { Heart } from "lucide-react";

export const OverviewView = ({ character }) => {
  const { name, element, stats, version } = character;

  return (
    <motion.div className="space-y-5">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div>
          <h2 className="text-2xl font-bold tracking-wider bg-linear-to-r from-white to-cyan-200 bg-clip-text">
            {name}
          </h2>
          <div className="flex gap-2 mt-1">
            <span className="text-[10px] bg-cyan-500/20 px-2 py-0.5 rounded-full border border-cyan-400/40">
              ★5 {element}
            </span>
            <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded-full">
              {version}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-1 text-amber-400">
          <Heart size={14} fill="currentColor" />
          <span className="text-xs">Intimacy {stats.intimacy}</span>
        </div>
      </div>

      <AttributePanel
        hp={stats.hp}
        atk={stats.atk}
        def={stats.def}
        energyRegen={stats.energyRegen}
        critRate={stats.critRate}
        critDmg={stats.critDmg}
        combatRole={stats.combatRole}
        element={element}
      />

      <div className="flex gap-3 mt-2 pt-2 border-t border-white/10">
        <div className="flex-1 text-center p-2 bg-white/5 rounded-lg">
          <p className="text-[10px] text-white/40">MAX LEVEL</p>
          <p className="text-sm font-mono font-bold">90/90</p>
        </div>
        <div className="flex-1 text-center p-2 bg-white/5 rounded-lg">
          <p className="text-[10px] text-white/40">FORTE SUM</p>
          <p className="text-sm font-mono font-bold">
            {character.forteLevels.reduce((a, b) => a + b, 0)}/60
          </p>
        </div>
      </div>
    </motion.div>
  );
};

OverviewView.propTypes = {
  character: PropTypes.object.isRequired,
};
