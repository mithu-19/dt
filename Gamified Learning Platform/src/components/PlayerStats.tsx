import { PlayerData } from '../App';
import { Card } from './ui/card';
import { Trophy, Star, Target, Award } from 'lucide-react';
import { Progress } from './ui/progress';
import { motion } from 'motion/react';

interface PlayerStatsProps {
  playerData: PlayerData;
}

export function PlayerStats({ playerData }: PlayerStatsProps) {
  const xpForNextLevel = playerData.level * 100;
  const xpProgress = (playerData.xp / xpForNextLevel) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Character info */}
          <motion.div 
            className="flex items-center gap-4"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            <motion.div 
              className={`w-16 h-16 rounded-full bg-gradient-to-br ${playerData.character?.color} flex items-center justify-center`}
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <span className="text-2xl">
                {playerData.character?.name.charAt(0)}
              </span>
            </motion.div>
            <div>
              <h2 className="text-xl text-white">
                {playerData.character?.name}
              </h2>
              <p className="text-sm text-purple-300">
                Level {playerData.level}
              </p>
            </div>
          </motion.div>

          {/* XP Progress */}
          <motion.div 
            className="flex flex-col justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <div className="flex items-center gap-2 mb-2">
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              >
                <Star className="w-5 h-5 text-yellow-400" />
              </motion.div>
              <span className="text-sm text-slate-300">
                {playerData.xp} / {xpForNextLevel} XP
              </span>
            </div>
            <Progress value={xpProgress} className="h-2" />
          </motion.div>

          {/* Quests completed */}
          <motion.div 
            className="flex items-center gap-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            whileHover={{ scale: 1.05 }}
          >
            <motion.div 
              className="w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center"
              whileHover={{ rotate: [0, -10, 10, 0] }}
              transition={{ duration: 0.5 }}
            >
              <Target className="w-6 h-6 text-blue-400" />
            </motion.div>
            <div>
              <motion.p 
                className="text-2xl text-white"
                key={playerData.completedQuests.length}
                initial={{ scale: 1.5, color: "#fbbf24" }}
                animate={{ scale: 1, color: "#ffffff" }}
                transition={{ duration: 0.3 }}
              >
                {playerData.completedQuests.length}
              </motion.p>
              <p className="text-sm text-slate-400">Quests Completed</p>
            </div>
          </motion.div>

          {/* Achievements */}
          <motion.div 
            className="flex items-center gap-3"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            whileHover={{ scale: 1.05 }}
          >
            <motion.div 
              className="w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center"
              whileHover={{ rotate: [0, -10, 10, 0] }}
              transition={{ duration: 0.5 }}
            >
              <Award className="w-6 h-6 text-purple-400" />
            </motion.div>
            <div>
              <motion.p 
                className="text-2xl text-white"
                key={playerData.achievements.length}
                initial={{ scale: 1.5, color: "#a855f7" }}
                animate={{ scale: 1, color: "#ffffff" }}
                transition={{ duration: 0.3 }}
              >
                {playerData.achievements.length}
              </motion.p>
              <p className="text-sm text-slate-400">Achievements</p>
            </div>
          </motion.div>
        </div>
      </Card>
    </motion.div>
  );
}