"use client";

import { motion } from "framer-motion";
import { FaCode, FaDatabase, FaServer, FaGlobe, FaCodeBranch, FaTerminal, FaFileCode, FaMicrochip, FaCoffee, FaLayerGroup } from "react-icons/fa";
import { FaMobileScreen, FaCube, FaPalette, FaFileLines, FaDesktop, FaHashtag } from "react-icons/fa6";

const floatingTechs = [
  { name: "React", icon: FaLayerGroup, color: "text-cyan-400", position: "top-[5%] left-[8%]", size: "w-8 h-8", delay: 0 },
  { name: "PHP", icon: FaFileCode, color: "text-indigo-400", position: "top-[12%] right-[12%]", size: "w-7 h-7", delay: 0.5 },
  { name: "Java", icon: FaCoffee, color: "text-orange-400", position: "top-[20%] left-[15%]", size: "w-6 h-6", delay: 1 },
  { name: "Node.js", icon: FaServer, color: "text-green-400", position: "top-[8%] left-[45%]", size: "w-7 h-7", delay: 1.5 },
  { name: "MySQL", icon: FaDatabase, color: "text-blue-400", position: "top-[15%] right-[25%]", size: "w-6 h-6", delay: 2 },
  { name: "Git", icon: FaCodeBranch, color: "text-red-400", position: "top-[25%] left-[5%]", size: "w-7 h-7", delay: 0.3 },
  { name: "Flutter", icon: FaMobileScreen, color: "text-blue-300", position: "top-[30%] right-[8%]", size: "w-8 h-8", delay: 0.8 },
  { name: "TypeScript", icon: FaFileCode, color: "text-blue-500", position: "top-[35%] left-[12%]", size: "w-6 h-6", delay: 1.3 },
  { name: "JavaScript", icon: FaCode, color: "text-yellow-400", position: "top-[40%] right-[15%]", size: "w-7 h-7", delay: 1.8 },
  { name: "Docker", icon: FaCube, color: "text-cyan-500", position: "top-[45%] left-[8%]", size: "w-6 h-6", delay: 0.6 },
  { name: "Linux", icon: FaTerminal, color: "text-yellow-500", position: "top-[50%] right-[10%]", size: "w-7 h-7", delay: 1.1 },
  { name: "AWS", icon: FaGlobe, color: "text-orange-500", position: "top-[55%] left-[18%]", size: "w-6 h-6", delay: 1.6 },
  { name: "Figma", icon: FaPalette, color: "text-pink-400", position: "top-[60%] right-[20%]", size: "w-6 h-6", delay: 0.4 },
  { name: "HTML5", icon: FaFileLines, color: "text-orange-600", position: "top-[65%] left-[6%]", size: "w-7 h-7", delay: 0.9 },
  { name: "CSS3", icon: FaPalette, color: "text-blue-600", position: "top-[70%] right-[12%]", size: "w-6 h-6", delay: 1.4 },
  { name: "VS Code", icon: FaCode, color: "text-blue-400", position: "top-[75%] left-[14%]", size: "w-7 h-7", delay: 1.9 },
  { name: "MongoDB", icon: FaDatabase, color: "text-green-500", position: "top-[80%] right-[18%]", size: "w-6 h-6", delay: 0.7 },
  { name: "Redis", icon: FaServer, color: "text-red-500", position: "top-[85%] left-[10%]", size: "w-6 h-6", delay: 1.2 },
  { name: "GraphQL", icon: FaCode, color: "text-pink-500", position: "top-[90%] right-[8%]", size: "w-7 h-7", delay: 1.7 },
  { name: "Next.js", icon: FaDesktop, color: "text-gray-400", position: "top-[95%] left-[16%]", size: "w-8 h-8", delay: 0.2 },
  { name: "Python", icon: FaTerminal, color: "text-yellow-300", position: "top-[10%] left-[25%]", size: "w-6 h-6", delay: 2.2 },
  { name: "Kotlin", icon: FaCode, color: "text-purple-400", position: "top-[22%] right-[5%]", size: "w-6 h-6", delay: 0.9 },
  { name: "Swift", icon: FaHashtag, color: "text-orange-500", position: "top-[48%] left-[3%]", size: "w-6 h-6", delay: 1.4 },
  { name: "Go", icon: FaTerminal, color: "text-cyan-400", position: "top-[78%] right-[5%]", size: "w-6 h-6", delay: 1.9 },
  { name: "Rust", icon: FaMicrochip, color: "text-orange-600", position: "top-[88%] left-[22%]", size: "w-7 h-7", delay: 0.5 },
];

const codeSymbols = [
  { symbol: "{ }", position: "top-[5%] left-[35%]", size: "text-5xl", rotation: "rotate-12", delay: 0 },
  { symbol: "</>", position: "top-[18%] right-[35%]", size: "text-4xl", rotation: "-rotate-6", delay: 0.5 },
  { symbol: "[ ]", position: "top-[32%] left-[28%]", size: "text-5xl", rotation: "rotate-6", delay: 1 },
  { symbol: "( )", position: "top-[45%] right-[30%]", size: "text-4xl", rotation: "-rotate-12", delay: 1.5 },
  { symbol: "=>", position: "top-[58%] left-[32%]", size: "text-3xl", rotation: "rotate-3", delay: 0.3 },
  { symbol: "&&", position: "top-[72%] right-[28%]", size: "text-3xl", rotation: "-rotate-6", delay: 0.8 },
  { symbol: "||", position: "top-[85%] left-[38%]", size: "text-3xl", rotation: "rotate-9", delay: 1.3 },
  { symbol: "//", position: "top-[92%] right-[35%]", size: "text-2xl", rotation: "-rotate-3", delay: 1.8 },
  { symbol: "**", position: "top-[12%] left-[38%]", size: "text-2xl", rotation: "rotate-6", delay: 2.2 },
  { symbol: "??", position: "top-[68%] right-[38%]", size: "text-2xl", rotation: "-rotate-9", delay: 0.6 },
];

const geometricShapes = [
  { type: "square", position: "top-[15%] left-[42%]", size: "w-12 h-12", delay: 0 },
  { type: "circle", position: "top-[28%] right-[42%]", size: "w-16 h-16", delay: 0.7 },
  { type: "square", position: "top-[42%] left-[45%]", size: "w-10 h-10", delay: 1.4 },
  { type: "circle", position: "top-[55%] right-[45%]", size: "w-14 h-14", delay: 2.1 },
  { type: "square", position: "top-[68%] left-[40%]", size: "w-8 h-8", delay: 0.5 },
  { type: "circle", position: "top-[82%] right-[40%]", size: "w-12 h-12", delay: 1.2 },
];

// Pre-defined binary strings to avoid hydration mismatch
const binaryStrings = [
  "10101010 11001100 00110011 11110000 00001111 10100101 01011010",
  "01010101 00111100 11000011 00001111 11110000 10101010 01010101",
  "11110000 00001111 10101010 01010101 11001100 00110011 11111111",
  "00000000 11111111 10101010 01010101 00110011 11001100 00001111",
  "11001100 00111100 11110000 00001111 10100101 01011010 10101010",
  "00110011 11000011 00111100 11001100 00000000 11111111 01010101",
  "10100101 01011010 11110000 00001111 11001100 00110011 10101010",
  "01011010 10100101 00001111 11110000 00111100 11000011 00110011",
  "11111111 00000000 11001100 00110011 10101010 01010101 11110000",
  "00001111 11110000 01010101 10101010 00110011 11001100 00000000",
];

export default function GlobalBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Code Symbols */}
      {codeSymbols.map((item, index) => (
        <motion.div
          key={`symbol-${index}`}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0.06, 0.12, 0.06],
            scale: [0.9, 1, 0.9],
            y: [0, -15, 0],
            rotate: [0, 5, -5, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            delay: item.delay,
            ease: "easeInOut",
          }}
          className={`absolute ${item.position} ${item.size} ${item.rotation} font-mono text-primary-600/30 dark:text-primary-400/20 font-bold`}
        >
          {item.symbol}
        </motion.div>
      ))}

      {/* Floating Technology Icons */}
      {floatingTechs.map((tech, index) => {
        const IconComponent = tech.icon;
        return (
          <motion.div
            key={tech.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{
              opacity: [0.25, 0.5, 0.25],
              y: [0, -20, 0],
              x: [0, Math.sin(index) * 8, 0],
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 5 + (index % 4),
              repeat: Infinity,
              delay: tech.delay,
              ease: "easeInOut",
            }}
            className={`absolute ${tech.position} flex flex-col items-center gap-1`}
          >
            <IconComponent
              className={`${tech.size} ${tech.color} drop-shadow-lg`}
              strokeWidth={1.5}
            />
            <span className={`text-xs font-medium ${tech.color} opacity-60`}>
              {tech.name}
            </span>
          </motion.div>
        );
      })}

      {/* Geometric Shapes */}
      {geometricShapes.map((shape, index) => (
        <motion.div
          key={`shape-${index}`}
          animate={{
            rotate: shape.type === "square" ? 360 : -360,
            scale: [1, 1.1, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            rotate: { duration: 20, repeat: Infinity, ease: "linear" },
            scale: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: shape.delay },
            opacity: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: shape.delay },
          }}
          className={`absolute ${shape.position} ${shape.size} border-2 border-primary-400/20 dark:border-primary-500/15 ${
            shape.type === "circle" ? "rounded-full" : "rounded-lg"
          }`}
        />
      ))}

      {/* Binary Code Rain Effect - Left Side */}
      <div className="absolute left-0 top-0 bottom-0 w-20 overflow-hidden opacity-[0.03]">
        {binaryStrings.slice(0, 5).map((binaryStr, i) => (
          <motion.div
            key={`binary-left-${i}`}
            initial={{ y: "-100%" }}
            animate={{ y: "100vh" }}
            transition={{
              duration: 15 + (i * 2),
              repeat: Infinity,
              delay: i * 0.8,
              ease: "linear",
            }}
            className="absolute font-mono text-xs text-primary-500 leading-loose"
            style={{ left: `${i * 10}%` }}
          >
            {binaryStr}
          </motion.div>
        ))}
      </div>

      {/* Binary Code Rain Effect - Right Side */}
      <div className="absolute right-0 top-0 bottom-0 w-20 overflow-hidden opacity-[0.03]">
        {binaryStrings.slice(5, 10).map((binaryStr, i) => (
          <motion.div
            key={`binary-right-${i}`}
            initial={{ y: "-100%" }}
            animate={{ y: "100vh" }}
            transition={{
              duration: 18 + (i * 2),
              repeat: Infinity,
              delay: i * 0.6 + 2,
              ease: "linear",
            }}
            className="absolute font-mono text-xs text-accent-500 leading-loose"
            style={{ right: `${i * 10}%` }}
          >
            {binaryStr}
          </motion.div>
        ))}
      </div>

      {/* Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(99, 102, 241, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(99, 102, 241, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Gradient Orbs */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.03, 0.06, 0.03],
          x: [0, 50, 0],
          y: [0, -30, 0],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[20%] left-[10%] w-96 h-96 bg-primary-500 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.03, 0.05, 0.03],
          x: [0, -40, 0],
          y: [0, 40, 0],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        className="absolute bottom-[20%] right-[10%] w-80 h-80 bg-accent-500 rounded-full blur-3xl"
      />
    </div>
  );
}
