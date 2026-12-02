"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaRedo, FaTrophy, FaUser, FaRobot } from "react-icons/fa";
import { FaXmark, FaCircle } from "react-icons/fa6";
import { useLanguage } from "../lib/LanguageContext";

type Player = "X" | "O" | null;
type Board = Player[];

export default function TicTacToe() {
  const { t } = useLanguage();
  const [board, setBoard] = useState<Board>(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [winner, setWinner] = useState<Player>(null);
  const [winningLine, setWinningLine] = useState<number[]>([]);
  const [scores, setScores] = useState({ player: 0, ai: 0, draw: 0 });
  const [isThinking, setIsThinking] = useState(false);

  const winningCombinations = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6],
  ];

  const checkWinner = (currentBoard: Board): { winner: Player; line: number[] } => {
    for (const combination of winningCombinations) {
      const [a, b, c] = combination;
      if (currentBoard[a] && currentBoard[a] === currentBoard[b] && currentBoard[a] === currentBoard[c]) {
        return { winner: currentBoard[a], line: combination };
      }
    }
    return { winner: null, line: [] };
  };

  const isBoardFull = (currentBoard: Board): boolean => {
    return currentBoard.every((cell) => cell !== null);
  };

  const minimax = (currentBoard: Board, depth: number, isMaximizing: boolean): number => {
    const { winner: currentWinner } = checkWinner(currentBoard);
    
    if (currentWinner === "O") return 10 - depth;
    if (currentWinner === "X") return depth - 10;
    if (isBoardFull(currentBoard)) return 0;

    if (isMaximizing) {
      let bestScore = -Infinity;
      for (let i = 0; i < 9; i++) {
        if (currentBoard[i] === null) {
          currentBoard[i] = "O";
          const score = minimax(currentBoard, depth + 1, false);
          currentBoard[i] = null;
          bestScore = Math.max(score, bestScore);
        }
      }
      return bestScore;
    } else {
      let bestScore = Infinity;
      for (let i = 0; i < 9; i++) {
        if (currentBoard[i] === null) {
          currentBoard[i] = "X";
          const score = minimax(currentBoard, depth + 1, true);
          currentBoard[i] = null;
          bestScore = Math.min(score, bestScore);
        }
      }
      return bestScore;
    }
  };

  const getBestMove = (currentBoard: Board): number => {
    let bestScore = -Infinity;
    let bestMove = -1;

    for (let i = 0; i < 9; i++) {
      if (currentBoard[i] === null) {
        currentBoard[i] = "O";
        const score = minimax(currentBoard, 0, false);
        currentBoard[i] = null;
        if (score > bestScore) {
          bestScore = score;
          bestMove = i;
        }
      }
    }
    return bestMove;
  };

  const handleCellClick = (index: number) => {
    if (board[index] || winner || isThinking) return;

    const newBoard = [...board];
    newBoard[index] = "X";
    setBoard(newBoard);
    setIsXNext(false);

    const { winner: gameWinner, line } = checkWinner(newBoard);
    if (gameWinner) {
      setWinner(gameWinner);
      setWinningLine(line);
      setScores((prev) => ({ ...prev, player: prev.player + 1 }));
    } else if (isBoardFull(newBoard)) {
      setScores((prev) => ({ ...prev, draw: prev.draw + 1 }));
    }
  };

  useEffect(() => {
    if (!isXNext && !winner && !isBoardFull(board)) {
      setIsThinking(true);
      const timer = setTimeout(() => {
        const aiMove = getBestMove([...board]);
        if (aiMove !== -1) {
          const newBoard = [...board];
          newBoard[aiMove] = "O";
          setBoard(newBoard);
          setIsXNext(true);

          const { winner: gameWinner, line } = checkWinner(newBoard);
          if (gameWinner) {
            setWinner(gameWinner);
            setWinningLine(line);
            setScores((prev) => ({ ...prev, ai: prev.ai + 1 }));
          } else if (isBoardFull(newBoard)) {
            setScores((prev) => ({ ...prev, draw: prev.draw + 1 }));
          }
        }
        setIsThinking(false);
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [isXNext, board, winner]);

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
    setWinner(null);
    setWinningLine([]);
    setIsThinking(false);
  };

  const renderCell = (index: number) => {
    const value = board[index];
    const isWinningCell = winningLine.includes(index);
    
    return (
      <motion.button
        key={index}
        whileHover={{ scale: value ? 1 : 1.05 }}
        whileTap={{ scale: value ? 1 : 0.95 }}
        onClick={() => handleCellClick(index)}
        aria-label={`${t("tools.tictactoe.cell")} ${index + 1}${
          value ? `, ${value}` : `, ${t("tools.tictactoe.empty")}`
        }`}
        className={`w-20 h-20 sm:w-24 sm:h-24 rounded-xl font-bold text-3xl sm:text-4xl flex items-center justify-center transition-all duration-300 ${
          value
            ? isWinningCell
              ? "bg-gradient-to-br from-primary-500 to-accent-500 text-white shadow-lg"
              : "bg-white dark:bg-gray-800 shadow-md"
            : "bg-white/50 dark:bg-gray-800/50 hover:bg-white dark:hover:bg-gray-800 shadow-sm hover:shadow-md"
        }`}
        disabled={!!value || !!winner || isThinking}
      >
        <AnimatePresence mode="wait">
          {value && (
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 180 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              {value === "X" ? (
                <FaXmark className={`w-10 h-10 sm:w-12 sm:h-12 ${isWinningCell ? "text-white" : "text-primary-500"}`} />
              ) : (
                <FaCircle className={`w-10 h-10 sm:w-12 sm:h-12 ${isWinningCell ? "text-white" : "text-accent-500"}`} />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    );
  };

  return (
    <div className="flex flex-col items-center gap-6 p-4">
      <div className="flex gap-4 sm:gap-6">
        <div className="flex items-center gap-2 px-4 py-2 bg-primary-100 dark:bg-primary-900/30 rounded-lg">
          <FaXmark className="w-8 h-8 sm:w-10 sm:h-10 text-primary-600 dark:text-primary-400" />
          <span className="font-semibold text-primary-700 dark:text-primary-300">{t("tools.tictactoe.you")}: {scores.player}</span>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-lg">
          <span className="font-semibold text-gray-700 dark:text-gray-300">{t("tools.tictactoe.draw")}: {scores.draw}</span>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-accent-100 dark:bg-accent-900/30 rounded-lg">
          <FaCircle className="w-8 h-8 sm:w-10 sm:h-10 text-accent-600 dark:text-accent-400" />
          <FaRobot className="w-5 h-5 text-accent-600 dark:text-accent-400" />
          <span className="font-semibold text-accent-700 dark:text-accent-300">{t("tools.tictactoe.ai")}: {scores.ai}</span>
        </div>
      </div>

      <div className="text-center h-8">
        <AnimatePresence mode="wait">
          {winner ? (
            <motion.div
              key="winner"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="flex items-center gap-2 text-xl sm:text-2xl font-bold"
            >
              <FaTrophy className="w-6 h-6 text-yellow-500" />
              <span className={winner === "X" ? "text-primary-500" : "text-accent-500"}>
                {winner === "X" ? t("tools.tictactoe.youWin") : t("tools.tictactoe.aiWins")}
              </span>
            </motion.div>
          ) : isBoardFull(board) ? (
            <motion.span
              key="draw"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-xl font-bold text-gray-600 dark:text-gray-400"
            >
              {t("tools.tictactoe.drawResult")}
            </motion.span>
          ) : isThinking ? (
            <motion.span
              key="thinking"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-lg text-gray-500 dark:text-gray-400"
            >
              {t("tools.tictactoe.thinking")}
            </motion.span>
          ) : (
            <motion.span
              key="turn"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-lg text-gray-600 dark:text-gray-400"
            >
              {t("tools.tictactoe.yourTurn")}
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {Array.from({ length: 9 }, (_, i) => renderCell(i))}
      </div>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={resetGame}
        className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary-500 to-accent-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
      >
        <FaRedo className="w-5 h-5" />
        {t("tools.tictactoe.newGame")}
      </motion.button>
    </div>
  );
}
