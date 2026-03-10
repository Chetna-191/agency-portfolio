"use client";
import { motion } from "framer-motion";

interface TeamMember {
  id: number;
  name: string;
  role: string;
  bio: string;
  avatar: string;
  linkedin: string;
  twitter: string;
}

export default function TeamCard({ member }: { member: TeamMember }) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="group relative p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-500/30 transition-all duration-300 text-center"
    >
      {/* Avatar */}
      <div className="relative w-24 h-24 mx-auto mb-5">
        <img
          src={member.avatar}
          alt={member.name}
          className="w-full h-full rounded-full object-cover border-2 border-white/10 group-hover:border-blue-500/50 transition-all duration-300"
        />
        {/* Online dot */}
        <div className="absolute bottom-1 right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-zinc-900" />
      </div>

      {/* Name */}
      <h3 className="text-white text-lg font-bold tracking-tight mb-1 group-hover:text-blue-400 transition-colors duration-200">
        {member.name}
      </h3>

      {/* Role */}
      <span className="text-blue-400/70 text-xs tracking-widest uppercase mb-4 block">
        {member.role}
      </span>

      {/* Bio */}
      <p className="text-white/40 text-sm leading-relaxed mb-6">
        {member.bio}
      </p>

      {/* Social Links */}{/* Social Links */}
<div className="flex justify-center gap-4">
  <a href={member.twitter} className="text-white/30 hover:text-blue-400 text-xs tracking-widest uppercase transition-colors duration-200">
    Twitter
  </a>
  <span className="text-white/10">|</span>
  <a href={member.linkedin} className="text-white/30 hover:text-blue-400 text-xs tracking-widest uppercase transition-colors duration-200">
    LinkedIn
  </a>
</div>

      {/* Corner glow */}
      <div className="absolute top-0 right-0 w-20 h-20 bg-blue-500/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </motion.div>
  );
}