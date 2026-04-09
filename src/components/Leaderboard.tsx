import React from 'react';
import { LeaderboardEntry } from '../types';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Trophy, Medal, Target, Zap } from 'lucide-react';
import { Badge } from './ui/badge';

interface LeaderboardProps {
  entries: LeaderboardEntry[];
}

export const Leaderboard: React.FC<LeaderboardProps> = ({ entries }) => {
  const getRankIcon = (index: number) => {
    switch (index) {
      case 0: return <Trophy className="w-6 h-6 text-yellow-500" />;
      case 1: return <Medal className="w-6 h-6 text-zinc-400" />;
      case 2: return <Medal className="w-6 h-6 text-amber-700" />;
      default: return <span className="text-zinc-500 font-mono font-bold">{index + 1}</span>;
    }
  };

  return (
    <Card className="bg-zinc-900 border-zinc-800 text-zinc-100">
      <CardHeader className="border-b border-zinc-800 flex flex-row items-center justify-between">
        <CardTitle className="text-2xl font-bold tracking-tighter flex items-center gap-2">
          <Trophy className="w-6 h-6 text-orange-500" />
          GLOBAL RANKINGS
        </CardTitle>
        <Badge variant="outline" className="bg-orange-500/10 text-orange-500 border-orange-500/20">
          LIVE UPDATES
        </Badge>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y divide-zinc-800">
          {entries.map((entry, index) => (
            <div 
              key={entry.uid} 
              className={`flex items-center justify-between p-4 transition-colors hover:bg-zinc-800/50 ${index < 3 ? 'bg-zinc-800/20' : ''}`}
            >
              <div className="flex items-center gap-4">
                <div className="w-8 flex justify-center">
                  {getRankIcon(index)}
                </div>
                <Avatar className="h-10 w-10 border border-zinc-700">
                  <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${entry.uid}`} />
                  <AvatarFallback>{entry.displayName[0]}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-bold text-zinc-100">{entry.displayName}</p>
                  <p className="text-xs text-zinc-500 uppercase tracking-widest font-medium">Grade {entry.grade}</p>
                </div>
              </div>

              <div className="flex items-center gap-8">
                <div className="text-right hidden sm:block">
                  <div className="flex items-center gap-1 text-zinc-400 text-xs font-mono mb-1">
                    <Target className="w-3 h-3" /> ACCURACY
                  </div>
                  <p className="font-bold text-zinc-200">{(entry.accuracyRate * 100).toFixed(1)}%</p>
                </div>
                <div className="text-right min-w-[80px]">
                  <div className="flex items-center justify-end gap-1 text-orange-500/70 text-xs font-mono mb-1">
                    <Zap className="w-3 h-3" /> SCORE
                  </div>
                  <p className="text-xl font-black text-orange-500 tracking-tighter">{entry.totalPoints}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
