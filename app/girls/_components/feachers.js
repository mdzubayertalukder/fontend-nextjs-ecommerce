"use client";
import React from "react";

export default function Feachers() {
  const brandItems = [
    {
      title: "NEW SEASON CHECKS",
      image: "https://www.next.co.uk/cms/resource/blob/1210052/793f0bd504b43e68562f4c1a500fc6a4/21-08-25-featured-1-girls-data.jpg",
      description: "Bring on autumn with a classic check: discover this timeless print on all their favorite styles."
    },
    {
      title: "WET WEATHER ESSENTIALS",
      image: "https://www.next.co.uk/cms/resource/blob/1249676/c72044fa6e49d6d7f0564a02725918f7/12-09-25-featured-2-girls-data.jpg",
      description: "Made for downpours, puddles and unexpected showers."
    },
    {
      title: "SCHOOLWEAR ESSENTIALS",
      image: "https://www.next.co.uk/cms/resource/blob/1210034/e9240fe4ee8ca46cffa280d9c176edcb/21-08-25-featured-3-girls-data.jpg",
      description: "From easy-iron shirts to comfy trousers, send them back to school in quality uniform from NEXT."
    }
  ];
  return (
    <section className="pt-10 bg-background">
      <div className="px-5 lg:px-10">
        <h2 className="text-xl text-start font-bold mb-5">FEATURED</h2>
        <div className="grid md:grid-cols-3 gap-2">
          {brandItems.map((item, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="relative overflow-hidden mb-4">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  className="w-full h-96 object-cover"
                />
                <div className="text-black mt-2">
                  <h3 className="text-lg font-bold uppercase">
                    {item.title}
                  </h3>
                  <p className="text-xs pe-5 mt-1">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
