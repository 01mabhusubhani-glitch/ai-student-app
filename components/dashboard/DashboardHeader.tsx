"use client";

import { BookOpen, Sparkles } from "lucide-react";

export default function DashboardHeader() {
  return (
    <div className="rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 p-8 text-white shadow-xl">

      <div className="flex items-center justify-between">

        <div>

          <p className="text-sm uppercase tracking-widest opacity-80">
            Welcome Back 👋
          </p>

          <h1 className="mt-2 text-4xl font-bold">
            Study Smarter with AI
          </h1>

          <p className="mt-4 max-w-2xl text-blue-100">
            Everything you need to learn faster in one place—
            AI Assistant, Notes, Flashcards, Image Studio,
            Research, and PDF AI.
          </p>

        </div>

        <div className="hidden lg:flex">

          <div className="rounded-3xl bg-white/10 p-6 backdrop-blur">

            <Sparkles size={60} />

          </div>

        </div>

      </div>

      <div className="mt-8 flex gap-4">

        <button className="rounded-xl bg-white px-6 py-3 font-semibold text-blue-700 hover:bg-blue-50">
          Continue Learning
        </button>

        <button className="flex items-center gap-2 rounded-xl border border-white/30 px-6 py-3 hover:bg-white/10">
          <BookOpen size={18} />
          Explore Courses
        </button>

      </div>

    </div>
  );
} 