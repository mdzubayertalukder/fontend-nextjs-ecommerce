"use client";
import { useState } from "react";
import Link from "next/link";
import { Search, Heart, User, ShoppingCart, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const navigationItems = [
  { name: "SCHOOL", href: "/school" },
  { name: "WOMEN", href: "/women" },
  { name: "MEN", href: "/men" },
  { name: "BOYS", href: "/boys" },
  { name: "GIRLS", href: "/girls" },
  { name: "HOME", href: "/" },
  { name: "BABY", href: "/baby" },
  { name: "FURNITURE", href: "/furniture" },
  { name: "BRANDS", href: "/brands" },
  { name: "BEAUTY", href: "/beauty" },
  { name: "GIFTS", href: "/gifts" },
  { name: "SPORTS", href: "/sports" },
  { name: "PRODUCTS", href: "/product" },
  { name: "CLEARANCE", href: "/clearance" },
];

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 w-full z-50 bg-white shadow-md">
        {/* Top Banner */}
        <div className="bg-black text-white py-1 px-4">
          <div className="max-w-7xl mx-auto flex justify-between items-center text-sm">
            <span className="text-center flex-1">
              Next day delivery to home or free to store*
            </span>
            <div className="hidden md:flex gap-4">
              <button className="underline hover:no-underline">
                Store Locator
              </button>
              <button className="underline hover:no-underline">Help</button>
            </div>
          </div>
        </div>

        {/* Main Header */}
        <div className="bg-white ">
          <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-10 sm:py-4">
            <div className="flex items-center justify-between gap-2 sm:gap-4">
              {/* Mobile Menu Button */}
              <Button
                variant="ghost"
                size="sm"
                className="md:hidden"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </Button>

              {/* Search Bar - Desktop */}
              <div className="hidden md:block relative">
                <Input
                  type="text"
                  placeholder="Search for anything here..."
                  className="pl-4 pr-10 py-4 border-gray-300"
                />
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              </div>

              {/* Logo */}
              <div className="flex-shrink-0">
                <Link href="/">
                  <h1 className="text-xl sm:text-2xl font-bold tracking-wider cursor-pointer hover:opacity-80 transition-opacity text-black">
                    NEXT
                  </h1>
                </Link>
              </div>

              {/* Right Actions */}
              <div className="flex items-center gap-1 sm:gap-2">
                <Link href="/login" className="hidden sm:block">
                  <Button variant="ghost" size="sm">
                    <User className="h-4 w-4 sm:h-5 sm:w-5" />
                  </Button>
                </Link>
                {/* Search Icon - Mobile */}
                <Button
                  variant="ghost"
                  size="sm"
                  className="md:hidden p-2"
                  onClick={() => setIsMobileSearchOpen(!isMobileSearchOpen)}
                >
                  <Search className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm" className="relative p-2">
                  <ShoppingCart className="h-4 w-4 sm:h-5 sm:w-5" />
                  <span className="absolute -top-1 -right-1 bg-gray-600 text-white text-xs rounded-full h-4 w-4 sm:h-5 sm:w-5 flex items-center justify-center text-[10px] sm:text-xs">
                    0
                  </span>
                </Button>
                <Button className="bg-gray-600 hover:bg-gray-700 text-white px-3 py-1.5 sm:px-6 sm:py-2 rounded-none font-medium text-xs sm:text-sm">
                  CHECKOUT
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Search Bar */}
        {isMobileSearchOpen && (
          <div className="md:hidden bg-white px-3 sm:px-4 py-2">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="relative flex-1">
                <Input
                  type="text"
                  placeholder="Search..."
                  className="pl-3 pr-8 py-2 sm:py-3 border-gray-300 w-full text-sm"
                  autoFocus
                />
                <Search className="absolute right-2 sm:right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMobileSearchOpen(false)}
                className="p-1.5 sm:p-2"
              >
                <X className="h-4 w-4 sm:h-5 sm:w-5" />
              </Button>
            </div>
          </div>
        )}

        {/* Navigation Menu */}
        <nav className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-10">
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center justify-between py-3">
              {navigationItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-sm font-medium text-gray-700 hover:text-black transition-colors px-2 py-1"
                >
                  {item.name}
                </Link>
              ))}
            </div>

            {/* Mobile Navigation */}
            {isMobileMenuOpen && (
              <div className="md:hidden py-3 sm:py-4 border-t border-gray-200">
                <div className="grid grid-cols-2 gap-1 sm:gap-2">
                  {navigationItems.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="text-xs sm:text-sm font-medium text-gray-700 hover:text-black transition-colors px-2 sm:px-3 py-2 text-left hover:bg-gray-50 rounded"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
                {/* Mobile-only links */}
                <div className="mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-gray-200 flex flex-col gap-1 sm:gap-2">
                  <Link href="/login" className="text-xs sm:text-sm text-gray-600 hover:text-black text-left px-2 sm:px-3 py-1 sm:py-2 hover:bg-gray-50 rounded">
                    Sign In
                  </Link>
                  <Link href="/register" className="text-xs sm:text-sm text-gray-600 hover:text-black text-left px-2 sm:px-3 py-1 sm:py-2 hover:bg-gray-50 rounded">
                    Sign Up
                  </Link>
                  <button className="text-xs sm:text-sm text-gray-600 hover:text-black text-left px-2 sm:px-3 py-1 sm:py-2 hover:bg-gray-50 rounded">
                    Store Locator
                  </button>
                  <button className="text-xs sm:text-sm text-gray-600 hover:text-black text-left px-2 sm:px-3 py-1 sm:py-2 hover:bg-gray-50 rounded">
                    Help
                  </button>
                </div>
              </div>
            )}
          </div>
        </nav>
      </header>
    </>
  );
}
