import { motion } from "framer-motion";
import PropTypes from "prop-types";

export const StatProgressBar = ({
  value,
  max = 100,
  label,
  showPercentage = false,
  color = "from-cyan-400 to-blue-500",
}) => {
  const percentage = Math.min(100, (value / max) * 100);

  return (
    <div className="w-full">
      {label && (
        <div className="flex justify-between text-xs text-white/60 mb-1">
          <span>{label}</span>
          {showPercentage && <span>{Math.round(percentage)}%</span>}
        </div>
      )}
      <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className={`h-full bg-linear-to-r ${color} rounded-full shadow-[0_0_8px_rgba(34,211,238,0.5)]`}
        />
      </div>
    </div>
  );
};

StatProgressBar.propTypes = {
  value: PropTypes.number.isRequired,
  max: PropTypes.number,
  label: PropTypes.string,
  showPercentage: PropTypes.bool,
  color: PropTypes.string,
};
