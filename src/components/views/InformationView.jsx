import { motion } from "framer-motion";
import PropTypes from "prop-types";

export const InformationView = ({ character }) => (
  <motion.div className="space-y-4">
    <div className="bg-black/30 p-4 rounded-xl border border-white/10">
      <p className="text-xs text-white/50 uppercase tracking-wider">
        Backstory
      </p>
      <p className="text-sm leading-relaxed text-gray-200 mt-2">
        {character.name} hails from a distant land, wielding the power of{" "}
        {character.element}. Their journey began in version {character.version}.
      </p>
    </div>
    <div className="text-right text-[10px] text-white/30">
      — VA: Tomatsu Haruka —
    </div>
  </motion.div>
);

InformationView.propTypes = {
  character: PropTypes.object.isRequired,
};
