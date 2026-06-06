"use client";

import { motion } from "framer-motion";
import { projects } from "@/data/portfolio";
import { MessageCircle, Smartphone } from "lucide-react";

const projectIcons = {
  phone: Smartphone,
  chat: MessageCircle,
} as const;

type ProjectIconKey = keyof typeof projectIcons;

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0, 0, 0.2, 1] as const },
  },
};

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-5xl mx-auto"
        >
          {projects.map((project) => {
            const iconKey = ((project as { icon?: ProjectIconKey }).icon ?? "phone") as ProjectIconKey;
            const Icon = projectIcons[iconKey];
            return (
            <motion.div
              key={project.id}
              variants={itemVariants}
              className="glass-card overflow-hidden group hover:border-primary/30 transition-all duration-500 flex flex-col justify-between"
            >
              <div>
                {/* Project Header Style */}
                <div className="relative h-48 bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center overflow-hidden border-b border-white/5">
                  <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:20px_20px]" />
                  <div className="relative flex flex-col items-center gap-2">
                    <div className="p-4 rounded-full bg-white/5 border border-white/10 group-hover:scale-110 group-hover:border-primary/30 transition-all duration-500">
                      <Icon className="w-12 h-12 text-primary group-hover:text-secondary transition-colors duration-500" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-secondary bg-secondary/10 px-3 py-1 rounded-full">
                      {project.category}
                    </span>
                  </div>
                </div>

                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                    {project.name}
                  </h3>
                  <p className="text-muted text-sm leading-relaxed mb-6">
                    {project.description}
                  </p>

                  {/* Bullet points from Resume */}
                  {project.bullets && (
                    <ul className="text-muted text-xs space-y-3 mb-6 list-disc pl-4">
                      {project.bullets.map((bullet, idx) => (
                        <li key={idx} className="leading-relaxed">
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              <div className="p-8 pt-0 mt-auto">
                {/* Tech tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-[10px] font-bold px-2 py-1 bg-white/5 border border-white/10 rounded uppercase tracking-wider text-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Direct Action Links */}
                <div className="flex flex-wrap gap-3">
                  {project.links.appStore && (
                    <a
                      href={project.links.appStore}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-primary/20 hover:border-primary/40 text-white transition-all text-xs font-bold uppercase tracking-wider"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {/* Apple SVG Icon */}
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.2.67-2.92 1.49-.62.71-1.16 1.85-1.01 2.96 1.12.09 2.27-.58 2.94-1.39z" />
                      </svg>
                      App Store
                    </a>
                  )}
                  {project.links.playStore && (
                    <a
                      href={project.links.playStore}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-secondary/20 hover:border-secondary/40 text-white transition-all text-xs font-bold uppercase tracking-wider"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {/* Google Play SVG Icon */}
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M5.25 3.016a2.203 2.203 0 0 0-.25.592c-.004.053-.004 15.632 0 16.784.02.3.1.503.25.592l9.043-9.043L5.25 3.016zm10.02 8.968 3.518-2.023a1.996 1.996 0 0 0-.012-3.468L15.27 8.525l-3.514 3.514 3.514 3.513 3.518-2.022a1.996 1.996 0 0 0 .012-3.468L15.27 8.525zm-4.51 1.004L3.636 20.116c.307.28.724.384 1.132.228a1.968 1.968 0 0 0 1.096-1.096l8.896-8.896-4.004-4.004zM6.2 3.252a1.97 1.97 0 0 0-1.1.928 2.052 2.052 0 0 0-.228 1.136l7.14 7.14 4.004-4.004L6.2 3.252z" />
                      </svg>
                      Play Store
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
