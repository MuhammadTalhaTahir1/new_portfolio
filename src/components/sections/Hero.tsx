"use client";

import { motion } from "framer-motion";
import { personalInfo } from "@/data/portfolio";
import { useEffect, useState } from "react";

import Image from "next/image";

export default function Hero() {
  const [text, setText] = useState("");
  const fullText = personalInfo.name;

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(interval);
    }, 100);
    return () => clearInterval(interval);
  }, [fullText]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-16">
      {/* Background Mesh */}
      <div className="absolute inset-0 gradient-mesh opacity-50" />
      
      {/* Floating Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-primary/30 rounded-full"
            initial={{
              x: Math.random() * 100 + "%",
              y: Math.random() * 100 + "%",
              opacity: Math.random(),
            }}
            animate={{
              y: [null, Math.random() * 100 + "%"],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Text Content */}
          <motion.div
            className="md:col-span-7 text-center md:text-left flex flex-col justify-center"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-4 min-h-[1.2em] leading-tight">
              {text}
              <span className="animate-pulse text-primary">|</span>
            </h1>
            <h2 className="text-xl md:text-2xl font-semibold text-secondary mb-6 tracking-wide">
              {personalInfo.role}
              <span className="block text-sm md:text-base font-normal text-muted mt-2">
                {personalInfo.subRole}
              </span>
            </h2>
            <p className="text-muted mb-8 text-base md:text-lg leading-relaxed max-w-xl mx-auto md:mx-0">
              {personalInfo.bio}
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
              <motion.a
                href="#projects"
                className="btn-primary w-full sm:w-auto text-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View My Work
              </motion.a>
              <motion.a
                href="#contact"
                className="btn-outline w-full sm:w-auto text-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {"Let's Talk"}
              </motion.a>
            </div>
          </motion.div>

          {/* Right Column: Premium Photo Frame */}
          <motion.div
            className="md:col-span-5 flex justify-center items-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative group w-80 h-80 sm:w-[22rem] sm:h-[22rem] md:w-96 md:h-96 lg:w-[28rem] lg:h-[28rem] xl:w-[32rem] xl:h-[32rem]">
              {/* Outer Glowing Background Gradients */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-primary to-secondary rounded-3xl blur opacity-30 group-hover:opacity-60 transition duration-1000 group-hover:duration-200 animate-tilt" />
              
              {/* Inner Glowing Border Layer */}
              <div className="absolute inset-0 bg-gradient-to-tr from-primary via-white/10 to-secondary rounded-3xl p-[2px] shadow-2xl">
                {/* Photo container */}
                <div className="w-full h-full bg-background rounded-3xl overflow-hidden relative">
                  <Image
                    src="/talha.jpg"
                    alt={personalInfo.name}
                    width={640}
                    height={640}
                    priority
                    sizes="(min-width: 1280px) 32rem, (min-width: 1024px) 28rem, (min-width: 768px) 24rem, (min-width: 640px) 22rem, 20rem"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  {/* Subtle Dark Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 pointer-events-none" />
                </div>
              </div>

              {/* Decorative Tech Badges on Hero Image */}
              {personalInfo.availableForHire && (
                <motion.div 
                  className="absolute -bottom-4 -left-4 bg-white/5 backdrop-blur-md border border-white/15 px-4 py-2 rounded-2xl shadow-xl flex items-center gap-2"
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.8, duration: 0.5 }}
                >
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-[10px] md:text-xs font-bold uppercase tracking-wider text-white">Available for Hire</span>
                </motion.div>
              )}
            </div>
          </motion.div>

        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
      >
        <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-1">
          <motion.div
            className="w-1.5 h-1.5 bg-primary rounded-full"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}
