"use client";

import DashboardLayout from "@/components/layout/DashboardLayout";
import {
  ImageIcon,
  Sparkles,
  Wand2,
  FileImage,
} from "lucide-react";

const templates = [
  "Biology Diagram",
  "Physics Illustration",
  "Chemistry Structure",
  "Math Graph",
  "Flowchart",
  "Mind Map",
];

const styles = [
  "Realistic",
  "3D",
  "Minimal",
  "Flat",
  "Sketch",
  "Infographic",
];

export default function ImageStudioPage() {
  return (
    <DashboardLayout>
      <div className="space-y-8">

        <div className="rounded-3xl bg-gradient-to-r from-purple-600 via-fuchsia-600 to-pink-600 p-10 text-white">
          <div className="flex items-center gap-3">
            <ImageIcon size={34} />
            <h1 className="text-4xl font-bold">
              Image Studio
            </h1>
          </div>

          <p className="mt-4 max-w-3xl text-pink-100 text-lg">
            Create educational images, diagrams, flowcharts and AI illustrations.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">

          <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">

            <h2 className="text-2xl font-bold text-gray-900">
              Generate Image
            </h2>

            <textarea
              placeholder="Describe the image you want..."
              rows={6}
              className="mt-6 w-full rounded-2xl border border-gray-300 p-4 outline-none focus:border-blue-500"
            />

            <div className="mt-6">
              <h3 className="font-semibold text-gray-800">
                Templates
              </h3>

              <div className="mt-3 flex flex-wrap gap-3">
                {templates.map((item) => (
                  <button
                    key={item}
                    className="rounded-xl bg-gray-100 px-4 py-2 hover:bg-blue-100"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <h3 className="font-semibold text-gray-800">
                Style
              </h3>

              <div className="mt-3 flex flex-wrap gap-3">
                {styles.map((item) => (
                  <button
                    key={item}
                    className="rounded-xl border border-gray-300 px-4 py-2 hover:border-blue-500"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <button className="mt-8 flex items-center gap-2 rounded-2xl bg-purple-600 px-6 py-4 text-white hover:bg-purple-700">
              <Sparkles size={18} />
              Generate Image
            </button>

          </div>

          <div className="rounded-3xl border border-dashed border-gray-300 bg-gray-50 p-8 flex flex-col items-center justify-center">

            <FileImage size={70} className="text-gray-400" />

            <h2 className="mt-6 text-2xl font-bold text-gray-700">
              Generated Images
            </h2>

            <p className="mt-3 text-center text-gray-500 max-w-sm">
              Your AI-generated educational images will appear here.
            </p>

            <div className="mt-8 flex items-center gap-2 text-purple-600 font-semibold">
              <Wand2 size={18} />
              Ready to Create
            </div>

          </div>

        </div>

      </div>
    </DashboardLayout>
  );
}