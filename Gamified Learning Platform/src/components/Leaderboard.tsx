import { PlayerData } from '../App';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Trophy, Medal, Award } from 'lucide-react';
import { motion } from 'motion/react';

interface LeaderboardEntry {
  rank: number;
  name: string;
  level: number;
  totalXp: number;
  questsCompleted: number;
  character: string;
}

// Mock leaderboard data
const mockLeaderboard: LeaderboardEntry[] = [
  {
    rank: 1,
    name: 'CodeMaster3000',
    level: 12,
    totalXp: 3450,
    questsCompleted: 42,
    character: 'JavaScript Ninja'
  },
  {
    rank: 2,
    name: 'HackTheBox',
    level: 11,
    totalXp: 3200,
    questsCompleted: 38,
    character: 'Hacker Rogue'
  },
  {
    rank: 3,
    name: 'PyThonPro',
    level: 10,
    totalXp: 2980,
    questsCompleted: 35,
    character: 'Python Paladin'
  },
  {
    rank: 4,
    name: 'CppWarrior99',
    level: 9,
    totalXp: 2650,
    questsCompleted: 31,
    character: 'C++ Warrior'
  },
  {
    rank: 5,
    name: 'DevNinja',
    level: 8,
    totalXp: 2300,
    questsCompleted: 28,
    character: 'JavaScript Ninja'
  },
  {
    rank: 6,
    name: 'SecureCodr',
    level: 8,
    totalXp: 2150,
    questsCompleted: 26,
    character: 'Hacker Rogue'
  },
  {
    rank: 7,
    name: 'AlgoExpert',
    level: 7,
    totalXp: 1980,
    questsCompleted: 24,
    character: 'Python Paladin'
  },
  {
    rank: 8,
    name: 'WebWizard',
    level: 7,
    totalXp: 1850,
    questsCompleted: 22,
    character: 'JavaScript Ninja'
  },
  {
    rank: 9,
    name: 'SystemHacker',
    level: 6,
    totalXp: 1650,
    questsCompleted: 20,
    character: 'C++ Warrior'
  },
  {
    rank: 10,
    name: 'ByteBender',
    level: 6,
    totalXp: 1500,
    questsCompleted: 18,
    character: 'Hacker Rogue'
  }
];

interface LeaderboardProps {
  currentPlayer: PlayerData;
}

export function Leaderboard({ currentPlayer }: LeaderboardProps) {
  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="w-6 h-6 text-yellow-400" />;
      case 2:
        return <Medal className="w-6 h-6 text-slate-300" />;
      case 3:
        return <Medal className="w-6 h-6 text-amber-600" />;
      default:
        return <Award className="w-6 h-6 text-slate-500" />;
    }
  };

  const getRankColor = (rank: number) => {
    switch (rank) {
      case 1:
        return 'bg-gradient-to-r from-yellow-500 to-orange-500';
      case 2:
        return 'bg-gradient-to-r from-slate-300 to-slate-400';
      case 3:
        return 'bg-gradient-to-r from-amber-600 to-orange-700';
      default:
        return 'bg-slate-700';
    }
  };

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm p-6 mb-6">
          <div className="flex items-center gap-3 mb-2">
            <motion.div
              animate={{ 
                rotate: [0, -10, 10, 0],
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <Trophy className="w-8 h-8 text-yellow-400" />
            </motion.div>
            <motion.h2 
              className="text-2xl text-white"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              Global Leaderboard
            </motion.h2>
          </div>
          <motion.p 
            className="text-slate-300"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            Compete with players worldwide and climb the ranks!
          </motion.p>
        </Card>
      </motion.div>

      {/* Current Player Stats */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5, type: "spring", stiffness: 200 }}
      >
        <Card className="bg-gradient-to-r from-purple-600 to-pink-600 border-purple-500 p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-purple-100 mb-1">Your Stats</p>
              <h3 className="text-2xl text-white">
                {currentPlayer.character?.name}
              </h3>
            </div>
            <div className="text-right">
              <motion.p 
                className="text-3xl text-white"
                key={currentPlayer.level}
                initial={{ scale: 1.5, rotate: 10 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.5, type: "spring" }}
              >
                Level {currentPlayer.level}
              </motion.p>
              <p className="text-sm text-purple-100">
                {currentPlayer.totalXp} Total XP
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-4">
            <motion.div 
              className="bg-white/10 rounded-lg p-3"
              whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.15)" }}
              transition={{ duration: 0.2 }}
            >
              <p className="text-xs text-purple-100 mb-1">Quests Completed</p>
              <p className="text-2xl text-white">
                {currentPlayer.completedQuests.length}
              </p>
            </motion.div>
            <motion.div 
              className="bg-white/10 rounded-lg p-3"
              whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.15)" }}
              transition={{ duration: 0.2 }}
            >
              <p className="text-xs text-purple-100 mb-1">Achievements</p>
              <p className="text-2xl text-white">
                {currentPlayer.achievements.length}
              </p>
            </motion.div>
          </div>
        </Card>
      </motion.div>

      {/* Top 10 Leaderboard */}
      <div className="space-y-3">
        {mockLeaderboard.map((entry, index) => (
          <motion.div
            key={entry.rank}
            initial={{ opacity: 0, x: -50, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ 
              delay: 0.3 + index * 0.05,
              duration: 0.4,
              type: "spring",
              stiffness: 200
            }}
            whileHover={{ 
              scale: 1.02,
              x: 5,
              transition: { duration: 0.2 }
            }}
          >
            <Card
              className="bg-slate-800/50 border-slate-700 backdrop-blur-sm hover:bg-slate-800/70 transition-colors"
            >
              <div className="p-4">
                <div className="flex items-center gap-4">
                  {/* Rank */}
                  <motion.div 
                    className="flex-shrink-0"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className={`w-12 h-12 rounded-full ${getRankColor(entry.rank)} flex items-center justify-center`}>
                      {entry.rank <= 3 ? (
                        <motion.div
                          animate={entry.rank === 1 ? { 
                            scale: [1, 1.2, 1],
                            rotate: [0, 10, -10, 0]
                          } : {}}
                          transition={entry.rank === 1 ? { 
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut"
                          } : {}}
                        >
                          {getRankIcon(entry.rank)}
                        </motion.div>
                      ) : (
                        <span className="text-white">#{entry.rank}</span>
                      )}
                    </div>
                  </motion.div>

                  {/* Player Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-white truncate">
                        {entry.name}
                      </h4>
                      <Badge variant="outline" className="text-xs">
                        {entry.character}
                      </Badge>
                    </div>
                    <div className="flex gap-4 text-sm text-slate-400">
                      <span>Level {entry.level}</span>
                      <span>•</span>
                      <span>{entry.questsCompleted} quests</span>
                    </div>
                  </div>

                  {/* XP */}
                  <div className="text-right">
                    <motion.p 
                      className="text-xl text-yellow-400"
                      whileHover={{ scale: 1.1 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      {entry.totalXp.toLocaleString()}
                    </motion.p>
                    <p className="text-xs text-slate-400">Total XP</p>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Encouragement message */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.5 }}
      >
        <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm p-6 mt-6 text-center">
          <p className="text-slate-300">
            Keep completing quests and leveling up to climb the leaderboard! 🚀
          </p>
        </Card>
      </motion.div>
    </div>
  );
}