import React from 'react';
import { Brain, Trophy, LayoutDashboard, LogOut, Menu } from 'lucide-react';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

interface NavbarProps {
  user: any;
  onSignOut: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ user, onSignOut, activeTab, setActiveTab }) => {
  return (
    <nav className="border-b border-zinc-800 bg-zinc-950/50 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="bg-orange-500 p-1.5 rounded-lg">
              <Brain className="w-6 h-6 text-black" />
            </div>
            <span className="text-xl font-bold tracking-tighter text-white">RAMA QUIZ</span>
          </div>

          <div className="hidden md:flex items-center gap-6">
            <button
              onClick={() => setActiveTab('puzzles')}
              className={`text-sm font-medium transition-colors ${activeTab === 'puzzles' ? 'text-orange-500' : 'text-zinc-400 hover:text-white'}`}
            >
              Puzzles
            </button>
            <button
              onClick={() => setActiveTab('leaderboard')}
              className={`text-sm font-medium transition-colors ${activeTab === 'leaderboard' ? 'text-orange-500' : 'text-zinc-400 hover:text-white'}`}
            >
              Leaderboard
            </button>
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`text-sm font-medium transition-colors ${activeTab === 'dashboard' ? 'text-orange-500' : 'text-zinc-400 hover:text-white'}`}
            >
              Dashboard
            </button>
          </div>

          <div className="flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-3">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-medium text-white">{user.displayName}</p>
                  <p className="text-xs text-zinc-500">Grade {user.grade || '11'}</p>
                </div>
                <Avatar className="h-8 w-8 border border-zinc-800">
                  <AvatarImage src={user.photoURL} />
                  <AvatarFallback>{user.displayName?.[0]}</AvatarFallback>
                </Avatar>
                <Button variant="ghost" size="icon" onClick={onSignOut} className="text-zinc-400 hover:text-white">
                  <LogOut className="w-4 h-4" />
                </Button>
              </div>
            ) : (
              <Button className="bg-orange-500 hover:bg-orange-600 text-black font-bold">
                Sign In
              </Button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};
