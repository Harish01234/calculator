"use client";
import React, { useState, useEffect } from "react";
import CalculationInput from "./CalculationInput";

const CalculationFirst: React.FC = () => {
  const [tabil, setTabil] = useState(0);
  const [asol, setAsol] = useState(0);
  const [sudh, setSudh] = useState(0);
  const [bandok, setBandok] = useState(0);
  const [home, setHome] = useState(0);
  const [dukan, setDukan] = useState(0);
  const [raja, setRaja] = useState(0);
  const [extras, setExtras] = useState(0);

  // 👇 store computed values safely after hydration
  const [endAns1, setEndAns1] = useState(0);
  const [endAns2, setEndAns2] = useState(0);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    // ensures client-side only render (fix hydration)
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (isHydrated) {
      const sumLeft = tabil + asol + sudh;
      setEndAns1(sumLeft - bandok);
      setEndAns2(home + dukan + raja + (extras || 0));
    }
  }, [tabil, asol, sudh, bandok, home, dukan, raja, extras, isHydrated]);

  const handleCheck = () => {
    if (endAns1 === endAns2) {
      alert("✅ Hisab mil gaya! 🎉");
    } else {
      alert("❌ Hisab nahi mila! Check the numbers again.");
    }
  };

  if (!isHydrated) {
    // prevent mismatch: render static placeholder on server
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white text-xl font-semibold">
        Loading Hisab Calculator...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-gray-800 to-gray-900 text-white px-4 py-6">
      <div className="w-full max-w-5xl bg-gray-800/80 backdrop-blur-md p-6 md:p-10 rounded-3xl shadow-2xl border border-gray-700">
        <h1 className="text-2xl md:text-3xl font-bold text-center mb-8 text-amber-400 tracking-wide">
          💰 Hisab Reminder Calculator
        </h1>

        {/* Two column layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-14 text-base md:text-lg font-medium">
          {/* LEFT SIDE */}
          <div className="bg-gray-900/50 rounded-2xl p-4 md:p-6 border border-gray-700 shadow-md">
            <h2 className="text-center text-amber-300 font-semibold mb-3 text-lg">
              🧮 Left Side
            </h2>

            <CalculationInput label="Tabil" value={tabil} onChange={setTabil} />
            <CalculationInput label="+ Asol" value={asol} onChange={setAsol} />
            <CalculationInput label="+ Sudh" value={sudh} onChange={setSudh} />

            <div className="border-t border-gray-700 my-3"></div>

            <div className="flex justify-between text-sm md:text-base">
              <span className="text-gray-300">= Ans</span>
              <span className="text-amber-400 font-bold">
                {tabil + asol + sudh}
              </span>
            </div>

            <CalculationInput label="- Bandok" value={bandok} onChange={setBandok} />

            <div className="border-t border-gray-700 my-3"></div>

            <div className="flex justify-between items-center text-base md:text-lg">
              <span className="text-gray-300">End Ans 1</span>
              <span className="text-green-400 font-extrabold">{endAns1}</span>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="bg-gray-900/50 rounded-2xl p-4 md:p-6 border border-gray-700 shadow-md">
            <h2 className="text-center text-amber-300 font-semibold mb-3 text-lg">
              📊 Right Side
            </h2>

            <CalculationInput label="Home" value={home} onChange={setHome} />
            <CalculationInput label="Dukan" value={dukan} onChange={setDukan} />
            <CalculationInput label="Raja" value={raja} onChange={setRaja} />
            <CalculationInput
              label="+ Extras (optional)"
              value={extras}
              onChange={setExtras}
            />

            <div className="border-t border-gray-700 my-3"></div>

            <div className="flex justify-between items-center text-base md:text-lg">
              <span className="text-gray-300">End Ans 2</span>
              <span className="text-green-400 font-extrabold">{endAns2}</span>
            </div>
          </div>
        </div>

        {/* Button */}
        <div className="text-center mt-10">
          <button
            onClick={handleCheck}
            className="px-8 py-3 bg-amber-500 hover:bg-amber-400 text-black font-semibold text-lg rounded-full shadow-lg transition-transform hover:scale-105 active:scale-95"
          >
            Check Hisab
          </button>
        </div>
      </div>
    </div>
  );
};

export default CalculationFirst;
