import { PlayerData } from '../App';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Trophy, Star, Target, Zap, Award, Crown, Flame, Shield } from 'lucide-react';
import { motion } from 'motion/react';

interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  requirement: string;
}

const allAchievements: Achievement[] = [
  {
    id: 'first-quest',
    name: 'First Steps',
    description: 'Complete your first quest',
    icon: 'star',
    color: 'from-blue-500 to-cyan-500',
    requirement: 'Complete 1 quest'
  },
  {
    id: 'quest-master',
    name: 'Quest Master',
    description: 'Complete 10 quests',
    icon: 'trophy',
    color: 'from-yellow-500 to-orange-500',
    requirement: 'Complete 10 quests'
  },
  {
    id: 'level-5',
    name: 'Rising Star',
    description: 'Reach level 5',
    icon: 'flame',
    color: 'from-orange-500 to-red-500',
    requirement: 'Reach level 5'
  },
  {
    id: 'level-10',
    name: 'Expert Coder',
    description: 'Reach level 10',
    icon: 'crown',
    color: 'from-purple-500 to-pink-500',
    requirement: 'Reach level 10'
  },
  {
    id: 'python-master',
    name: 'Python Master',
    description: 'Complete all Python Valley quests',
    icon: 'shield',
    color: 'from-blue-400 to-cyan-400',
    requirement: 'Complete all Python Valley quests'
  },
  {
    id: 'javascript-ninja',
    name: 'JavaScript Ninja',
    description: 'Complete all JavaScript Jungle quests',
    icon: 'zap',
    color: 'from-yellow-400 to-orange-400',
    requirement: 'Complete all JavaScript Jungle quests'
  },
  {
    id: 'cpp-warrior',
    name: 'C++ Warrior',
    description: 'Complete all C++ Castle quests',
    icon: 'award',
    color: 'from-purple-400 to-pink-400',
    requirement: 'Complete all C++ Castle quests'
  },
  {
    id: 'security-expert',
    name: 'Security Expert',
    description: "Complete all Hacker's Den quests",
    icon: 'target',
    color: 'from-green-400 to-emerald-400',
    requirement: "Complete all Hacker's Den quests"
  }
];

const getIcon = (iconName: string) => {
  switch (iconName) {
    case 'trophy':
      return Trophy;
    case 'star':
      return Star;
    case 'target':
      return Target;
    case 'zap':
      return Zap;
    case 'award':
      return Award;
    case 'crown':
      return Crown;
    case 'flame':
      return Flame;
    case 'shield':
      return Shield;
    default:
      return Trophy;
  }
};

interface AchievementsProps {
  playerData: PlayerData;
}

export function Achievements({ playerData }: AchievementsProps) {
  const unlockedAchievements = allAchievements.filter(a => 
    playerData.achievements.includes(a.id)
  );
  
  const lockedAchievements = allAchievements.filter(a => 
    !playerData.achievements.includes(a.id)
  );

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <motion.h2 
                className="text-2xl text-white mb-2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
              >
                Achievements
              </motion.h2>
              <motion.p 
                className="text-slate-300"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
              >
                Unlock achievements by completing quests and reaching milestones.
              </motion.p>
            </div>
            <motion.div 
              className="text-right"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
            >
              <motion.p 
                className="text-3xl text-white"
                key={unlockedAchievements.length}
                initial={{ scale: 1.5, color: "#fbbf24" }}
                animate={{ scale: 1, color: "#ffffff" }}
                transition={{ duration: 0.5 }}
              >
                {unlockedAchievements.length}/{allAchievements.length}
              </motion.p>
              <p className="text-sm text-slate-400">Unlocked</p>
            </motion.div>
          </div>
        </Card>
      </motion.div>

      {unlockedAchievements.length > 0 && (
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <motion.h3 
            className="text-xl text-green-400 mb-4"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            Unlocked ({unlockedAchievements.length})
          </motion.h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {unlockedAchievements.map((achievement, index) => {
              const Icon = getIcon(achievement.icon);
              
              return (
                <motion.div
                  key={achievement.id}
                  initial={{ opacity: 0, y: 30, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ 
                    delay: 0.5 + index * 0.05,
                    duration: 0.4,
                    type: "spring",
                    stiffness: 200
                  }}
                  whileHover={{ 
                    scale: 1.05,
                    rotate: [0, -2, 2, 0],
                    transition: { duration: 0.3 }
                  }}
                >
                  <Card
                    className="bg-slate-800/50 border-slate-700 backdrop-blur-sm overflow-hidden"
                  >
                    <motion.div 
                      className={`h-24 bg-gradient-to-br ${achievement.color} relative`}
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="absolute inset-0 flex items-center justify-center">
                        <motion.div
                          animate={{ 
                            rotate: [0, 10, -10, 0],
                            scale: [1, 1.1, 1]
                          }}
                          transition={{ 
                            duration: 2, 
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                        >
                          <Icon className="w-12 h-12 text-white" />
                        </motion.div>
                      </div>
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ delay: 0.5 + index * 0.05 + 0.2, type: "spring" }}
                      >
                        <Badge className="absolute top-2 right-2 bg-green-500 text-white border-0">
                          Unlocked
                        </Badge>
                      </motion.div>
                    </motion.div>
                    <div className="p-4">
                      <h4 className="text-white mb-1">
                        {achievement.name}
                      </h4>
                      <p className="text-xs text-slate-300 mb-2">
                        {achievement.description}
                      </p>
                      <p className="text-xs text-slate-500">
                        {achievement.requirement}
                      </p>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      )}

      {lockedAchievements.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <motion.h3 
            className="text-xl text-slate-400 mb-4"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            Locked ({lockedAchievements.length})
          </motion.h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {lockedAchievements.map((achievement, index) => {
              const Icon = getIcon(achievement.icon);
              
              return (
                <motion.div
                  key={achievement.id}
                  initial={{ opacity: 0, y: 30, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ 
                    delay: 0.7 + index * 0.03,
                    duration: 0.4
                  }}
                  whileHover={{ scale: 1.02 }}
                >
                  <Card
                    className="bg-slate-800/50 border-slate-700 backdrop-blur-sm overflow-hidden opacity-60"
                  >
                    <div className="h-24 bg-gradient-to-br from-slate-700 to-slate-800 relative">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Icon className="w-12 h-12 text-slate-500" />
                      </div>
                      <Badge className="absolute top-2 right-2 bg-slate-600 text-slate-300 border-0">
                        Locked
                      </Badge>
                    </div>
                    <div className="p-4">
                      <h4 className="text-slate-400 mb-1">
                        {achievement.name}
                      </h4>
                      <p className="text-xs text-slate-500 mb-2">
                        {achievement.description}
                      </p>
                      <p className="text-xs text-slate-600">
                        {achievement.requirement}
                      </p>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      )}
    </div>
  );
}