"use client";
import { useEffect, useState } from "react";

const chars = "!@#$%^&*()_+-=[]{}|;:,.<>?abcdefghijklmnopqrstuvwxyz";

export default function GlitchText({ text }: { text: string }) {
  const [displayed, setDisplayed] = useState(text);
  const [isGlitching, setIsGlitching] = useState(false);

  useEffect(() => {
    const triggerGlitch = () => {
      setIsGlitching(true);
      let iterations = 0;
      const maxIterations = 15;

      const interval = setInterval(() => {
        setDisplayed(
          text
            .split("")
            .map((char, i) => {
              if (char === " ") return " ";
              if (i < iterations) return text[i];
              return chars[Math.floor(Math.random() * chars.length)];
            })
            .join("")
        );

        iterations += 1;
        if (iterations > maxIterations) {
          clearInterval(interval);
          setDisplayed(text);
          setIsGlitching(false);
        }
      }, 50);
    };

    // Trigger every 4 seconds
    const loop = setInterval(triggerGlitch, 4000);
    triggerGlitch(); // trigger on mount too

    return () => clearInterval(loop);
  }, [text]);

  return (
    <span className={`inline-block ${isGlitching ? "text-blue-400" : "text-white"} transition-colors duration-100`}>
      {displayed}
    </span>
  );
}