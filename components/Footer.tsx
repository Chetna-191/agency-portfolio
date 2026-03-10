"use client";
import { motion } from "framer-motion";
import Link from "next/link";

const footerLinks = [
  { name: "Work", href: "/work" },
  { name: "Services", href: "/services" },
  { name: "About", href: "/about" },
  { name: "Team", href: "/team" },
  { name: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 px-8 py-16">
      <div className="max-w-6xl mx-auto">

        {/* Top Row */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-10 mb-16">

          {/* Logo + Tagline */}
          <div>
            <h2 className="text-white text-4xl font-black tracking-tighter mb-3">
              CHETNA<span className="text-blue-500">.</span>
            </h2>
            <p className="text-white/40 text-sm max-w-xs">
              A creative agency building bold digital experiences for forward-thinking brands.
            </p>
          </div>

          {/* Nav Links */}
          <div className="flex flex-col gap-3">
            <span className="text-white/30 text-xs tracking-widest uppercase mb-2">Pages</span>
            {footerLinks.map((link) => (
              <Link key={link.name} href={link.href}>
                <span className="text-white/60 hover:text-white text-sm tracking-wide transition-colors duration-200 cursor-pointer">
                  {link.name}
                </span>
              </Link>
            ))}
          </div>

          {/* Contact Info */}
          <div className="flex flex-col gap-3">
            <span className="text-white/30 text-xs tracking-widest uppercase mb-2">Contact</span>
            <span className="text-white/60 text-sm">hello@chetna.studio</span>
            <span className="text-white/60 text-sm">+91 98765 43210</span>
            <span className="text-white/60 text-sm">Chennai, India</span>
          </div>

          {/* Socials */}
          <div className="flex flex-col gap-3">
            <span className="text-white/30 text-xs tracking-widest uppercase mb-2">Socials</span>
            {["Twitter", "Instagram", "LinkedIn", "Dribbble"].map((s) => (
              <a key={s} href="#" className="text-white/60 hover:text-blue-400 text-sm transition-colors duration-200">
                {s}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Row */}
        <div className="flex flex-col md:flex-row justify-between items-center border-t border-white/10 pt-8 gap-4">
          <span className="text-white/30 text-xs tracking-wide">
            © 2024 Chetna Studio. All rights reserved.
          </span>
          <motion.span
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="text-white/30 text-xs tracking-widest"
          >
            MADE WITH ✦ IN CHENNAI
          </motion.span>
        </div>

      </div>
    </footer>
  );
}