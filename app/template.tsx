"use client";
import { motion } from "framer-motion";
import ScrollProgress from "@/components/ScrollProgress";
import CursorGlow from "@/components/CursorGlow";
import BackToTop from "@/components/BackToTop";
import CursorTrail from "@/components/CursorTrail";
import VisitorCounter from "@/components/VisitorCounter";

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <ScrollProgress />
      <CursorGlow />
      <CursorTrail />
      <BackToTop />
      <VisitorCounter />
      {children}
    </motion.div>
  );
}