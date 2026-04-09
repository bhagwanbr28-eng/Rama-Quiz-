/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, Component, ErrorInfo, ReactNode } from 'react';
import { Navbar } from './components/Navbar';
import { Login } from './components/Login';
import { PuzzleCard } from './components/PuzzleCard';
import { Leaderboard } from './components/Leaderboard';
import { Dashboard } from './components/Dashboard';
import { Puzzle, UserProfile, SolveRecord, LeaderboardEntry } from './types';
import { puzzleService } from './services/puzzleService';
import { authService, userService, puzzleHistoryService } from './services/firebase';
import { motion, AnimatePresence } from 'motion/react';

class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean, error: Error | null }> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("ErrorBoundary caught an error", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      let message = "Something went wrong.";
      try {
        const errData = JSON.parse(this.state.error?.message || "{}");
        if (errData.error) message = `Firebase Error: ${errData.error}`;
      } catch (e) {
        message = this.state.error?.message || message;
      }

      return (
        <div className="min-h-screen bg-black flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-rose-500/50 p-8 rounded-3xl max-w-md w-full text-center space-y-4">
            <h2 className="text-2xl font-black text-rose-500 tracking-tighter">SYSTEM ERROR</h2>
            <p className="text-zinc-400 text-sm leading-relaxed">{message}</p>
            <button 
              onClick={() => window.location.reload()}
              className="w-full bg-white text-black font-bold py-3 rounded-xl hover:bg-zinc-200 transition-colors"
            >
              RELOAD APPLICATION
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

function AppContent() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('puzzles');
  const [currentPuzzle, setCurrentPuzzle] = useState<Puzzle | null>(null);
  const [history, setHistory] = useState<SolveRecord[]>([]);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    const unsubscribe = authService.onAuthStateChanged(async (firebaseUser) => {
      if (firebaseUser) {
        let profile = await userService.getUserProfile(firebaseUser.uid);
        if (!profile) {
          const newProfile = {
            uid: firebaseUser.uid,
            email: firebaseUser.email || '',
            displayName: firebaseUser.displayName || 'Student',
            grade: '12' as const,
          };
          await userService.createUserProfile(firebaseUser.uid, newProfile);
          profile = await userService.getUserProfile(firebaseUser.uid);
        }
        setUser(profile as UserProfile);
      } else {
        setUser(null);
      }
      setIsAuthReady(true);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (user) {
      const unsubLeaderboard = userService.subscribeToLeaderboard(setLeaderboard);
      const unsubHistory = puzzleHistoryService.subscribeToUserHistory(user.uid, setHistory);
      return () => {
        unsubLeaderboard();
        unsubHistory();
      };
    }
  }, [user?.uid]);

  const handleLogin = async () => {
    setIsLoading(true);
    try {
      await authService.signInWithGoogle();
    } catch (error) {
      console.error('Login failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignOut = async () => {
    await authService.logout();
    setActiveTab('puzzles');
  };

  const generateNewPuzzle = async (type: 'logic' | 'math' | 'physics' = 'math') => {
    setIsGenerating(true);
    try {
      const puzzle = await puzzleService.generatePuzzle(user?.grade || '12', type);
      setCurrentPuzzle(puzzle);
    } catch (error) {
      console.error('Failed to generate puzzle:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  useEffect(() => {
    if (user && !currentPuzzle && isAuthReady) {
      generateNewPuzzle();
    }
  }, [user?.uid, isAuthReady]);

  const handleSolve = async (isCorrect: boolean, timeTaken: number) => {
    if (!currentPuzzle || !user) return;

    const record = {
      puzzleId: currentPuzzle.id,
      userId: user.uid,
      isCorrect,
      timeTaken,
      type: currentPuzzle.type
    };

    await puzzleHistoryService.addRecord(record);
    await userService.updateStats(user.uid, isCorrect, currentPuzzle.points);
    
    // Stats will update via real-time listener if we had one for user profile
    // For now, let's just refresh the local user state slightly or wait for next fetch
    const updatedProfile = await userService.getUserProfile(user.uid);
    if (updatedProfile) setUser(updatedProfile as UserProfile);
  };

  if (!isAuthReady) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-black text-white selection:bg-orange-500 selection:text-black">
        <Login onLogin={handleLogin} isLoading={isLoading} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white selection:bg-orange-500 selection:text-black font-sans">
      <Navbar 
        user={user} 
        onSignOut={handleSignOut} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AnimatePresence mode="wait">
          {activeTab === 'puzzles' && (
            <motion.div
              key="puzzles"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="max-w-2xl mx-auto"
            >
              <div className="flex gap-2 mb-8 overflow-x-auto pb-2 scrollbar-hide">
                {(['math', 'physics', 'logic'] as const).map((type) => (
                  <button
                    key={type}
                    onClick={() => generateNewPuzzle(type)}
                    className={`px-6 py-2 rounded-full border text-sm font-bold transition-all whitespace-nowrap
                      ${currentPuzzle?.type === type 
                        ? 'bg-orange-500 border-orange-500 text-black' 
                        : 'border-zinc-800 text-zinc-500 hover:border-zinc-700 hover:text-zinc-300'}`}
                  >
                    {type.toUpperCase()}
                  </button>
                ))}
              </div>

              {isGenerating ? (
                <div className="aspect-video bg-zinc-900/50 rounded-3xl border border-zinc-800 animate-pulse flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto" />
                    <p className="text-zinc-500 font-mono text-sm uppercase tracking-widest">AI is crafting your puzzle...</p>
                  </div>
                </div>
              ) : currentPuzzle ? (
                <PuzzleCard 
                  key={currentPuzzle.id}
                  puzzle={currentPuzzle} 
                  onSolve={handleSolve} 
                />
              ) : null}
            </motion.div>
          )}

          {activeTab === 'leaderboard' && (
            <motion.div
              key="leaderboard"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-3xl mx-auto"
            >
              <Leaderboard entries={leaderboard} />
            </motion.div>
          )}

          {activeTab === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
            >
              <Dashboard user={user} history={history} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppContent />
    </ErrorBoundary>
  );
}
