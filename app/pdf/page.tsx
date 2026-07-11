"use client";

import DashboardLayout from "@/components/layout/DashboardLayout";

export default function PDFPage() {
  return (
    <DashboardLayout>
      <div className="rounded-3xl bg-white p-10 shadow-sm">

        <h1 className="text-4xl font-bold text-gray-900">
          PDF AI
        </h1>

        <p className="mt-4 text-gray-600">
          Upload a PDF to summarize, ask questions, generate notes and quizzes.
        </p>

      </div>
    </DashboardLayout>
  );
}