import React from 'react';
import { UserProfile, SolveRecord } from '../types';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Brain, Zap, Target, History, TrendingUp, Award, BarChart3 } from 'lucide-react';
import { Badge } from './ui/badge';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis
} from 'recharts';

interface DashboardProps {
  user: UserProfile;
  history: SolveRecord[];
}

export const Dashboard: React.FC<DashboardProps> = ({ user, history }) => {
  const stats = [
    { label: 'TOTAL POINTS', value: user.totalPoints, icon: Zap, color: 'text-orange-500' },
    { label: 'PUZZLES SOLVED', value: user.solvedPuzzles, icon: Brain, color: 'text-blue-500' },
    { label: 'ACCURACY', value: `${(user.accuracyRate * 100).toFixed(1)}%`, icon: Target, color: 'text-emerald-500' },
    { label: 'PERCENTILE', value: '98.2', icon: TrendingUp, color: 'text-purple-500' },
  ];

  // Process history for line chart (last 7 days or last 10 attempts)
  const trendData = [...history].reverse().slice(-10).map((record, index) => ({
    name: `P${index + 1}`,
    points: record.isCorrect ? 100 : 0, // Simplified points for trend
    time: record.timeTaken
  }));

  // Process history for radar chart (Subject Mastery)
  const subjects = ['math', 'physics', 'logic'];
  const radarData = subjects.map(sub => {
    const subRecords = history.filter(r => r.type === sub);
    const correct = subRecords.filter(r => r.isCorrect).length;
    const total = subRecords.length;
    const score = total > 0 ? (correct / total) * 100 : 0;
    return {
      subject: sub.toUpperCase(),
      A: score,
      fullMark: 100
    };
  });

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <Card key={index} className="bg-zinc-900 border-zinc-800 text-zinc-100">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
                <Badge variant="outline" className="bg-zinc-800 border-zinc-700 text-zinc-400 text-[10px] font-mono">
                  {stat.label}
                </Badge>
              </div>
              <p className="text-3xl font-black tracking-tighter text-white">{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="bg-zinc-900 border-zinc-800 text-zinc-100">
          <CardHeader className="border-b border-zinc-800">
            <CardTitle className="text-xl font-bold tracking-tighter flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-blue-500" />
              PERFORMANCE TREND
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                <XAxis dataKey="name" stroke="#71717a" fontSize={12} />
                <YAxis stroke="#71717a" fontSize={12} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a' }}
                  itemStyle={{ color: '#f4f4f5' }}
                />
                <Line type="monotone" dataKey="points" stroke="#f97316" strokeWidth={2} dot={{ fill: '#f97316' }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="bg-zinc-900 border-zinc-800 text-zinc-100">
          <CardHeader className="border-b border-zinc-800">
            <CardTitle className="text-xl font-bold tracking-tighter flex items-center gap-2">
              <Brain className="w-5 h-5 text-purple-500" />
              COGNITIVE PROFILE
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 h-[300px] flex justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                <PolarGrid stroke="#27272a" />
                <PolarAngleAxis dataKey="subject" stroke="#71717a" fontSize={12} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#71717a" fontSize={10} />
                <Radar
                  name="Mastery"
                  dataKey="A"
                  stroke="#a855f7"
                  fill="#a855f7"
                  fillOpacity={0.6}
                />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 bg-zinc-900 border-zinc-800 text-zinc-100">
          <CardHeader className="border-b border-zinc-800 flex flex-row items-center justify-between">
            <CardTitle className="text-xl font-bold tracking-tighter flex items-center gap-2">
              <History className="w-5 h-5 text-orange-500" />
              RECENT ACTIVITY
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-zinc-800">
              {history.length > 0 ? history.map((record, index) => (
                <div key={index} className="p-4 flex items-center justify-between hover:bg-zinc-800/50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className={`p-2 rounded-lg ${record.isCorrect ? 'bg-emerald-500/10' : 'bg-rose-500/10'}`}>
                      {record.isCorrect ? <Zap className="w-5 h-5 text-emerald-500" /> : <Zap className="w-5 h-5 text-rose-500" />}
                    </div>
                    <div>
                      <p className="font-bold text-zinc-100">
                        {record.type.toUpperCase()} Challenge
                      </p>
                      <p className="text-xs text-zinc-500 uppercase tracking-widest font-medium">Solved {new Date(record.solvedAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-bold ${record.isCorrect ? 'text-emerald-500' : 'text-rose-500'}`}>
                      {record.isCorrect ? 'CORRECT' : 'INCORRECT'}
                    </p>
                    <p className="text-xs text-zinc-500 font-mono">{record.timeTaken}s TAKEN</p>
                  </div>
                </div>
              )) : (
                <div className="p-12 text-center text-zinc-500">
                  <p className="text-sm font-mono uppercase tracking-widest">No activity yet. Start solving puzzles!</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-zinc-900 border-zinc-800 text-zinc-100">
          <CardHeader className="border-b border-zinc-800">
            <CardTitle className="text-xl font-bold tracking-tighter flex items-center gap-2">
              <Award className="w-5 h-5 text-yellow-500" />
              ACHIEVEMENTS
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-6">
            <div className="space-y-4">
              <div className={`flex items-center gap-4 ${user.solvedPuzzles >= 5 ? 'opacity-100' : 'opacity-30'}`}>
                <div className="bg-yellow-500/20 p-3 rounded-full border border-yellow-500/30">
                  <Zap className="w-6 h-6 text-yellow-500" />
                </div>
                <div>
                  <p className="font-bold text-zinc-100">Early Bird</p>
                  <p className="text-xs text-zinc-500">Solve 5 puzzles</p>
                </div>
              </div>
              <div className={`flex items-center gap-4 ${user.accuracyRate >= 0.9 && user.solvedPuzzles >= 10 ? 'opacity-100' : 'opacity-30'}`}>
                <div className="bg-purple-500/20 p-3 rounded-full border border-purple-500/30">
                  <Brain className="w-6 h-6 text-purple-500" />
                </div>
                <div>
                  <p className="font-bold text-zinc-100">Master Mind</p>
                  <p className="text-xs text-zinc-500">90%+ accuracy on 10 puzzles</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
