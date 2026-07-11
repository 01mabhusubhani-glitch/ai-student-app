"use client";

const activities = [
  {
    title: "Generated AI Notes",
    time: "10 min ago",
  },
  {
    title: "Uploaded Physics PDF",
    time: "45 min ago",
  },
  {
    title: "Solved 12 Questions",
    time: "Yesterday",
  },
  {
    title: "Created Flashcards",
    time: "Yesterday",
  },
];

export default function ActivityFeed() {
  return (
    <div className="rounded-3xl bg-white border border-gray-100 shadow-sm p-6">

      <h2 className="text-2xl font-bold text-gray-900">
        Recent Activity
      </h2>

      <div className="mt-6 space-y-5">

        {activities.map((item) => (

          <div
            key={item.title}
            className="flex justify-between border-b border-gray-100 pb-4"
          >

            <p className="font-medium text-gray-900">
              {item.title}
            </p>

            <span className="text-gray-500 text-sm">
              {item.time}
            </span>

          </div>

        ))}

      </div>

    </div>
  );
}