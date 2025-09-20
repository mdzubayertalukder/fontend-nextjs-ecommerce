import React from "react";

export default function Clearance() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            CLEARANCE SALE
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Discover amazing deals on our clearance items
          </p>
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Coming Soon
            </h2>
            <p className="text-gray-600">
              Our clearance section is being updated with the latest deals and discounts.
              Check back soon for amazing offers!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
