"use client";

import DashboardLayout from "@/components/layout/DashboardLayout";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import StatsCards from "@/components/dashboard/StatsCards";
import ContinueLearning from "@/components/dashboard/ContinueLearning";
import WeeklyProgress from "@/components/dashboard/WeeklyProgress";
import ActivityFeed from "@/components/dashboard/ActivityFeed";
import Link from "next/link";
import {
  Brain,
  ImageIcon,
  FileText,
  BookOpen,
  Search,
  Layers,
  ArrowRight,
} from "lucide-react";

const tools = [
  {
    title: "AI Assistant",
    description: "Ask questions and understand concepts.",
    icon: Brain,
    color: "from-blue-500 to-cyan-500",
    href: "/assistant",
  },
  {
    title: "Image Studio",
    description: "Generate educational diagrams and images.",
    icon: ImageIcon,
    color: "from-purple-500 to-pink-500",
    href: "/image",
  },
  {
    title: "PDF AI",
    description: "Summarize PDFs and ask questions.",
    icon: FileText,
    color: "from-orange-500 to-red-500",
    href: "/pdf",
  },
  {
    title: "Smart Notes",
    description: "Generate organized notes instantly.",
    icon: BookOpen,
    color: "from-green-500 to-emerald-500",
    href: "/notes",
  },
  {
    title: "Flashcards",
    description: "Revise faster using AI flashcards.",
    icon: Layers,
    color: "from-indigo-500 to-violet-500",
    href: "/flashcards",
  },
  {
    title: "Research",
    description: "Search and learn any topic deeply.",
    icon: Search,
    color: "from-sky-500 to-blue-500",
    href: "/research",
  },
];

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="space-y-8">

        <DashboardHeader />

        <StatsCards />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

          {tools.map((tool) => {
            const Icon = tool.icon;

            return (
              <Link
                href={tool.href}
                key={tool.title}
                className="group rounded-3xl border border-gray-200 bg-white p-7 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"
              >
                <div
                  className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r ${tool.color}`}
                >
                  <Icon className="text-white" size={30} />
                </div>

                <h2 className="text-2xl font-bold text-gray-900">
                  {tool.title}
                </h2>

                <p className="mt-3 text-gray-500">
                  {tool.description}
                </p>

                <div className="mt-6 flex items-center gap-2 font-semibold text-blue-600">
                  Open Tool
                  <ArrowRight
                    size={18}
                    className="transition group-hover:translate-x-1"
                  />
                </div>
              </Link>
            );
          })}

        </div>

        <ContinueLearning />

        <div className="grid gap-8 xl:grid-cols-3">

          <div className="xl:col-span-2">
            <WeeklyProgress />
          </div>

          <ActivityFeed />

        </div>

      </div>
    </DashboardLayout>
  );
}