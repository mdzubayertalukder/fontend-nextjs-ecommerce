"use client";

import { Mail } from "lucide-react";

export default function Newsletter() {
  return (
    <section className="py-8 px-5 bg-gray-50">
      <div className=" text-center">
        <div className="mb-6">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-white rounded-full shadow-sm mb-4">
            <Mail className="w-6 h-6 text-gray-600" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            BE IN THE KNOW
          </h2>
        </div>

        <div className="mb-6">
          <p className="text-xs text-gray-900 ">
            Keep up to date with the latest heat news, including exclusive
            offers and not to be missed sale and <br />
            store events.
          </p>

          <p className="text-xs text-gray-900">
            Enter your email address below to opt in to email marketing.
          </p>
        </div>

        <div className="space-y-4 pt-5">
          <div>
            <input
              type="email"
              placeholder="Email Address"
              className="w-72 py-2 border border-gray-300 rounded-md text-center bg-white text-gray-500"
            />
          </div>

          <button
            className="w-72 py-2 bg-black text-white font-medium  rounded-md cursor-default"
            disabled
          >
            SUBSCRIBE
          </button>
        </div>

        <p className="text-xs text-gray-900 mt-4 leading-relaxed">
          See Flint&apos;s{" "}
          <a href="#" className="underline hover:no-underline">
            full Terms and Conditions
          </a>{" "}
          and{" "}
          <a href="#" className="underline hover:no-underline">
            Privacy Policy
          </a>{" "}
          to find out more.
        </p>
      </div>
    </section>
  );
}
