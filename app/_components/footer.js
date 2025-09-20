"use client";
import {
  Facebook,
  Twitter,
  Instagram,
  MessageCircle,
  MapPin,
  User,
  Globe,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white border-t px-10 border-gray-200">
      {/* Social Media Section */}
      <div className="border-b border-gray-200 py-4">
        <div className="max-w-7xl mx-auto px-5">
          <div className="flex flex-col gap-3 justify-center items-center">
            <h3 className="text-sm font-medium text-gray-900">
              Our Social Networks
            </h3>
            <div className="flex space-x-4">
              <a href="#" className="text-black">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="#" className="text-black">
                <Twitter className="w-6 h-6" />
              </a>
              <a href="#" className="text-black">
                <svg
                  className="w-6 h-6"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.042-3.441.219-.937 1.404-5.965 1.404-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.888-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.357-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24c6.624 0 11.99-5.367 11.99-11.987C24.007 5.367 18.641.001.017.001z" />
                </svg>
              </a>
              <a href="#" className="text-black">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="#" className="text-black">
                <svg
                  className="w-6 h-6"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 0C5.374 0 0 5.373 0 12s5.374 12 12 12 12-5.373 12-12S18.626 0 12 0zm5.568 8.16c-.169 1.858-.896 3.433-2.001 4.72-.524.611-1.107 1.072-1.727 1.39-.621.317-1.294.49-2.013.49s-1.392-.173-2.013-.49c-.62-.318-1.203-.779-1.727-1.39C6.982 11.593 6.255 10.018 6.086 8.16c-.084-.926-.084-1.394 0-2.32.169-1.858.896-3.433 2.001-4.72C8.611.509 9.194.048 9.814-.27 10.435-.587 11.108-.76 11.827-.76s1.392.173 2.013.49c.62.318 1.203.779 1.727 1.39 1.105 1.287 1.832 2.862 2.001 4.72.084.926.084 1.394 0 2.32z" />
                </svg>
              </a>
              <a href="#" className="text-black">
                <svg
                  className="w-6 h-6"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Action Items */}
      <div className="border-b border-gray-200 py-4">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="flex items-start space-x-3">
              <User className="w-6 h-6 text-gray-900 mt-1" />
              <div>
                <h4 className="font-medium text-gray-900 text-xs">
                  My Account
                </h4>
                <p className="text-xs text-gray-600 hover:underline mt-1">
                  Sign in to your account
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Globe className="w-6 h-6 text-gray-900 mt-1" />
              <div>
                <h4 className="font-medium text-gray-900 text-xs">
                  Change Country
                </h4>
                <p className="text-xs text-gray-600 hover:underline mt-1">
                  Choose your shopping location
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <MapPin className="w-6 h-6 text-gray-900 mt-1" />
              <div>
                <h4 className="font-medium text-gray-900 text-xs ">
                  Store Locator
                </h4>
                <p className="text-xs text-gray-600 hover:underline mt-1">
                  Find your nearest store
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <MessageCircle className="w-6 h-6 text-gray-900 mt-1" />
              <div>
                <h4 className="font-medium text-gray-900 text-xs">
                  Start a Chat
                </h4>
                <p className="text-xs text-gray-600 hover:underline mt-1">
                  For general enquiries
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Links Section */}
      <div className="py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {/* Help Column */}
            <div>
              <h5 className="font-medium text-gray-900 text-sm mb-4">Help</h5>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-xs text-gray-900 hover:underline">
                    Frequently Asked Questions
                  </a>
                </li>
                <li>
                  <a href="#" className="text-xs text-gray-900 hover:underline">
                    Delivery Information
                  </a>
                </li>
                <li>
                  <a href="#" className="text-xs text-gray-900 hover:underline">
                    Arrange A Return
                  </a>
                </li>
                <li>
                  <a href="#" className="text-xs text-gray-900 hover:underline">
                    Product Recall
                  </a>
                </li>
                <li>
                  <a href="#" className="text-xs text-gray-900 hover:underline">
                    Customer Services - 0333 777 8000
                  </a>
                </li>
                <li>
                  <a href="#" className="text-xs text-gray-900 hover:underline">
                    Check your service provider for charges
                  </a>
                </li>
                <li>
                  <a href="#" className="text-xs text-gray-900 hover:underline">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="#" className="text-xs text-gray-900 hover:underline">
                    Accessible Site
                  </a>
                </li>
                <li>
                  <a href="#" className="text-xs text-gray-900 hover:underline">
                    Website Accessibility Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="text-xs text-gray-900 hover:underline">
                    Accessibility In Our Stores
                  </a>
                </li>
                <li>
                  <a href="#" className="text-xs text-gray-900 hover:underline">
                    Site Map
                  </a>
                </li>
                <li>
                  <a href="#" className="text-xs text-gray-900 hover:underline">
                    Complaints Process
                  </a>
                </li>
                <li>
                  <a href="#" className="text-xs text-gray-900 hover:underline">
                    Furniture Spare Parts
                  </a>
                </li>
              </ul>
            </div>

            {/* Shopping With Us Column */}
            <div>
              <h5 className="font-medium text-gray-900 text-sm mb-4">
                Shopping With Us
              </h5>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-xs text-gray-900 hover:underline">
                    nextunlimited
                  </a>
                </li>
                <li>
                  <a href="#" className="text-xs text-gray-900 hover:underline">
                    Next Credit Options
                  </a>
                </li>
                <li>
                  <a href="#" className="text-xs text-gray-900 hover:underline">
                    eGift Cards
                  </a>
                </li>
                <li>
                  <a href="#" className="text-xs text-gray-900 hover:underline">
                    Gift Cards
                  </a>
                </li>
                <li>
                  <a href="#" className="text-xs text-gray-900 hover:underline">
                    Gift Experiences
                  </a>
                </li>
                <li>
                  <a href="#" className="text-xs text-gray-900 hover:underline">
                    Flowers, Plants & Wine
                  </a>
                </li>
                <li>
                  <a href="#" className="text-xs text-gray-900 hover:underline">
                    Privacy & Cookie Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="text-xs text-gray-900 hover:underline">
                    Terms & Conditions
                  </a>
                </li>
                <li>
                  <a href="#" className="text-xs text-gray-900 hover:underline">
                    Manually Manage Cookies
                  </a>
                </li>
              </ul>
            </div>

            {/* Departments Column */}
            <div>
              <h5 className="font-medium text-gray-900 text-sm mb-4">
                Departments
              </h5>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-xs text-gray-900 hover:underline">
                    Womens
                  </a>
                </li>
                <li>
                  <a href="#" className="text-xs text-gray-900 hover:underline">
                    Mens
                  </a>
                </li>
                <li>
                  <a href="#" className="text-xs text-gray-900 hover:underline">
                    Boys
                  </a>
                </li>
                <li>
                  <a href="#" className="text-xs text-gray-900 hover:underline">
                    Girls
                  </a>
                </li>
                <li>
                  <a href="#" className="text-xs text-gray-900 hover:underline">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#" className="text-xs text-gray-900 hover:underline">
                    Furniture
                  </a>
                </li>
                <li>
                  <a href="#" className="text-xs text-gray-900 hover:underline">
                    Beauty
                  </a>
                </li>
                <li>
                  <a href="#" className="text-xs text-gray-900 hover:underline">
                    Brands
                  </a>
                </li>
                <li>
                  <a href="#" className="text-xs text-gray-900 hover:underline">
                    Baby
                  </a>
                </li>
                <li>
                  <a href="#" className="text-xs text-gray-900 hover:underline">
                    Sports
                  </a>
                </li>
                <li>
                  <a href="#" className="text-xs text-gray-900 hover:underline">
                    Gifts
                  </a>
                </li>
                <li>
                  <a href="#" className="text-xs text-gray-900 hover:underline">
                    Clearance
                  </a>
                </li>
              </ul>
            </div>

            {/* More From Next Column */}
            <div>
              <h5 className="font-medium text-gray-900 text-sm mb-4">
                More From Next
              </h5>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-xs text-gray-900 hover:underline">
                    Next App
                  </a>
                </li>
                <li>
                  <a href="#" className="text-xs text-gray-900 hover:underline">
                    The Company
                  </a>
                </li>
                <li>
                  <a href="#" className="text-xs text-gray-900 hover:underline">
                    Media & Press
                  </a>
                </li>
                <li>
                  <a href="#" className="text-xs text-gray-900 hover:underline">
                    Careers at Next
                  </a>
                </li>
                <li>
                  <a href="#" className="text-xs text-gray-900 hover:underline">
                    View Our Modern Slavery Statement
                  </a>
                </li>
                <li>
                  <a href="#" className="text-xs text-gray-900 hover:underline">
                    Gender Pay Report
                  </a>
                </li>
                <li>
                  <a href="#" className="text-xs text-gray-900 hover:underline">
                    Corporate Responsibility Report
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-200 py-4">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col justify-center items-center space-y-2 md:space-y-0">
            <a href="#" className="text-sm font-semibold text-black underline">
              View mobile site
            </a>
            <p className="text-sm text-black">
              © 2025 Next Retail Ltd. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
