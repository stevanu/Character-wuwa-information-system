import PropTypes from "prop-types";
import { StatProgressBar } from "../elements/StatProgressBar";
import { Shield, Swords, Battery, Snowflake } from "lucide-react";

export const AttributePanel = ({
  hp,
  atk,
  def,
  energyRegen,
  critRate,
  critDmg,
  combatRole,
  element,
}) => {
  const stats = [
    { label: "HP", value: hp, icon: Shield, maxVal: 20000 },
    { label: "ATK", value: atk, icon: Swords, maxVal: 3000 },
    { label: "DEF", value: def, icon: Shield, maxVal: 2000 },
    {
      label: "Energy Regen",
      value: energyRegen,
      icon: Battery,
      maxVal: 150,
      suffix: "%",
    },
  ];

  const elementColor =
    {
      Glacio: "cyan",
      Fusion: "orange",
      Spectro: "purple",
      Aero: "emerald",
      Electro: "yellow",
      Havoc: "red",
    }[element] || "cyan";

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-black/30 p-3 rounded-xl border border-white/10"
          >
            <div className="flex items-center gap-2 mb-1">
              <stat.icon size={14} className={`text-${elementColor}-400`} />
              <span className="text-[10px] text-white/50 uppercase tracking-wider">
                {stat.label}
              </span>
            </div>
            <p className="text-xl font-mono font-semibold tracking-wide">
              {stat.value.toLocaleString()}
              {stat.suffix || ""}
            </p>
            <StatProgressBar value={stat.value} max={stat.maxVal} />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-black/30 p-3 rounded-xl border border-white/10">
          <p className="text-[10px] text-white/50 uppercase">Crit Rate</p>
          <p className="text-xl font-mono font-semibold">{critRate}%</p>
          <StatProgressBar
            value={critRate}
            max={100}
            color="from-amber-400 to-red-500"
          />
        </div>
        <div className="bg-black/30 p-3 rounded-xl border border-white/10">
          <p className="text-[10px] text-white/50 uppercase">Crit DMG</p>
          <p className="text-xl font-mono font-semibold">{critDmg}%</p>
          <StatProgressBar
            value={critDmg}
            max={300}
            color="from-amber-400 to-red-500"
          />
        </div>
      </div>

      <div className="mt-2 p-3 bg-gradient-to-r from-cyan-950/30 to-transparent rounded-xl border border-white/20 flex items-center gap-3">
        <div className="p-2 bg-white/10 rounded-full">
          <Snowflake size={20} className={`text-${elementColor}-300`} />
        </div>
        <div>
          <p className="text-xs text-white/50 uppercase tracking-wider">
            Combat Role
          </p>
          <p className="font-semibold tracking-wide text-sm">{combatRole}</p>
        </div>
        <span
          className={`ml-auto text-[10px] bg-${elementColor}-500/20 px-2 py-1 rounded-full border border-${elementColor}-400/40 text-${elementColor}-300`}
        >
          {element} DPS
        </span>
      </div>
    </div>
  );
};

AttributePanel.propTypes = {
  hp: PropTypes.number.isRequired,
  atk: PropTypes.number.isRequired,
  def: PropTypes.number.isRequired,
  energyRegen: PropTypes.number.isRequired,
  critRate: PropTypes.number.isRequired,
  critDmg: PropTypes.number.isRequired,
  combatRole: PropTypes.string.isRequired,
  element: PropTypes.string.isRequired,
};
