"use client";

import { ArrowRight } from "lucide-react";

export default function ContinueLearning() {
  return (
    <div className="rounded-3xl bg-white border border-gray-100 p-8 shadow-sm">

      <div className="flex items-center justify-between">

        <div>

          <h2 className="text-2xl font-bold text-gray-900">
            Continue Learning
          </h2>

          <p className="text-gray-500 mt-2">
            Data Structures & Algorithms
          </p>

        </div>

        <button className="rounded-xl bg-blue-600 px-5 py-3 text-white flex items-center gap-2 hover:bg-blue-700">

          Resume

          <ArrowRight size={18} />

        </button>

      </div>

      <div className="mt-8">

        <div className="flex justify-between text-sm mb-2">

          <span className="text-gray-500">
            Progress
          </span>

          <span className="font-semibold">
            72%
          </span>

        </div>

        <div className="h-3 rounded-full bg-gray-200">

          <div className="h-3 rounded-full bg-blue-600 w-[72%]" />

        </div>

      </div>

    </div>
  );
}