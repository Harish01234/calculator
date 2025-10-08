import React from "react";

interface CalculationInputProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
}

const CalculationInput: React.FC<CalculationInputProps> = ({
  label,
  value,
  onChange,
}) => {
  return (
    <div className="mb-4">
      <label className="block text-base md:text-lg font-semibold text-amber-300 mb-1 tracking-wide">
        {label}
      </label>
      <input
        type="number"
        value={value}
        onChange={(e) => onChange(Number(e.target.value) || 0)}
        className="w-full p-2.5 md:p-3 rounded-md bg-gray-950/70 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-400 text-base md:text-lg text-white placeholder-gray-400"
        placeholder="Enter amount"
      />
    </div>
  );
};

export default CalculationInput;
