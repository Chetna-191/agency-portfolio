"use client";
import CounterNumber from "@/components/CounterNumber";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function About() {
  return (
    <main className="bg-black min-h-screen">
      <Navbar />

      {/* Header */}
      <section className="pt-40 pb-16 px-8 max-w-6xl mx-auto">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-blue-500 text-xs tracking-widest uppercase mb-4 block"
        >
          ✦ Who We Are
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-white text-6xl md:text-8xl font-black tracking-tighter mb-6 leading-none"
        >
          We Are
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500">
            Chetna Studio.
          </span>
        </motion.h1>
      </section>

      {/* Story Section */}
      <section className="px-8 max-w-6xl mx-auto pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-white text-3xl font-black tracking-tight mb-6">
              Our Story
            </h2>
            <p className="text-white/50 text-base leading-relaxed mb-4">
              Founded in Chennai, we started as a small team of designers and
              developers with one mission — to build digital experiences that
              actually move people.
            </p>
            <p className="text-white/50 text-base leading-relaxed mb-4">
              Over the years we have worked with startups, scale-ups, and
              established brands across branding, web, motion, and strategy.
            </p>
            <p className="text-white/50 text-base leading-relaxed">
              We believe great design is not just about how things look — it is
              about how they work, feel, and connect.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              { label: "Founded", value: 2021, suffix: "" },
              { label: "Projects", value: 50, suffix: "+" },
              { label: "Clients", value: 30, suffix: "+" },
              { label: "Awards", value: 12, suffix: "+" },
            ].map((item, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl bg-white/5 border border-white/10"
              >
                <p className="text-white/30 text-xs tracking-widest uppercase mb-2">
                  {item.label}
                </p>
                <CounterNumber target={item.value} suffix={item.suffix} />
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="px-8 py-24 bg-white/[0.02] border-y border-white/5">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-blue-500 text-xs tracking-widest uppercase mb-4 block">
              ✦ What Drives Us
            </span>
            <h2 className="text-white text-4xl font-black tracking-tight">
              Our Values
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "Bold Thinking", desc: "We challenge the ordinary and push creative boundaries on every project.", icon: "✦" },
              { title: "Craft First", desc: "Every pixel, every line of code is treated with care and intention.", icon: "◈" },
              { title: "People Focused", desc: "We build for real humans — their needs, emotions, and experiences.", icon: "◎" },
            ].map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-500/30 transition-all duration-300"
              >
                <span className="text-blue-400 text-2xl mb-4 block">
                  {value.icon}
                </span>
                <h3 className="text-white text-xl font-bold mb-3">
                  {value.title}
                </h3>
                <p className="text-white/40 text-sm leading-relaxed">
                  {value.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}