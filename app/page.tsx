"use client";
import Particles from "@/components/Particles";
import Marquee from "@/components/Marquee";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectCard from "@/components/ProjectCard";
import ServiceCard from "@/components/ServiceCard";
import projects from "../data/projects";
import services from "../data/services";
function TypewriterText() {
  const words = ["Bold Digital", "Creative", "Stunning", "Powerful", "Unique"];
  const [index, setIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[index];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 100);
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1500);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 60);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setIndex((prev) => (prev + 1) % words.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, deleting, index]);

  return (
    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500">
      {displayed}
      <span className="animate-pulse text-blue-500">|</span>
    </span>
  );
}
const featuredProjects = projects.filter((p) => p.featured);
const featuredServices = services.slice(0, 3);

export default function Home() {
  return (
    <main className="bg-black min-h-screen">
      <Navbar />

      {/* Hero Section */}
      
      <section className="relative min-h-screen flex flex-col justify-center px-8 pt-24 max-w-6xl mx-auto">
        <Particles />
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="text-blue-500 text-sm tracking-widest uppercase mb-6 block">
            ✦ Creative Digital Agency
          </span>
        </motion.div>

        <motion.h1
  initial={{ opacity: 0, y: 60 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
  className="text-white text-6xl md:text-8xl font-black tracking-tighter leading-none mb-8"
>
  We Build
  <br />
  <TypewriterText />
  <br />
  Experiences.
</motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-white/50 text-lg max-w-xl mb-12 leading-relaxed"
        >
          We are a creative agency crafting unforgettable brands, websites,
          and digital products for forward-thinking companies.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex gap-4 flex-wrap"
        >
          <Link href="/work">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="bg-blue-500 hover:bg-blue-400 text-white px-8 py-4 rounded-full text-sm tracking-widest uppercase font-bold transition-colors duration-200"
            >
              View Our Work
            </motion.button>
          </Link>
          <Link href="/contact">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="border border-white/20 hover:border-white/50 text-white px-8 py-4 rounded-full text-sm tracking-widest uppercase transition-colors duration-200"
            >
              Get In Touch
            </motion.button>
          </Link>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="mt-24 text-white/20 text-xs tracking-widest uppercase"
        >
          ↓ Scroll
        </motion.div>
      </section>
      <Marquee />

      {/* Featured Work */}
      <section className="px-8 py-24 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex justify-between items-end mb-12"
        >
          <div>
            <span className="text-blue-500 text-xs tracking-widest uppercase mb-3 block">
              ✦ Featured Work
            </span>
            <h2 className="text-white text-4xl font-black tracking-tight">
              Selected Projects
            </h2>
          </div>
          <Link href="/work">
            <span className="text-white/40 hover:text-white text-sm tracking-widest uppercase transition-colors duration-200 cursor-pointer">
              View All →
            </span>
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredProjects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Services Strip */}
      <section className="px-8 py-24 bg-white/[0.02] border-y border-white/5">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-14"
          >
            <span className="text-blue-500 text-xs tracking-widest uppercase mb-3 block">
              ✦ What We Do
            </span>
            <h2 className="text-white text-4xl font-black tracking-tight">
              Our Services
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredServices.map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
              >
                <ServiceCard service={service} />
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/services">
              <span className="text-white/40 hover:text-white text-sm tracking-widest uppercase transition-colors duration-200 cursor-pointer">
                All Services →
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-8 py-32 max-w-6xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-white text-5xl md:text-7xl font-black tracking-tighter mb-6">
            Ready to build
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500">
              something great?
            </span>
          </h2>
          <p className="text-white/40 text-lg mb-10 max-w-md mx-auto">
            Let's collaborate and create something your audience will never forget.
          </p>
          <Link href="/contact">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="bg-white text-black px-10 py-4 rounded-full text-sm tracking-widest uppercase font-black transition-all duration-200 hover:bg-blue-400 hover:text-white"
            >
              Start a Project
            </motion.button>
          </Link>
        </motion.div>
      </section>

      <Footer />
    </main>
  );
}