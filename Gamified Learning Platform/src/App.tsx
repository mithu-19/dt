import { useState } from 'react';
import { CharacterSelection } from './components/CharacterSelection';
import { GameDashboard } from './components/GameDashboard';
import { LevelUpNotification } from './components/LevelUpNotification';
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner';

export interface Character {
  id: string;
  name: string;
  title: string;
  description: string;
  language: string;
  color: string;
  icon: string;
}

export interface Quest {
  id: string;
  title: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
  xp: number;
  realm: string;
  completed: boolean;
  type: 'coding' | 'hacking' | 'project';
}

export interface PlayerData {
  character: Character | null;
  level: number;
  xp: number;
  totalXp: number;
  completedQuests: string[];
  achievements: string[];
  skills: Record<string, number>;
  bestScores: Record<string, number>;
  fastestTimes: Record<string, number>;
}

export default function App() {
  const [playerData, setPlayerData] = useState<PlayerData>({
    character: null,
    level: 1,
    xp: 0,
    totalXp: 0,
    completedQuests: [],
    achievements: [],
    skills: {},
    bestScores: {},
    fastestTimes: {}
  });
  const [showLevelUp, setShowLevelUp] = useState(false);
  const [newLevel, setNewLevel] = useState(1);

  const handleCharacterSelect = (character: Character) => {
    setPlayerData(prev => ({
      ...prev,
      character,
      skills: {
        'core-fundamentals': 0,
        'advanced-techniques': 0,
        'frameworks': 0,
        'security': 0,
        'debugging': 0,
        'optimization': 0
      }
    }));
  };

  const handleQuestComplete = (quest: Quest, score: number, timeTaken: number) => {
    setPlayerData(prev => {
      // Use the score from the challenge instead of fixed XP
      const newXp = prev.xp + score;
      const newTotalXp = prev.totalXp + score;
      const xpForNextLevel = prev.level * 100;
      
      let newLevel = prev.level;
      let remainingXp = newXp;
      let leveledUp = false;
      
      if (newXp >= xpForNextLevel) {
        newLevel += 1;
        remainingXp = newXp - xpForNextLevel;
        leveledUp = true;
      }

      // Show level up notification
      if (leveledUp) {
        setNewLevel(newLevel);
        setShowLevelUp(true);
      }

      const newCompletedQuests = [...prev.completedQuests, quest.id];
      const newAchievements = [...prev.achievements];

      // Update best scores and fastest times
      const newBestScores = { ...prev.bestScores };
      const newFastestTimes = { ...prev.fastestTimes };
      
      const isNewRecord = !newBestScores[quest.id] || score > newBestScores[quest.id];
      
      if (!newBestScores[quest.id] || score > newBestScores[quest.id]) {
        newBestScores[quest.id] = score;
        if (isNewRecord && newBestScores[quest.id]) {
          toast.success('🏆 New High Score!', {
            description: `You beat your previous best on ${quest.title}!`
          });
        }
      }
      
      if (!newFastestTimes[quest.id] || timeTaken < newFastestTimes[quest.id]) {
        newFastestTimes[quest.id] = timeTaken;
      }

      // Check for achievements
      if (newCompletedQuests.length === 1 && !newAchievements.includes('first-quest')) {
        newAchievements.push('first-quest');
        toast.success('🎯 Achievement Unlocked!', {
          description: 'First Quest Complete'
        });
      }
      if (newCompletedQuests.length === 10 && !newAchievements.includes('quest-master')) {
        newAchievements.push('quest-master');
        toast.success('🎯 Achievement Unlocked!', {
          description: 'Quest Master - Completed 10 quests!'
        });
      }
      if (newLevel === 5 && !newAchievements.includes('level-5')) {
        newAchievements.push('level-5');
        toast.success('🎯 Achievement Unlocked!', {
          description: 'Reached Level 5!'
        });
      }
      if (score >= 1000 && !newAchievements.includes('high-scorer')) {
        newAchievements.push('high-scorer');
        toast.success('🎯 Achievement Unlocked!', {
          description: 'High Scorer - Earned 1000+ points in a single quest!'
        });
      }
      if (timeTaken < 60 && !newAchievements.includes('speed-demon')) {
        newAchievements.push('speed-demon');
        toast.success('🎯 Achievement Unlocked!', {
          description: 'Speed Demon - Completed in under 60 seconds!'
        });
      }

      return {
        ...prev,
        xp: remainingXp,
        totalXp: newTotalXp,
        level: newLevel,
        completedQuests: newCompletedQuests,
        achievements: newAchievements,
        bestScores: newBestScores,
        fastestTimes: newFastestTimes
      };
    });
  };

  const handleSkillUpgrade = (skillId: string) => {
    setPlayerData(prev => ({
      ...prev,
      skills: {
        ...prev.skills,
        [skillId]: (prev.skills[skillId] || 0) + 1
      }
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {!playerData.character ? (
        <CharacterSelection onSelectCharacter={handleCharacterSelect} />
      ) : (
        <GameDashboard 
          playerData={playerData}
          onQuestComplete={handleQuestComplete}
          onSkillUpgrade={handleSkillUpgrade}
        />
      )}
      
      {showLevelUp && (
        <LevelUpNotification 
          level={newLevel}
          onClose={() => setShowLevelUp(false)}
        />
      )}
      
      <Toaster position="top-right" richColors />
    </div>
  );
}