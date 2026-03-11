"use client";
import confetti from "canvas-confetti";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    projectType: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    if (!form.projectType) newErrors.projectType = "Please select a project type";
    if (!form.message.trim()) newErrors.message = "Message is required";
    return newErrors;
  };

  const handleSubmit = () => {
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    setSubmitted(true);
    confetti({
      particleCount: 200,
      spread: 120,
      origin: { y: 0.6 },
      colors: ["#3b82f6", "#a855f7", "#ffffff", "#60a5fa"],
    });
  };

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
          ✦ Get In Touch
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-white text-6xl font-black tracking-tighter mb-6"
        >
          Let's Build
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500">
            Something Great.
          </span>
        </motion.h1>
      </section>

      {/* Form + Info */}
      <section className="px-8 max-w-6xl mx-auto pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col gap-5"
                >
                  {/* Name */}
                  <div>
                    <input
                      type="text"
                      placeholder="Your Name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-white/30 text-sm focus:outline-none focus:border-blue-500/50 transition-colors duration-200"
                    />
                    {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                  </div>

                  {/* Email */}
                  <div>
                    <input
                      type="email"
                      placeholder="Your Email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-white/30 text-sm focus:outline-none focus:border-blue-500/50 transition-colors duration-200"
                    />
                    {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                  </div>

                  {/* Project Type */}
                  <div>
                    <select
                      value={form.projectType}
                      onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white/70 text-sm focus:outline-none focus:border-blue-500/50 transition-colors duration-200"
                    >
                      <option value="" disabled className="bg-zinc-900">Select Project Type</option>
                      <option value="Branding" className="bg-zinc-900">Branding</option>
                      <option value="Web Design" className="bg-zinc-900">Web Design</option>
                      <option value="Motion" className="bg-zinc-900">Motion Graphics</option>
                      <option value="UI/UX" className="bg-zinc-900">UI/UX Design</option>
                      <option value="Strategy" className="bg-zinc-900">Strategy</option>
                      <option value="Development" className="bg-zinc-900">Development</option>
                    </select>
                    {errors.projectType && <p className="text-red-400 text-xs mt-1">{errors.projectType}</p>}
                  </div>

                  {/* Message */}
                  <div>
                    <textarea
                      placeholder="Tell us about your project..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      rows={5}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-white/30 text-sm focus:outline-none focus:border-blue-500/50 transition-colors duration-200 resize-none"
                    />
                    {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
                  </div>

                  {/* Submit */}
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={handleSubmit}
                    className="bg-blue-500 hover:bg-blue-400 text-white px-8 py-4 rounded-full text-sm tracking-widest uppercase font-bold transition-colors duration-200 w-fit"
                  >
                    Send Message →
                  </motion.button>
                </motion.div>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="flex flex-col items-start gap-4 py-16"
                >
                  <span className="text-5xl">🎉</span>
                  <h2 className="text-white text-3xl font-black tracking-tight">
                    Message Sent!
                  </h2>
                  <p className="text-white/40 text-sm">
                    Thanks {form.name}! We'll get back to you at {form.email} soon.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: "", email: "", projectType: "", message: "" }); }}
                    className="text-blue-400 text-sm tracking-widest uppercase hover:text-white transition-colors duration-200 mt-4"
                  >
                    ← Send Another
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex flex-col gap-8"
          >
            {[
              { label: "Email", value: "hello@chetna.studio", icon: "✉" },
              { label: "Phone", value: "+91 98765 43210", icon: "✆" },
              { label: "Location", value: "Chennai, India", icon: "◎" },
              { label: "Working Hours", value: "Mon–Fri, 9am–6pm IST", icon: "◷" },
            ].map((info, i) => (
              <motion.div
                key={info.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                className="flex items-start gap-4 p-6 rounded-2xl bg-white/5 border border-white/10"
              >
                <span className="text-blue-400 text-xl">{info.icon}</span>
                <div>
                  <p className="text-white/30 text-xs tracking-widest uppercase mb-1">
                    {info.label}
                  </p>
                  <p className="text-white text-sm font-medium">{info.value}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </section>

      <Footer />
    </main>
  );
}