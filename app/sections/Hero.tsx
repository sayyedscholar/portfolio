"use client";

import { motion } from "framer-motion";
import { FaCode, FaDatabase, FaServer, FaGlobe, FaCodeBranch, FaTerminal, FaFileCode, FaMicrochip, FaCoffee, FaLayerGroup, FaArrowDown, FaDownload } from "react-icons/fa";
import { FaMobileScreen, FaCube, FaPalette, FaFileLines, FaDesktop, FaTableColumns } from "react-icons/fa6";
import { FaGithub, FaLinkedin, FaInstagram, FaEnvelope, FaFacebook } from 'react-icons/fa';
import { useLanguage } from "../lib/LanguageContext";
import { useProfile, getSocial, getTechnologies, getCodeSymbols, useHero } from "../lib/data";
import Image from "next/image";

const iconMap: Record<string, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  FaCode,
  FaDatabase,
  FaMobileScreen,
  FaLayerGroup,
  FaCoffee,
  FaServer,
  FaFileCode,
  FaGlobe,
  FaCube,
  FaTerminal,
  FaPalette,
  FaCodeBranch,
  FaFileLines,
  FaDesktop,
  FaMicrochip,
};

const socialIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  email: FaEnvelope,
  github: FaGithub,
  linkedin: FaLinkedin,
  instagram: FaInstagram,
  facebook: FaFacebook,
};

export default function Hero() {
  const { t } = useLanguage();
  const profile = useProfile();
  const social = getSocial();
  const hero = useHero();
  const technologies = getTechnologies();
  const codeSymbols = getCodeSymbols();

  // Use localized profile data directly
  const heroTitle = profile.name;
  const heroSubtitle = profile.title;
  const heroDescription = profile.description;

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 px-4 relative overflow-hidden">
      {/* Animated Gradient Blobs Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-300 dark:bg-primary-600 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-accent-300 dark:bg-accent-600 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-primary-400 dark:bg-primary-500 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Floating Technologies Background */}
      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
        {codeSymbols.map((item, index) => (
          <motion.div key={`symbol-${index}`} initial={{ opacity: 0, scale: 0 }} animate={{ opacity: [0.08, 0.15, 0.08], scale: [0.8, 1, 0.8], y: [0, -20, 0] }} transition={{ duration: 8, repeat: Infinity, delay: index * 0.5, ease: "easeInOut" }} className={`absolute ${item.position} ${item.size} ${item.rotation} font-mono text-primary-600 dark:text-primary-400 font-bold pointer-events-none`}>
            {item.symbol}
          </motion.div>
        ))}

        {technologies.map((tech, index) => {
          const IconComponent = iconMap[tech.icon];
          if (!IconComponent) return null;
          return (
            <motion.div key={tech.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: [0.3, 0.6, 0.3], y: [0, -15, 0], x: [0, Math.sin(index) * 10, 0] }} transition={{ duration: 6 + (index % 3), repeat: Infinity, delay: tech.delay * 0.3, ease: "easeInOut" }} className={`absolute ${tech.position} flex flex-col items-center gap-2 pointer-events-none`} style={{ textShadow: "0 2px 10px rgba(0,0,0,0.2)" }}>
              <IconComponent className={`${tech.size === "text-3xl" ? "w-8 h-8" : tech.size === "text-2xl" ? "w-6 h-6" : "w-5 h-5"} ${tech.color}`} strokeWidth={2.5} />
              <span className={`${tech.size} font-bold ${tech.color}`}>{tech.name}</span>
            </motion.div>
          );
        })}

        <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="absolute top-[15%] right-[35%] w-16 h-16 border-2 border-primary-300 dark:border-primary-600 opacity-30 rounded-lg pointer-events-none" />
        <motion.div animate={{ rotate: -360 }} transition={{ duration: 15, repeat: Infinity, ease: "linear" }} className="absolute bottom-[20%] left-[35%] w-20 h-20 border-2 border-accent-300 dark:border-accent-600 opacity-30 rounded-full pointer-events-none" />
        <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.25, 0.15] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="absolute top-[55%] left-[40%] w-32 h-32 border border-primary-400 dark:border-primary-500 rounded-full pointer-events-none" />
      </div>

      <div className="container mx-auto">
        <div className="text-center relative z-10">
          <motion.div initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, type: "spring" }} className="mb-8 flex justify-center">
            <div className="relative group">
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="absolute -inset-4 rounded-full" style={{ background: "conic-gradient(from 0deg, #3b82f6, #8b5cf6, #ec4899, #3b82f6)" }}>
                <div className="absolute inset-0 blur-xl opacity-50"></div>
              </motion.div>

              <div className="absolute -inset-1 bg-gradient-to-r from-primary-500 via-accent-500 to-primary-600 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse"></div>

              <div className="relative w-40 h-40 md:w-48 md:h-48 aspect-square">
                <Image src={profile.image} alt={`${profile.name} - ${profile.title} specializing in Full Stack Development`} width={192} height={192} priority className="w-full h-full rounded-full object-cover border-4 border-white dark:border-gray-900 shadow-2xl group-hover:scale-105 transition-transform duration-300" />
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary-500/20 to-accent-500/20 group-hover:from-primary-500/40 group-hover:to-accent-500/40 transition-all duration-300"></div>
              </div>

              {[...Array(8)].map((_, i) => (
                <motion.div key={i} animate={{ y: [0, -20, 0], opacity: [0.3, 0.8, 0.3] }} transition={{ duration: 3, repeat: Infinity, delay: i * 0.4, ease: "easeInOut" }} className="absolute w-2 h-2 bg-primary-500 dark:bg-primary-400 rounded-full" style={{ top: `${50 + 45 * Math.cos((i * Math.PI) / 4)}%`, left: `${50 + 45 * Math.sin((i * Math.PI) / 4)}%` }} />
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}>
            <h1 className="text-5xl md:text-7xl font-bold mb-6">{hero.greeting} {" "}<span className="gradient-text">{heroTitle}</span></h1>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }}>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-4">{heroSubtitle}</p>
            <p className="text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto mb-8">{heroDescription}</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.6 }} className="flex flex-wrap gap-4 justify-center mb-12">
            <a href="#contact" className="px-8 py-4 bg-gradient-to-r from-primary-500 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg hover:scale-105 transition-all">{hero.ctaButtons.primary}</a>
            <a href="#projects" className="px-8 py-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-lg font-semibold border-2 border-gray-200 dark:border-gray-700 hover:border-primary-500 dark:hover:border-primary-500 hover:scale-105 transition-all">{hero.ctaButtons.secondary}</a>
            <a href="/resume.pdf" download className="px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg font-semibold hover:shadow-lg hover:scale-105 transition-all flex items-center gap-2">
              <FaDownload className="w-5 h-5" />
              Download Resume
            </a>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.8 }} className="flex flex-wrap gap-4 justify-center mb-16">
            {Object.entries(social).map(([key, url]) => {
              const IconComponent = socialIconMap[key];
              if (!IconComponent) return null;
              const isEmail = key === 'email';
              return (
                <a
                  key={key}
                  href={url}
                  target={isEmail ? undefined : "_blank"}
                  rel={isEmail ? undefined : "noopener noreferrer"}
                  className="p-3 bg-white dark:bg-gray-800 rounded-full hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-all hover:scale-110 shadow-md"
                  aria-label={key}
                >
                  <IconComponent className="w-6 h-6 text-gray-700 dark:text-gray-300" />
                </a>
              );
            })}
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 1.0 }} className="animate-bounce">
            <a href="#about" title={t("hero.scrollToAbout")} aria-label={t("hero.scrollToAbout")}><FaArrowDown className="w-8 h-8 mx-auto text-gray-400 dark:text-gray-600" /></a>
          </motion.div>
        </div>
      </div>

      <style jsx>{`
        @keyframes blob {
          0%,
          100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </section>
  );
}
