"use client";
import React from "react";
import CalculationFirst from "@/components/CalculationFirst";
import CalculationSecond from "@/components/CalculationSecond";

function HomePage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-gray-900 to-slate-950 text-white overflow-x-hidden">
      <section className="py-10 md:py-16 border-b border-gray-800">
        <CalculationFirst />
      </section>

      <section className="py-10 md:py-16">
        <CalculationSecond />
      </section>
    </main>
  );
}

export default HomePage;
