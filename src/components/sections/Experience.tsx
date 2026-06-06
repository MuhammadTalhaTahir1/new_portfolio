"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { experience } from "@/data/portfolio";

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section id="experience" className="py-24 bg-white/5 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Professional Journey</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div ref={containerRef} className="relative max-w-4xl mx-auto">
          {/* Timeline Line */}
          <motion.div
            style={{ scaleY }}
            className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-primary origin-top -translate-x-1/2 hidden md:block"
          />

          <div className="space-y-12">
            {experience.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, delay: idx * 0.1 }}
                className={`relative flex flex-col md:flex-row items-center justify-between w-full ${
                  idx % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Desktop Dot */}
                <div className="absolute left-0 md:left-1/2 top-0 md:top-8 w-4 h-4 bg-primary rounded-full -translate-x-1/2 z-10 border-4 border-background hidden md:block" />

                <div className="w-full md:w-[45%]">
                  <div className="glass-card p-8 hover:border-primary/50 transition-all duration-300">
                    <span className="text-secondary font-bold text-sm mb-2 block tracking-wider">
                      {item.period}
                    </span>
                    <h3 className="text-2xl font-bold mb-1">{item.role}</h3>
                    <h4 className="text-lg font-medium text-primary mb-4">
                      {item.company}
                    </h4>
                    <p className="text-muted leading-relaxed text-sm">
                      {item.description}
                    </p>
                  </div>
                </div>
                <div className="hidden md:block w-[45%]" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
