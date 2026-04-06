"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaQuoteLeft, FaRedo, FaCopy, FaCheck, FaMagic } from "react-icons/fa";

const quotes = [
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs", category: "Inspiration" },
  { text: "Code is like humor. When you have to explain it, it's bad.", author: "Cory House", category: "Programming" },
  { text: "The best error message is the one that never shows up.", author: "Thomas Fuchs", category: "Programming" },
  { text: "First, solve the problem. Then, write the code.", author: "John Johnson", category: "Programming" },
  { text: "Simplicity is the soul of efficiency.", author: "Austin Freeman", category: "Wisdom" },
  { text: "Make it work, make it right, make it fast.", author: "Kent Beck", category: "Programming" },
  { text: "Talk is cheap. Show me the code.", author: "Linus Torvalds", category: "Programming" },
  { text: "Programs must be written for people to read, and only incidentally for machines to execute.", author: "Harold Abelson", category: "Programming" },
  { text: "Any fool can write code that a computer can understand. Good programmers write code that humans can understand.", author: "Martin Fowler", category: "Programming" },
  { text: "The most damaging phrase in the language is 'It's always been done this way.'", author: "Grace Hopper", category: "Innovation" },
  { text: "Knowledge is power.", author: "Francis Bacon", category: "Wisdom" },
  { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt", category: "Inspiration" },
  { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill", category: "Motivation" },
  { text: "It always seems impossible until it's done.", author: "Nelson Mandela", category: "Motivation" },
  { text: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson", category: "Productivity" },
  { text: "The best time to plant a tree was 20 years ago. The second best time is now.", author: "Chinese Proverb", category: "Wisdom" },
  { text: "Your limitation is only your imagination.", author: "Unknown", category: "Inspiration" },
  { text: "Push yourself, because no one else is going to do it for you.", author: "Unknown", category: "Motivation" },
  { text: "Great things never come from comfort zones.", author: "Unknown", category: "Motivation" },
  { text: "Dream it. Wish it. Do it.", author: "Unknown", category: "Inspiration" },
  { text: "Success doesn't just find you. You have to go out and get it.", author: "Unknown", category: "Motivation" },
  { text: "The harder you work for something, the greater you'll feel when you achieve it.", author: "Unknown", category: "Motivation" },
  { text: "Dream bigger. Do bigger.", author: "Unknown", category: "Inspiration" },
  { text: "Don't stop when you're tired. Stop when you're done.", author: "Unknown", category: "Productivity" },
  { text: "Wake up with determination. Go to bed with satisfaction.", author: "Unknown", category: "Productivity" },
];

const categories = ["All", "Programming", "Inspiration", "Motivation", "Wisdom", "Productivity", "Innovation"];

export default function QuoteGenerator() {
  const [currentQuote, setCurrentQuote] = useState(quotes[0]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useState<typeof quotes>([quotes[0]]);

  const filteredQuotes = selectedCategory === "All" 
    ? quotes 
    : quotes.filter(q => q.category === selectedCategory);

  const generateQuote = () => {
    const availableQuotes = filteredQuotes.filter(q => q.text !== currentQuote.text);
    const quotesToChoose = availableQuotes.length > 0 ? availableQuotes : filteredQuotes;
    const randomQuote = quotesToChoose[Math.floor(Math.random() * quotesToChoose.length)];
    setCurrentQuote(randomQuote);
    setHistory(prev => [randomQuote, ...prev].slice(0, 5));
  };

  const copyToClipboard = () => {
    const text = `"${currentQuote.text}" - ${currentQuote.author}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col items-center gap-6 p-4 max-w-2xl mx-auto">
      {/* Category Filter */}
      <div className="flex flex-wrap justify-center gap-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => {
              setSelectedCategory(category);
              // Generate new quote from this category
              const catQuotes = category === "All" ? quotes : quotes.filter(q => q.category === category);
              const randomQuote = catQuotes[Math.floor(Math.random() * catQuotes.length)];
              setCurrentQuote(randomQuote);
            }}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
              selectedCategory === category
                ? "bg-gradient-to-r from-primary-500 to-accent-500 text-white"
                : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Quote Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuote.text}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="w-full bg-gradient-to-br from-primary-50 to-accent-50 dark:from-primary-900/20 dark:to-accent-900/20 rounded-2xl p-8 border border-primary-200 dark:border-primary-800"
        >
          <div className="flex justify-center mb-4">
            <FaQuoteLeft className="w-8 h-8 text-primary-500 opacity-50" />
          </div>
          
          <blockquote className="text-center mb-6">
            <p className="text-xl sm:text-2xl font-semibold text-gray-800 dark:text-gray-200 leading-relaxed">
              "{currentQuote.text}"
            </p>
          </blockquote>
          
          <div className="flex flex-col items-center gap-2">
            <div className="flex items-center gap-2">
              <FaMagic className="w-4 h-4 text-accent-500" />
              <span className="text-accent-600 dark:text-accent-400 font-medium">
                {currentQuote.author}
              </span>
            </div>
            <span className="text-xs px-3 py-1 bg-white/50 dark:bg-gray-800/50 rounded-full text-gray-500">
              {currentQuote.category}
            </span>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={generateQuote}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary-500 to-accent-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all"
        >
          <FaRedo className="w-5 h-5" />
          New Quote
        </motion.button>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={copyToClipboard}
          className="flex items-center gap-2 px-6 py-3 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-xl font-semibold border-2 border-gray-200 dark:border-gray-700 hover:border-primary-500 transition-all"
        >
          {copied ? (
            <>
              <FaCheck className="w-5 h-5 text-green-500" />
              Copied!
            </>
          ) : (
            <>
              <FaCopy className="w-5 h-5" />
              Copy
            </>
          )}
        </motion.button>
      </div>

      {/* Recent History */}
      {history.length > 1 && (
        <div className="w-full">
          <h4 className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-3 text-center">Recent Quotes</h4>
          <div className="flex flex-wrap justify-center gap-2">
            {history.slice(1, 5).map((quote, index) => (
              <button
                key={`${quote.text}-${index}`}
                onClick={() => setCurrentQuote(quote)}
                className="px-3 py-1.5 bg-gray-100 dark:bg-gray-800 rounded-lg text-xs text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors truncate max-w-[200px]"
                title={`"${quote.text}" - ${quote.author}`}
              >
                {quote.text.slice(0, 30)}...
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
