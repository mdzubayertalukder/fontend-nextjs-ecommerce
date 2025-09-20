"use client";
import React from "react";

export default function TrendingSection() {
  const trendingItems = [
    {
      title: "THE AUTUMN EDIT",
      image: "https://www.next.co.uk/cms/resource/blob/1210042/2de9932ba1d6fd032964c9c13fa12da7/21-08-25-trending-feature-1-girls-data.jpg"
    },
    {
      title: "PLAYGROUND",
      image: "https://www.next.co.uk/cms/resource/blob/1210044/93a4542b47a9af32aa7ccbb94181053e/21-08-25-trending-feature-2-girls-data.jpg"
    },
    {
      title: "SEPTEMBER UNIFORM",
      image: "https://www.next.co.uk/cms/resource/blob/1210038/48a57e7002a5b0eeef1ec2aee2e1a3fd/21-08-25-trending-feature-3-girls-data.jpg"
    }
  ];
  return (
    <section className="pt-10 bg-background">
      <div className="px-5 lg:px-10">
        <h2 className="text-xl text-start font-bold mb-5">TRENDING NOW</h2>
        <div className="grid md:grid-cols-3 gap-2">
          {trendingItems.map((item, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="relative overflow-hidden mb-4">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  className="w-full h-96 object-cover"
                />
                <div className="absolute inset-0 transition-colors" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-md font-bold">{item.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}