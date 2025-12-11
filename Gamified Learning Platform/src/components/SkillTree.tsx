import { PlayerData } from '../App';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Lock, Unlock, Star } from 'lucide-react';
import { Progress } from './ui/progress';
import { motion } from 'motion/react';

interface Skill {
  id: string;
  name: string;
  description: string;
  maxLevel: number;
  requiredLevel: number;
  category: string;
}

const skills: Skill[] = [
  {
    id: 'core-fundamentals',
    name: 'Core Fundamentals',
    description: 'Master the basics: variables, loops, conditionals, and functions.',
    maxLevel: 5,
    requiredLevel: 1,
    category: 'Foundation'
  },
  {
    id: 'advanced-techniques',
    name: 'Advanced Techniques',
    description: 'Learn recursion, dynamic programming, and complex algorithms.',
    maxLevel: 5,
    requiredLevel: 3,
    category: 'Foundation'
  },
  {
    id: 'frameworks',
    name: 'Frameworks & Libraries',
    description: 'Explore popular frameworks and leverage powerful libraries.',
    maxLevel: 5,
    requiredLevel: 2,
    category: 'Development'
  },
  {
    id: 'security',
    name: 'Security Best Practices',
    description: 'Understand vulnerabilities and implement secure coding practices.',
    maxLevel: 5,
    requiredLevel: 3,
    category: 'Security'
  },
  {
    id: 'debugging',
    name: 'Debugging & Testing',
    description: 'Master debugging tools and write comprehensive tests.',
    maxLevel: 5,
    requiredLevel: 2,
    category: 'Development'
  },
  {
    id: 'optimization',
    name: 'Performance Optimization',
    description: 'Optimize code for speed, memory usage, and scalability.',
    maxLevel: 5,
    requiredLevel: 4,
    category: 'Advanced'
  }
];

interface SkillTreeProps {
  playerData: PlayerData;
  onSkillUpgrade: (skillId: string) => void;
}

export function SkillTree({ playerData, onSkillUpgrade }: SkillTreeProps) {
  const categories = ['Foundation', 'Development', 'Security', 'Advanced'];

  const canUpgrade = (skill: Skill) => {
    const currentLevel = playerData.skills[skill.id] || 0;
    return (
      playerData.level >= skill.requiredLevel &&
      currentLevel < skill.maxLevel &&
      playerData.totalXp >= (currentLevel + 1) * 50
    );
  };

  const isLocked = (skill: Skill) => {
    return playerData.level < skill.requiredLevel;
  };

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm p-6 mb-6">
          <motion.h2 
            className="text-2xl text-white mb-2"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            Skill Tree
          </motion.h2>
          <motion.p 
            className="text-slate-300"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            Upgrade your skills to become a more powerful coder. Each upgrade costs XP and has level requirements.
          </motion.p>
        </Card>
      </motion.div>

      {categories.map((category, categoryIndex) => {
        const categorySkills = skills.filter(s => s.category === category);
        
        return (
          <motion.div 
            key={category} 
            className="mb-8"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: categoryIndex * 0.1, duration: 0.5 }}
          >
            <motion.h3 
              className="text-xl text-purple-300 mb-4"
              whileHover={{ scale: 1.05, x: 10 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              {category}
            </motion.h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {categorySkills.map((skill, skillIndex) => {
                const currentLevel = playerData.skills[skill.id] || 0;
                const locked = isLocked(skill);
                const canUpgradeSkill = canUpgrade(skill);
                const progress = (currentLevel / skill.maxLevel) * 100;

                return (
                  <motion.div
                    key={skill.id}
                    initial={{ opacity: 0, y: 30, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ 
                      delay: categoryIndex * 0.1 + skillIndex * 0.05,
                      duration: 0.4
                    }}
                    whileHover={{ scale: locked ? 1 : 1.03 }}
                  >
                    <Card
                      className={`bg-slate-800/50 border-slate-700 backdrop-blur-sm ${
                        locked ? 'opacity-50' : ''
                      }`}
                    >
                      <div className="p-6">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h4 className="text-lg text-white mb-1">
                              {skill.name}
                            </h4>
                            <p className="text-xs text-slate-400">
                              Level {currentLevel} / {skill.maxLevel}
                            </p>
                          </div>
                          <motion.div
                            animate={locked ? {} : { 
                              rotate: [0, 10, -10, 0],
                              scale: [1, 1.1, 1]
                            }}
                            transition={locked ? {} : { 
                              duration: 2, 
                              repeat: Infinity,
                              ease: "easeInOut"
                            }}
                          >
                            {locked ? (
                              <Lock className="w-5 h-5 text-slate-500" />
                            ) : (
                              <Unlock className="w-5 h-5 text-green-400" />
                            )}
                          </motion.div>
                        </div>

                        <p className="text-sm text-slate-300 mb-4 min-h-[60px]">
                          {skill.description}
                        </p>

                        <div className="space-y-3">
                          <div>
                            <Progress value={progress} className="h-2 mb-2" />
                            <div className="flex justify-between text-xs text-slate-400">
                              <span>Progress</span>
                              <motion.span
                                key={currentLevel}
                                initial={{ scale: 1.5, color: "#a855f7" }}
                                animate={{ scale: 1, color: "#94a3b8" }}
                                transition={{ duration: 0.3 }}
                              >
                                {currentLevel}/{skill.maxLevel}
                              </motion.span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className="text-xs">
                              Requires Level {skill.requiredLevel}
                            </Badge>
                            {!locked && currentLevel < skill.maxLevel && (
                              <motion.div 
                                className="flex items-center gap-1 text-yellow-400 text-xs"
                                animate={{ rotate: [0, 360] }}
                                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                              >
                                <Star className="w-3 h-3" />
                                <span>{(currentLevel + 1) * 50} XP</span>
                              </motion.div>
                            )}
                          </div>

                          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                            <Button
                              onClick={() => onSkillUpgrade(skill.id)}
                              disabled={!canUpgradeSkill}
                              className="w-full bg-purple-600 hover:bg-purple-700 disabled:opacity-50"
                            >
                              {locked
                                ? 'Locked'
                                : currentLevel >= skill.maxLevel
                                ? 'Maxed Out'
                                : 'Upgrade'}
                            </Button>
                          </motion.div>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}