"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";

import { MoreHorizontal } from "lucide-react";

export default function Products() {
  const categories = [
    { name: "Black", image: "https://xcdn.next.co.uk/Common/Items/Default/Default/VisualBanners/Universal/Q96153.jpg" },
    { name: "White", image: "https://xcdn.next.co.uk/Common/Items/Default/Default/VisualBanners/Universal/N32354.jpg" },
    { name: "Touch", image: "https://xcdn.next.co.uk/Common/Items/Default/Default/VisualBanners/Universal/B15473.jpg" },
    { name: "High Top", image: "https://xcdn.next.co.uk/Common/Items/Default/Default/VisualBanners/Universal/Q93508.jpg" },
    { name: "Casual", image: "https://xcdn.next.co.uk/Common/Items/Default/Default/VisualBanners/Universal/K72580.jpg" },
    { name: "Sportswear", image: "https://xcdn.next.co.uk/Common/Items/Default/Default/VisualBanners/Universal/Q94587.jpg" }
  ];
  
  const brands = [
    { name: "Next", logo: "https://xcdn.next.co.uk/Common/Items/Default/Default/VisualBanners/Universal/Next.jpg" },
    { name: "Nike", logo: "https://xcdn.next.co.uk/Common/Items/Default/Default/VisualBanners/Universal/Nike.jpg" },
    { name: "adidas", logo: "https://xcdn.next.co.uk/Common/Items/Default/Default/VisualBanners/Universal/Adidas-logo.jpg" }
  ];
  
  const sizeRanges = [
    "UK 3 - 6.5 (EU 19 - 23.5)",
    "UK 7 - 9.5 (EU 24 - 27.5)",
    "UK 10 - 12.5 (EU 28 - 31)",
    "UK 13 - 3.5 (EU 32 - 36)",
    "UK 4 - 8.5 (EU 37 - 42.5)"
  ];

  const [newInChecked, setNewInChecked] = useState(false);
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-foreground mb-4">
          PRODUCTS FOUND <span className="text-muted-foreground">(1234)</span>
        </h1>

        <p className="text-foreground text-balance leading-relaxed max-w-4xl mx-auto">
          Upgrade their footwear rotation with our stylish selection of girl's trainers. We've got sporty and modern
          trainers in lace-up and touch fastenings, perfect for PE, outdoo...{" "}
          <button className="text-primary hover:underline font-medium">Read more</button>
        </p>
      </div>

      {/* Category Icons */}
      <div className="flex flex-wrap justify-center items-center gap-2 mb-8">
      {categories.map((category) => (
        <div key={category.name} className="flex flex-col items-center group cursor-pointer">
          <div className=" flex items-center justify-center mb-2  ">
            <img
              src={category.image || "/placeholder.svg"}
              alt={category.name}
              className="w-12 h-12 object-contain"
            />
          </div>
          <span className="text-[10px] font-medium text-foreground text-center">{category.name}</span>
        </div>
      ))}

      {/* Brand Logos */}
      {brands.map((brand) => (
        <div key={brand.name} className="flex flex-col items-center group cursor-pointer">
          <div className="  flex items-center justify-center mb-2 ">
            <img src={brand.logo || "/placeholder.svg"} alt={brand.name} className="w-12 h-12 object-contain" />
          </div>
          <span className="text-[10px] font-medium text-foreground text-center">{brand.name}</span>
        </div>
      ))}
    </div>

    {/* Size Ranges */}
    <div className="grid grid-cols-2 sm:grid-cols-5 justify-center gap-4 lg:px-20 mb-8">
      {sizeRanges.map((size) => (
        <button
          key={size}
          className="px-4 py-2 text-xs border border-border rounded-md hover:bg-accent hover:text-accent-foreground transition-colors"
        >
          {size}
        </button>
      ))}
    </div>

    {/* Filters */}
    <div className="flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-3 sm:gap-4">
      {/* New In Checkbox */}
      <div className="flex items-center space-x-2">
        <Checkbox id="new-in" checked={newInChecked} onCheckedChange={setNewInChecked} />
        <label htmlFor="new-in" className="text-xs sm:text-sm font-medium text-foreground cursor-pointer">
          New In (206)
        </label>
      </div>

      {/* Filter Dropdowns */}
      <div className="flex flex-wrap gap-2 sm:gap-3 w-full sm:w-auto">
        <Select>
          <SelectTrigger className="w-full sm:w-[120px] md:w-[140px] text-xs sm:text-sm">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="trainers">Trainers</SelectItem>
            <SelectItem value="boots">Boots</SelectItem>
            <SelectItem value="sandals">Sandals</SelectItem>
          </SelectContent>
        </Select>

        <Select>
          <SelectTrigger className="w-full sm:w-[100px] md:w-[120px] text-xs sm:text-sm">
            <SelectValue placeholder="Size" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="uk3-6">UK 3-6</SelectItem>
            <SelectItem value="uk7-9">UK 7-9</SelectItem>
            <SelectItem value="uk10-12">UK 10-12</SelectItem>
          </SelectContent>
        </Select>

        <Select>
          <SelectTrigger className="w-full sm:w-[100px] md:w-[120px] text-xs sm:text-sm">
            <SelectValue placeholder="Colour" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="black">Black</SelectItem>
            <SelectItem value="white">White</SelectItem>
            <SelectItem value="pink">Pink</SelectItem>
          </SelectContent>
        </Select>

        <Select>
          <SelectTrigger className="w-full sm:w-[100px] md:w-[120px] text-xs sm:text-sm">
            <SelectValue placeholder="Brand" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="next">Next</SelectItem>
            <SelectItem value="nike">Nike</SelectItem>
            <SelectItem value="adidas">adidas</SelectItem>
          </SelectContent>
        </Select>

        {/* More Button */}
        <Button variant="outline" className="gap-1 sm:gap-2 bg-transparent text-xs sm:text-sm px-3 sm:px-4">
          MORE
          <MoreHorizontal className="h-3 w-3 sm:h-4 sm:w-4" />
        </Button>

        {/* Sort Dropdown */}
        <Select>
          <SelectTrigger className="w-full sm:w-[100px] md:w-[120px] text-xs sm:text-sm">
            <SelectValue placeholder="Sort" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">Newest</SelectItem>
            <SelectItem value="price-low">Price: Low to High</SelectItem>
            <SelectItem value="price-high">Price: High to Low</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Clear All Filters */}
      <button className="text-xs sm:text-sm text-primary hover:underline font-medium w-full sm:w-auto text-left sm:text-right sm:ml-auto mt-2 sm:mt-0">
        Clear All Filters
      </button>
    </div>
  </div>
  )
}