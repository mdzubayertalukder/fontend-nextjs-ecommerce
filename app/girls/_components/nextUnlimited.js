"use client";
import React from "react";

export default function NextUnlimited() {
  return (
    <section className="py-1 sm:py-6 bg-white">
      <div className="max-w-7xl mx-auto px-5 lg:px-10">
        <div className="border border-blue-800  flex flex-col lg:grid lg:grid-cols-3 items-center gap-4  p-2">
          {/* Start Section */}
          <div className="flex items-center justify-center lg:justify-start">
            <h3 className="text-2xl   whitespace-nowrap">
              <span className="text-blue-800">next</span>{" "}
              <span className="text-blue-800 font-semibold">unlimited</span>
            </h3>
          </div>

          {/* Center Section */}
          <div className="flex items-center justify-center text-center">
            <p className="text-xs sm:text-sm text-gray-700 lg:whitespace-nowrap max-w-md lg:max-w-none">
              Enjoy <span className="font-bold">free delivery</span> across
              fashion & furniture, just{" "}
              <span className="font-bold">£22.50</span> a year{" "}
              <a
                href="#"
                className="text-xs underline text-gray-600 hover:text-gray-800"
              >
                T&Cs apply
              </a>
            </p>
          </div>

          {/* End Section */}
          <div className="flex items-center justify-center lg:justify-end">
            <button className="bg-gradient-to-r from-blue-800 to-blue-500 text-white text-sm font-medium px-4 sm:px-5 py-1.5 rounded-full transition-all duration-200 w-full sm:w-auto min-w-[120px]">
              Add to bag
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}