import React, { useState } from 'react';
import { Puzzle } from '../types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { CheckCircle2, XCircle, Timer, Brain, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';

interface PuzzleCardProps {
  puzzle: Puzzle;
  onSolve: (isCorrect: boolean, timeTaken: number) => void;
}

export const PuzzleCard: React.FC<PuzzleCardProps> = ({ puzzle, onSolve }) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [startTime] = useState(Date.now());

  const handleSubmit = () => {
    if (!selectedOption) return;
    const isCorrect = selectedOption === puzzle.correctAnswer;
    const timeTaken = Math.floor((Date.now() - startTime) / 1000);
    setIsSubmitted(true);
    onSolve(isCorrect, timeTaken);
  };

  const getDifficultyColor = (diff: string) => {
    switch (diff) {
      case 'easy': return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
      case 'medium': return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
      case 'hard': return 'bg-rose-500/10 text-rose-500 border-rose-500/20';
      default: return 'bg-zinc-500/10 text-zinc-500 border-zinc-500/20';
    }
  };

  return (
    <Card className="bg-zinc-900 border-zinc-800 text-zinc-100 overflow-hidden">
      <CardHeader className="border-b border-zinc-800 bg-zinc-950/50">
        <div className="flex justify-between items-center mb-2">
          <Badge variant="outline" className={getDifficultyColor(puzzle.difficulty)}>
            {puzzle.difficulty.toUpperCase()}
          </Badge>
          <div className="flex items-center gap-2 text-zinc-500 text-xs font-mono">
            <Zap className="w-3 h-3 text-orange-500" />
            {puzzle.points} PTS
          </div>
        </div>
        <CardTitle className="text-xl font-bold tracking-tight">
          {puzzle.type.charAt(0).toUpperCase() + puzzle.type.slice(1)} Challenge
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6 space-y-6">
        <div className="prose prose-invert max-w-none text-lg leading-relaxed">
          <ReactMarkdown>{puzzle.question}</ReactMarkdown>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {puzzle.options.map((option, index) => (
            <button
              key={index}
              disabled={isSubmitted}
              onClick={() => setSelectedOption(option)}
              className={`p-4 rounded-xl border text-left transition-all duration-200 flex items-center justify-between group
                ${selectedOption === option 
                  ? 'bg-orange-500/10 border-orange-500 text-orange-500' 
                  : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200'}
                ${isSubmitted && option === puzzle.correctAnswer ? 'bg-emerald-500/10 border-emerald-500 text-emerald-500' : ''}
                ${isSubmitted && selectedOption === option && option !== puzzle.correctAnswer ? 'bg-rose-500/10 border-rose-500 text-rose-500' : ''}
              `}
            >
              <span className="font-medium">{option}</span>
              {isSubmitted && option === puzzle.correctAnswer && <CheckCircle2 className="w-5 h-5" />}
              {isSubmitted && selectedOption === option && option !== puzzle.correctAnswer && <XCircle className="w-5 h-5" />}
            </button>
          ))}
        </div>
      </CardContent>
      <CardFooter className="border-t border-zinc-800 bg-zinc-950/50 p-6">
        {!isSubmitted ? (
          <Button 
            onClick={handleSubmit} 
            disabled={!selectedOption}
            className="w-full bg-orange-500 hover:bg-orange-600 text-black font-bold h-12 text-lg rounded-xl"
          >
            Submit Answer
          </Button>
        ) : (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full space-y-4"
          >
            <div className={`p-4 rounded-xl border ${selectedOption === puzzle.correctAnswer ? 'bg-emerald-500/10 border-emerald-500/20' : 'bg-rose-500/10 border-rose-500/20'}`}>
              <p className="text-sm font-bold mb-1 uppercase tracking-wider">
                {selectedOption === puzzle.correctAnswer ? 'Correct!' : 'Incorrect'}
              </p>
              <p className="text-sm text-zinc-400 leading-relaxed italic">
                {puzzle.explanation}
              </p>
            </div>
            <Button variant="outline" className="w-full border-zinc-800 hover:bg-zinc-800 text-zinc-300">
              Next Puzzle
            </Button>
          </motion.div>
        )}
      </CardFooter>
    </Card>
  );
};
