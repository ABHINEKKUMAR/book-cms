"use client";

import { useState } from "react";

export default function Notifications() {
  const [open, setOpen] = useState(false);

  const notifications = [
    "New user registered",
    "Page updated",
    "Media uploaded"
  ];

  return (
    <div className="relative">
      <button onClick={() => setOpen(!open)}>
        🔔
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-64 bg-black border border-white/10 rounded-lg p-4">
          <h4 className="mb-2 font-semibold">Notifications</h4>

          {notifications.map((n, i) => (
            <p key={i} className="text-sm mb-1">{n}</p>
          ))}
        </div>
      )}
    </div>
  );
}