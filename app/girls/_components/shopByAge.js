"use client";
import React from "react";

export default function ShopByAge() {
  const ageGroups = [
    "0-2 YEARS",
    "2 YEARS",
    "3 YEARS",
    "4 YEARS",
    "5 YEARS",
    "6 YEARS",
    "7 YEARS",
    "8 YEARS",
    "9 YEARS",
    "10 YEARS",
    "11 YEARS",
    "12 YEARS",
    "13 YEARS",
    "14 YEARS",
    "15+ YEARS",
    "ALL GIRLS",
  ];
  return (
    <section className="py-10 bg-white">
      <div className="px-5 lg:px-10">
        <h2 className="text-xl font-bold mb-6">SHOP BY AGE</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-8 gap-2">
          {ageGroups.map((age, index) => (
            <button
              key={index}
              className="bg-gray-100 text-[10px] font-semibold py-3 px-2 text-center border hover:bg-gray-200 transition rounded hover:underline"
            >
              {age}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
