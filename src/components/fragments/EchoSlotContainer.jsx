import PropTypes from "prop-types";
import { motion } from "framer-motion";

export const EchoSlotContainer = ({ slots, totalCost, maxCost }) => {
  return (
    <div className="space-y-3">
      <div className="flex justify-between items-center border-b border-white/10 pb-2">
        <span className="text-xs text-white/50 uppercase tracking-wider">
          Echo Equipment
        </span>
        <span className="text-xs font-mono text-cyan-300">
          Cost {totalCost}/{maxCost}
        </span>
      </div>
      <div className="space-y-2">
        {slots.map((slot, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="flex items-center justify-between p-2 bg-black/30 border border-white/10 rounded-lg hover:border-cyan-400/30 transition"
          >
            <div className="flex items-center gap-3">
              <span className="text-xl">{slot.icon || "🔹"}</span>
              <div>
                <span className="text-[11px] font-mono text-white/40">
                  COST {slot.cost}
                </span>
                <p className="text-xs text-white/80">{slot.mainStat}</p>
              </div>
            </div>
            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-400/30 flex items-center justify-center">
              <span className="text-[10px] text-cyan-300">{slot.cost}</span>
            </div>
          </motion.div>
        ))}
      </div>
      {totalCost === maxCost && (
        <div className="mt-2 text-center text-[10px] text-green-400/70 bg-green-500/10 rounded-full py-1 px-2">
          ✓ Max cost achieved
        </div>
      )}
    </div>
  );
};

EchoSlotContainer.propTypes = {
  slots: PropTypes.arrayOf(
    PropTypes.shape({
      cost: PropTypes.number.isRequired,
      mainStat: PropTypes.string.isRequired,
      icon: PropTypes.string,
    }),
  ).isRequired,
  totalCost: PropTypes.number.isRequired,
  maxCost: PropTypes.number,
};

EchoSlotContainer.defaultProps = {
  maxCost: 12,
};
