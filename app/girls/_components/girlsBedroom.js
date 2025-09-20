"use client";
import React from "react";

export default function GirlsBedroom() {
  const categories = [
    {
      title: "SHOP ALL",
      image: "https://www.next.co.uk/cms/resource/blob/1009650/0ecf75e29a0e1ccd0801780c14b062cc/25-04-25-shop-by-trend-1-girls-data.jpg"
    },
    {
      title: "BEDDING",
      image: "https://www.next.co.uk/cms/resource/blob/1210048/5c1028256ed189f452ef865abd65d4ce/21-08-25-shop-by-trend-2-girls-data.jpg"
    },
    {
      title: "FURNITURE",
      image: "https://www.next.co.uk/cms/resource/blob/1009654/760df3352d83752bd74bdc94d3b6c236/25-04-25-shop-by-trend-3-girls-data.jpg"
    },
    {
      title: "TOYS",
      image: "https://www.next.co.uk/cms/resource/blob/1210040/dc6306c905676e2ff48e66809e33ba1f/21-08-25-shop-by-trend-4-girls-data.jpg"
    },
    {
      title: "CURTAINS & BLINDS",
      image: "https://www.next.co.uk/cms/resource/blob/1009698/f45caa04002b39b76bc1650d0bd21081/25-04-25-shop-by-trend-5-girls-data.jpg"
    },
    {
      title: "LIGHTING",
      image: "https://www.next.co.uk/cms/resource/blob/1209990/35ac55472a00228c96b33f33b75e5b08/21-08-25-shop-by-trend-6-girls-data.jpg"
    }
  ];
  return (
    <section className="py-12 bg-white">
      <div className="mx-auto px-5 lg:px-10">
        <h2 className="text-xl font-bold mb-6">SHOP GIRLS' BEDROOM</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
          {categories.map((item, index) => (
            <div
              key={index}
              className="group cursor-pointer text-center"
            >
              <div className="overflow-hidden shadow">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.title}
                  className="w-full h-40 object-cover group-hover:opacity-90 transition-opacity"
                />
              </div>
              <p className="mt-2 text-[10px] text-start font-medium text-gray-800">
                {item.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}