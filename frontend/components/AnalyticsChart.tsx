"use client";

import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer
} from "recharts";

const data = [
  { name: "Mon", pages: 2 },
  { name: "Tue", pages: 5 },
  { name: "Wed", pages: 3 },
  { name: "Thu", pages: 8 },
  { name: "Fri", pages: 6 },
];

export default function AnalyticsChart() {
  return (
    <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
      <h2 className="mb-4 font-semibold">📊 Page Activity</h2>

      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="pages" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}