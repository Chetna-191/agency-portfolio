"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function VisitorCounter() {
  const [count, setCount] = useState(0);
  const [prev, setPrev] = useState(0);

  useEffect(() => {
    // Start with random number between 20-40
    const initial = Math.floor(Math.random() * 20) + 20;
    setCount(initial);
    setPrev(initial);

    // Randomly increment or decrement every 4-8 seconds
    const interval = setInterval(() => {
      setCount((c) => {
        setPrev(c);
        const change = Math.random() > 0.5 ? 1 : -1;
        const next = Math.max(10, Math.min(60, c + change));
        return next;
      });
    }, Math.random() * 4000 + 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed bottom-8 left-8 z-50 flex items-center gap-2 bg-black/80 backdrop-blur-md border border-white/10 rounded-full px-4 py-2">
      {/* Pulsing green dot */}
      <div className="relative flex items-center justify-center">
        <span className="absolute w-3 h-3 bg-green-400 rounded-full animate-ping opacity-60" />
        <span className="w-2 h-2 bg-green-400 rounded-full" />
      </div>

      {/* Counter */}
      <div className="flex items-center gap-1">
        <AnimatePresence mode="wait">
          <motion.span
            key={count}
            initial={{ y: count > prev ? 10 : -10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: count > prev ? -10 : 10, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="text-white text-sm font-bold"
          >
            {count}
          </motion.span>
        </AnimatePresence>
        <span className="text-white/40 text-xs">live visitors</span>
      </div>
    </div>
  );
}