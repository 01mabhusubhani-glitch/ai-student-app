"use client";

import {
  Clock3,
  Flame,
  Brain,
  Trophy,
} from "lucide-react";

const stats = [
  {
    title: "Study Time",
    value: "24 hrs",
    icon: Clock3,
    color: "bg-blue-100 text-blue-600",
  },
  {
    title: "Study Streak",
    value: "18 Days",
    icon: Flame,
    color: "bg-orange-100 text-orange-600",
  },
  {
    title: "AI Sessions",
    value: "146",
    icon: Brain,
    color: "bg-violet-100 text-violet-600",
  },
  {
    title: "Completed Tasks",
    value: "62",
    icon: Trophy,
    color: "bg-green-100 text-green-600",
  },
];

export default function StatsCards() {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {stats.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="rounded-3xl bg-white p-6 shadow-sm border border-gray-100"
          >
            <div className="flex items-center justify-between">

              <div>

                <p className="text-gray-500 text-sm">
                  {item.title}
                </p>

                <h2 className="mt-2 text-3xl font-bold text-gray-900">
                  {item.value}
                </h2>

              </div>

              <div
                className={`h-14 w-14 rounded-2xl flex items-center justify-center ${item.color}`}
              >
                <Icon size={28} />
              </div>

            </div>
          </div>
        );
      })}
    </div>
  );
}