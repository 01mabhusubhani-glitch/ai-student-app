"use client";

import DashboardLayout from "@/components/layout/DashboardLayout";
import Link from "next/link";
import {
  Brain,
  BookOpen,
  Calculator,
  Code2,
  FileText,
  ArrowRight,
  Sparkles,
  MessageSquare,
} from "lucide-react";

const tools = [
  {
    title: "Ask Anything",
    description: "General AI assistant for any subject or topic.",
    icon: MessageSquare,
    href: "/chat",
    color: "bg-blue-100 text-blue-600",
  },
  {
    title: "Explain Topic",
    description: "Understand difficult concepts in simple language.",
    icon: BookOpen,
    href: "/chat?mode=explain",
    color: "bg-green-100 text-green-600",
  },
  {
    title: "Math Solver",
    description: "Step-by-step solutions for maths problems.",
    icon: Calculator,
    href: "/solver",
    color: "bg-orange-100 text-orange-600",
  },
  {
    title: "Coding Assistant",
    description: "Debug code and learn programming concepts.",
    icon: Code2,
    href: "/chat?mode=code",
    color: "bg-violet-100 text-violet-600",
  },
  {
    title: "Generate Notes",
    description: "Convert any topic into clean study notes.",
    icon: FileText,
    href: "/notes",
    color: "bg-pink-100 text-pink-600",
  },
  {
    title: "AI Tutor",
    description: "Personal learning companion for every subject.",
    icon: Brain,
    href: "/chat?mode=tutor",
    color: "bg-cyan-100 text-cyan-600",
  },
];

export default function AssistantPage() {
  return (
    <DashboardLayout>
      <div className="space-y-8">

        <div className="rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 p-10 text-white">

          <div className="flex items-center gap-3">
            <Sparkles size={34} />
            <h1 className="text-4xl font-bold">
              AI Assistant
            </h1>
          </div>

          <p className="mt-5 max-w-3xl text-lg text-blue-100">
            Choose how you want AI to help you. Every tool is designed to
            improve your learning experience—not just answer questions.
          </p>

        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

          {tools.map((tool) => {
            const Icon = tool.icon;

            return (
              <Link
                key={tool.title}
                href={tool.href}
                className="group rounded-3xl border border-gray-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className={`flex h-16 w-16 items-center justify-center rounded-2xl ${tool.color}`}>
                  <Icon size={30} />
                </div>

                <h2 className="mt-6 text-2xl font-bold text-gray-900">
                  {tool.title}
                </h2>

                <p className="mt-3 text-gray-500">
                  {tool.description}
                </p>

                <div className="mt-6 flex items-center gap-2 font-semibold text-blue-600">
                  Open
                  <ArrowRight
                    size={18}
                    className="transition group-hover:translate-x-1"
                  />
                </div>
              </Link>
            );
          })}

        </div>
      </div>
    </DashboardLayout>
  );
}