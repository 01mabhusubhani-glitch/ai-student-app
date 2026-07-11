"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  MessageSquare,
  Image,
  Brain,
  FileText,
  BookOpen,
  Search,
  User,
  Settings,
  Sparkles,
} from "lucide-react";

const menuItems = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "AI Chat",
    href: "/chat",
    icon: MessageSquare,
  },
  {
    title: "Image Studio",
    href: "/image",
    icon: Image,
  },
  {
    title: "Problem Solver",
    href: "/solver",
    icon: Brain,
  },
  {
    title: "PDF AI",
    href: "/pdf",
    icon: FileText,
  },
  {
    title: "Notes",
    href: "/notes",
    icon: BookOpen,
  },
  {
    title: "Research",
    href: "/research",
    icon: Search,
  },
  {
    title: "Profile",
    href: "/profile",
    icon: User,
  },
  {
    title: "Settings",
    href: "/settings",
    icon: Settings,
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-72 h-screen bg-slate-950 border-r border-slate-800 flex flex-col">

      <div className="h-20 flex items-center px-6 border-b border-slate-800">

        <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center">

          <Sparkles className="text-white" size={24} />

        </div>

        <div className="ml-4">

          <h1 className="text-white font-bold text-xl">
            StudyIt
          </h1>

          <p className="text-slate-400 text-xs">
            AI Student Workspace
          </p>

        </div>

      </div>

      <nav className="flex-1 px-4 py-6 space-y-2">

        {menuItems.map((item) => {
          const Icon = item.icon;

          const active = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 transition-all ${
                active
                  ? "bg-blue-600 text-white"
                  : "text-slate-400 hover:bg-slate-900 hover:text-white"
              }`}
            >
              <Icon size={20} />
              <span>{item.title}</span>
            </Link>
          );
        })}

      </nav>

      <div className="border-t border-slate-800 p-5">

        <div className="rounded-xl bg-slate-900 p-4">

          <p className="text-white font-semibold">
            StudyIt Pro
          </p>

          <p className="text-slate-400 text-sm mt-1">
            Unlock unlimited AI tools.
          </p>

        </div>

      </div>

    </aside>
  );
}