import { motion } from "framer-motion";
import PropTypes from "prop-types";

export const EchoView = ({ echoSet }) => (
  <motion.div className="space-y-4">
    <div className="bg-black/30 p-3 rounded-xl border border-white/10">
      <p className="text-cyan-300 text-xs uppercase tracking-wider">
        SONATA EFFECT
      </p>
      <p className="text-sm text-gray-200 mt-1">{echoSet.sonata2pc}</p>
      <p className="text-sm text-cyan-200 mt-1">{echoSet.sonata5pc}</p>
    </div>
    <div className="grid grid-cols-2 gap-2 p-2 bg-white/5 rounded-xl">
      <span className="text-xs text-white/70">⭐ 2-Piece Bonus</span>
      <span className="text-xs text-cyan-300 text-right">
        5-Piece: Amplified DMG
      </span>
    </div>
    <div className="text-center text-[11px] text-white/40 border-t border-white/10 pt-3">
      ⚡ Echo main slot: Aleph-1's Creation
    </div>
  </motion.div>
);

EchoView.propTypes = {
  echoSet: PropTypes.object.isRequired,
};
