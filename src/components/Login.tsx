import React from 'react';
import { Button } from './ui/button';
import { Brain, Zap, Shield, Trophy } from 'lucide-react';
import { motion } from 'motion/react';

interface LoginProps {
  onLogin: () => void;
  isLoading: boolean;
}

export const Login: React.FC<LoginProps> = ({ onLogin, isLoading }) => {
  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background Accents */}
      <div className="absolute top-1/4 -left-20 w-64 h-64 bg-orange-500/10 blur-[100px] rounded-full" />
      <div className="absolute bottom-1/4 -right-20 w-64 h-64 bg-blue-500/10 blur-[100px] rounded-full" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full text-center space-y-8 relative z-10"
      >
        <div className="space-y-4">
          <div className="inline-flex p-3 rounded-2xl bg-orange-500/10 border border-orange-500/20 mb-4">
            <Brain className="w-10 h-10 text-orange-500" />
          </div>
          <h1 className="text-5xl font-black tracking-tighter text-white">
            RAMA <span className="text-orange-500">QUIZ</span>
          </h1>
          <p className="text-zinc-400 text-lg">
            Master high-level logic, math, and physics puzzles designed for Grade 11 & 12.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 py-8">
          <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800 text-left">
            <Zap className="w-5 h-5 text-orange-500 mb-2" />
            <p className="font-bold text-white text-sm">AI POWERED</p>
            <p className="text-xs text-zinc-500">Dynamic puzzles generated in real-time.</p>
          </div>
          <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800 text-left">
            <Trophy className="w-5 h-5 text-yellow-500 mb-2" />
            <p className="font-bold text-white text-sm">LEADERBOARD</p>
            <p className="text-xs text-zinc-500">Compete with students globally.</p>
          </div>
        </div>

        <Button 
          onClick={onLogin} 
          disabled={isLoading}
          className="w-full h-14 bg-white hover:bg-zinc-200 text-black font-black text-lg rounded-xl flex items-center justify-center gap-3 transition-all active:scale-95"
        >
          <img src="https://www.gstatic.com/firebase/explorer/images/google-logo.svg" className="w-5 h-5" alt="Google" />
          {isLoading ? 'SIGNING IN...' : 'CONTINUE WITH GOOGLE'}
        </Button>

        <p className="text-xs text-zinc-500 uppercase tracking-widest font-medium">
          Secure authentication via Firebase
        </p>
      </motion.div>
    </div>
  );
};
