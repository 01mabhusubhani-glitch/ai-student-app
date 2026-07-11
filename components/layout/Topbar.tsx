"use client";

import { Bell, Search, Settings } from "lucide-react";

export default function Topbar() {
  return (
    <header className="h-20 border-b border-slate-800 bg-slate-950 px-8 flex items-center justify-between">

      <div>

        <h1 className="text-2xl font-bold text-white">
          Dashboard
        </h1>

        <p className="text-slate-400 text-sm">
          Welcome back 👋
        </p>

      </div>

      <div className="flex items-center gap-4">

        <div className="relative">

          <Search
            size={18}
            className="absolute left-4 top-3.5 text-slate-400"
          />

          <input
            placeholder="Search..."
            className="w-80 rounded-xl bg-slate-900 border border-slate-800 py-3 pl-11 pr-4 text-white outline-none focus:border-blue-500"
          />

        </div>

        <button className="h-11 w-11 rounded-xl bg-slate-900 flex items-center justify-center hover:bg-slate-800">

          <Bell size={20} className="text-white" />

        </button>

        <button className="h-11 w-11 rounded-xl bg-slate-900 flex items-center justify-center hover:bg-slate-800">

          <Settings size={20} className="text-white" />

        </button>

        <div className="flex items-center gap-3 rounded-xl bg-slate-900 px-4 py-2">

          <div className="h-10 w-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">

            M

          </div>

          <div>

            <p className="text-white font-medium">
              Mabusubhani
            </p>

            <p className="text-slate-400 text-xs">
              Student
            </p>

          </div>

        </div>

      </div>

    </header>
  );
}