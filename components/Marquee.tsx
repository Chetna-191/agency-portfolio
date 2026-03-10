"use client";
import { motion } from "framer-motion";

const items = [
  "Branding", "✦", "Web Design", "✦", "Motion Graphics", "✦",
  "UI/UX", "✦", "Strategy", "✦", "Development", "✦",
  "Branding", "✦", "Web Design", "✦", "Motion Graphics", "✦",
  "UI/UX", "✦", "Strategy", "✦", "Development", "✦",
];

export default function Marquee() {
  return (
    <div className="w-full overflow-hidden bg-blue-500/10 border-y border-blue-500/20 py-4 my-0">
      <motion.div
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="flex gap-8 whitespace-nowrap"
      >
        {items.map((item, i) => (
          <span
            key={i}
            className={`text-sm tracking-widest uppercase ${
              item === "✦" ? "text-blue-500" : "text-white/40"
            }`}
          >
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}