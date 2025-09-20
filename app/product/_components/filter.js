"use client"
import React from 'react'
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { MoreHorizontal } from "lucide-react";

export default function Filter() {
    const [newInChecked, setNewInChecked] = useState(false);
  return (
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
  )
}