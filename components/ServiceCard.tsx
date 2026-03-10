"use client";
import { motion } from "framer-motion";

interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
  color: string;
}

export default function ServiceCard({ service }: { service: Service }) {
  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.03 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="group relative p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-300 overflow-hidden cursor-pointer"
    >
      {/* Background glow on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl"
        style={{ backgroundColor: service.color }}
      />

      {/* Icon */}
      <div
        className="text-4xl mb-6 transition-transform duration-300 group-hover:scale-110 inline-block"
        style={{ color: service.color }}
      >
        {service.icon}
      </div>

      {/* Title */}
      <h3 className="text-white text-xl font-bold tracking-tight mb-3 group-hover:text-white transition-colors duration-200">
        {service.title}
      </h3>

      {/* Description */}
      <p className="text-white/50 text-sm leading-relaxed">
        {service.description}
      </p>

      {/* Bottom accent line */}
      <div
        className="absolute bottom-0 left-0 h-0.5 w-0 group-hover:w-full transition-all duration-500"
        style={{ backgroundColor: service.color }}
      />
    </motion.div>
  );
}