"use client";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  Tooltip,
} from "recharts";

const data = [
  { day: "Mon", hours: 2 },
  { day: "Tue", hours: 3 },
  { day: "Wed", hours: 1.5 },
  { day: "Thu", hours: 4 },
  { day: "Fri", hours: 3.5 },
  { day: "Sat", hours: 5 },
  { day: "Sun", hours: 2.5 },
];

export default function WeeklyProgress() {
  return (
    <div className="rounded-3xl bg-white border border-gray-100 shadow-sm p-6">

      <h2 className="text-2xl font-bold text-gray-900">
        Weekly Study Progress
      </h2>

      <p className="text-gray-500 mt-2">
        Hours studied this week
      </p>

      <div className="mt-6 h-72">

        <ResponsiveContainer width="100%" height="100%">

          <AreaChart data={data}>

            <defs>
              <linearGradient id="study" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2563eb" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
              </linearGradient>
            </defs>

            <XAxis dataKey="day" />

            <Tooltip />

            <Area
              type="monotone"
              dataKey="hours"
              stroke="#2563eb"
              strokeWidth={3}
              fill="url(#study)"
            />

          </AreaChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}