"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { FaCode, FaDatabase, FaServer, FaGlobe, FaCodeBranch, FaTerminal, FaFileCode, FaMicrochip, FaCoffee, FaLayerGroup } from "react-icons/fa";
import { FaMobileScreen } from "react-icons/fa6";

const technologies = [
  { name: "PHP", icon: FaCode, color: "text-indigo-500", bgColor: "bg-indigo-500/20", bgColorLight: "bg-indigo-100" },
  { name: "Java", icon: FaCoffee, color: "text-orange-500", bgColor: "bg-orange-500/20", bgColorLight: "bg-orange-100" },
  { name: "JavaScript", icon: FaFileCode, color: "text-yellow-500", bgColor: "bg-yellow-500/20", bgColorLight: "bg-yellow-100" },
  { name: "React", icon: FaLayerGroup, color: "text-cyan-500", bgColor: "bg-cyan-500/20", bgColorLight: "bg-cyan-100" },
  { name: "Flutter", icon: FaMobileScreen, color: "text-blue-500", bgColor: "bg-blue-500/20", bgColorLight: "bg-blue-100" },
  { name: "Node.js", icon: FaServer, color: "text-green-500", bgColor: "bg-green-500/20", bgColorLight: "bg-green-100" },
  { name: "MySQL", icon: FaDatabase, color: "text-blue-600", bgColor: "bg-blue-500/20", bgColorLight: "bg-blue-100" },
  { name: "Git", icon: FaCodeBranch, color: "text-red-500", bgColor: "bg-red-500/20", bgColorLight: "bg-red-100" },
];

const developerMessages = [
  "Initializing development environment...",
  "Loading core modules...",
  "Compiling assets...",
  "Connecting to database...",
  "Setting up React components...",
  "Optimizing performance...",
  "Finalizing build...",
  "Ready to launch!",
];

const codeSnippets = [
  "const developer = new Developer();",
  "import { Skills } from './experience';",
  "await database.connect();",
  "git commit -m 'Initial setup'",
  "npm run build --production",
  "docker-compose up -d",
  "SELECT * FROM projects WHERE status='active';",
  "export default Portfolio;",
];

export default function Loading() {
  const [currentTechIndex, setCurrentTechIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [typedCode, setTypedCode] = useState("");
  const [messageIndex, setMessageIndex] = useState(0);
  const [isDark, setIsDark] = useState(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return false;
  });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const checkTheme = () => {
      const isDarkMode = document.documentElement.classList.contains('dark');
      setIsDark(isDarkMode);
    };
    checkTheme();
    
    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const techInterval = setInterval(() => {
      setCurrentTechIndex((prev) => (prev + 1) % technologies.length);
    }, 800);

    return () => clearInterval(techInterval);
  }, []);

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 100;
        return prev + 2;
      });
    }, 40);

    return () => clearInterval(progressInterval);
  }, []);

  useEffect(() => {
    const codeIndex = currentTechIndex % codeSnippets.length;
    const fullCode = codeSnippets[codeIndex];
    let charIndex = 0;
    setTypedCode("");

    const typeInterval = setInterval(() => {
      if (charIndex <= fullCode.length) {
        setTypedCode(fullCode.slice(0, charIndex));
        charIndex++;
      }
    }, 50);

    return () => clearInterval(typeInterval);
  }, [currentTechIndex]);

  useEffect(() => {
    const msgInterval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % developerMessages.length);
    }, 1000);

    return () => clearInterval(msgInterval);
  }, []);

  const currentTech = technologies[currentTechIndex];
  const IconComponent = currentTech.icon;

  const bgClass = isDark
    ? "bg-gradient-to-br from-gray-900 via-gray-800 to-gray-950"
    : "bg-gradient-to-br from-white via-gray-50 to-white";
  
  const textMutedClass = isDark ? "text-gray-400" : "text-gray-600";
  const textSecondaryClass = isDark ? "text-gray-500" : "text-gray-500";
  const cardBgClass = isDark ? "bg-gray-800/80" : "bg-white/80 border border-gray-200 shadow-lg";
  const techGridBgClass = isDark ? "bg-gray-800/50" : "bg-gray-100/50";
  const techTextMutedClass = isDark ? "text-gray-500" : "text-gray-400";
  const progressBgClass = isDark ? "bg-gray-700" : "bg-gray-200";

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center ${bgClass}`}
    >
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: "100vh" }}
            animate={{
              opacity: [0, 0.3, 0],
              y: ["100vh", "-10vh"],
              x: [0, (i % 2 === 0 ? 50 : -50), 0],
            }}
            transition={{
              duration: 8 + (i * 0.5),
              repeat: Infinity,
              delay: i * 0.3,
              ease: "linear",
            }}
            className={`absolute text-xs font-mono ${isDark ? 'text-primary-500/30' : 'text-primary-500/20'}`}
            style={{ left: `${(i * 5) % 100}%` }}
          >
            {["{ }", "</>", "[ ]", "( )", ";", "//", "=>", "&&"][i % 8]}
          </motion.div>
        ))}
      </div>

      {/* Floating corner brackets */}
      <motion.div
        animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.1, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
        className={`absolute top-10 left-10 text-4xl font-mono ${isDark ? 'text-primary-500/40' : 'text-primary-500/30'}`}
      >
        {"< />"}
      </motion.div>
      <motion.div
        animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.1, 1] }}
        transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
        className={`absolute top-10 right-10 text-4xl font-mono ${isDark ? 'text-accent-500/40' : 'text-accent-500/30'}`}
      >
        {"{ }"}
      </motion.div>
      <motion.div
        animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.1, 1] }}
        transition={{ duration: 2, repeat: Infinity, delay: 1 }}
        className={`absolute bottom-10 left-10 text-4xl font-mono ${isDark ? 'text-accent-500/40' : 'text-accent-500/30'}`}
      >
        {"[ ]"}
      </motion.div>
      <motion.div
        animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.1, 1] }}
        transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
        className={`absolute bottom-10 right-10 text-4xl font-mono ${isDark ? 'text-primary-500/40' : 'text-primary-500/30'}`}
      >
        {"( )"}
      </motion.div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center gap-8 max-w-2xl mx-auto px-4">
        {/* Technology Grid */}
        <div className="grid grid-cols-4 gap-3 mb-4">
          {technologies.map((tech, index) => {
            const TechIcon = tech.icon;
            const isActive = index === currentTechIndex;
            return (
              <motion.div
                key={tech.name}
                animate={{
                  scale: isActive ? 1.15 : 1,
                  opacity: isActive ? 1 : 0.4,
                }}
                transition={{ duration: 0.3 }}
                className={`flex flex-col items-center gap-2 p-3 rounded-lg ${
                  isActive ? (isDark ? tech.bgColor : tech.bgColorLight) : techGridBgClass
                }`}
              >
                <TechIcon className={`w-6 h-6 ${isActive ? tech.color : techTextMutedClass}`} />
                <span className={`text-xs font-medium ${isActive ? tech.color : techTextMutedClass}`}>
                  {tech.name}
                </span>
              </motion.div>
            );
          })}
        </div>

        {/* Current Technology Highlight */}
        <motion.div
          key={currentTech.name}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          className="flex items-center gap-4"
        >
          <div className={`p-4 rounded-2xl ${isDark ? currentTech.bgColor : currentTech.bgColorLight}`}>
            <IconComponent className={`w-12 h-12 ${currentTech.color}`} />
          </div>
          <div>
            <p className={`text-sm ${textMutedClass}`}>Loading</p>
            <p className={`text-2xl font-bold ${currentTech.color}`}>{currentTech.name}</p>
          </div>
        </motion.div>

        {/* Code Typing Animation */}
        <div className={`w-full max-w-md rounded-lg p-4 font-mono text-sm ${cardBgClass}`}>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <span className={`${textSecondaryClass} ml-2 text-xs`}>terminal</span>
          </div>
          <div className="text-green-500">
            <span className="text-primary-500">$</span> {typedCode}
            <motion.span
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 0.8, repeat: Infinity }}
              className="inline-block w-2 h-4 bg-green-500 ml-1"
            />
          </div>
        </div>

        {/* Developer Message */}
        <AnimatePresence mode="wait">
          <motion.p
            key={messageIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className={textMutedClass}
          >
            {developerMessages[messageIndex]}
          </motion.p>
        </AnimatePresence>

        {/* Progress Bar */}
        <div className="w-full max-w-md">
          <div className={`flex justify-between text-xs ${textSecondaryClass} mb-2`}>
            <span>Loading portfolio...</span>
            <span>{progress}%</span>
          </div>
          <div className={`h-2 ${progressBgClass} rounded-full overflow-hidden`}>
            <motion.div
              className="h-full bg-gradient-to-r from-primary-500 via-accent-500 to-primary-500"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.1 }}
            />
          </div>
        </div>

        {/* Loading text */}
        <motion.p
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className={textSecondaryClass}
        >
          Please wait while we prepare your experience
        </motion.p>
      </div>
    </motion.div>
  );
}
