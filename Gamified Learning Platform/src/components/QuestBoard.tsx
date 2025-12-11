import { useState } from 'react';
import { PlayerData, Quest } from '../App';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Code, Shield, Sword, Star, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CodeChallenge } from './CodeChallenge';

interface QuestBoardProps {
  playerData: PlayerData;
  selectedRealm: string | null;
  onQuestComplete: (quest: Quest, score: number, timeTaken: number) => void;
}

const allQuests: Quest[] = [
  // Python Valley
  {
    id: 'py-1',
    title: 'List Mastery',
    description: 'Write a function that reverses a list without using built-in reverse methods.',
    difficulty: 'easy',
    xp: 50,
    realm: 'python-valley',
    completed: false,
    type: 'coding'
  },
  {
    id: 'py-2',
    title: 'Dictionary Detective',
    description: 'Create a function that finds the most frequent word in a text using dictionaries.',
    difficulty: 'medium',
    xp: 100,
    realm: 'python-valley',
    completed: false,
    type: 'coding'
  },
  {
    id: 'py-3',
    title: 'Web Scraper Challenge',
    description: 'Build a web scraper that extracts data from a simulated e-commerce site.',
    difficulty: 'hard',
    xp: 200,
    realm: 'python-valley',
    completed: false,
    type: 'project'
  },
  // JavaScript Jungle
  {
    id: 'js-1',
    title: 'DOM Manipulation',
    description: 'Create an interactive to-do list using vanilla JavaScript and DOM methods.',
    difficulty: 'easy',
    xp: 50,
    realm: 'javascript-jungle',
    completed: false,
    type: 'coding'
  },
  {
    id: 'js-2',
    title: 'Async Master',
    description: 'Implement a function that fetches data from multiple APIs concurrently.',
    difficulty: 'medium',
    xp: 100,
    realm: 'javascript-jungle',
    completed: false,
    type: 'coding'
  },
  {
    id: 'js-3',
    title: 'React Component Library',
    description: 'Build a reusable component library with at least 5 customizable components.',
    difficulty: 'hard',
    xp: 200,
    realm: 'javascript-jungle',
    completed: false,
    type: 'project'
  },
  // C++ Castle
  {
    id: 'cpp-1',
    title: 'Pointer Practice',
    description: 'Implement a linked list data structure using pointers and dynamic memory.',
    difficulty: 'medium',
    xp: 100,
    realm: 'cpp-castle',
    completed: false,
    type: 'coding'
  },
  {
    id: 'cpp-2',
    title: 'Class Constructor',
    description: 'Create a complex class hierarchy demonstrating inheritance and polymorphism.',
    difficulty: 'medium',
    xp: 100,
    realm: 'cpp-castle',
    completed: false,
    type: 'coding'
  },
  {
    id: 'cpp-3',
    title: 'Memory Manager',
    description: 'Build a custom memory pool allocator for improved performance.',
    difficulty: 'hard',
    xp: 250,
    realm: 'cpp-castle',
    completed: false,
    type: 'project'
  },
  // Hacker's Den
  {
    id: 'hack-1',
    title: 'SQL Injection Hunt',
    description: 'Identify and fix SQL injection vulnerabilities in a simulated web application.',
    difficulty: 'medium',
    xp: 120,
    realm: 'hackers-den',
    completed: false,
    type: 'hacking'
  },
  {
    id: 'hack-2',
    title: 'Password Cracker',
    description: 'Implement a password cracking tool using common attack methods (educational purposes).',
    difficulty: 'medium',
    xp: 120,
    realm: 'hackers-den',
    completed: false,
    type: 'hacking'
  },
  {
    id: 'hack-3',
    title: 'CTF Challenge',
    description: 'Complete a capture-the-flag challenge involving multiple security concepts.',
    difficulty: 'hard',
    xp: 250,
    realm: 'hackers-den',
    completed: false,
    type: 'hacking'
  }
];

const difficultyColors = {
  easy: 'bg-green-500/20 text-green-300 border-green-500/50',
  medium: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/50',
  hard: 'bg-red-500/20 text-red-300 border-red-500/50'
};

const typeIcons = {
  coding: Code,
  hacking: Shield,
  project: Sword
};

export function QuestBoard({ playerData, selectedRealm, onQuestComplete }: QuestBoardProps) {
  const [selectedQuest, setSelectedQuest] = useState<Quest | null>(null);

  const quests = selectedRealm
    ? allQuests.filter(q => q.realm === selectedRealm)
    : allQuests;

  const handleCompleteChallenge = (quest: Quest, score: number, timeTaken: number) => {
    onQuestComplete(quest, score, timeTaken);
    setSelectedQuest(null);
  };

  return (
    <>
      <motion.div 
        className="mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm p-6">
          <motion.h2 
            className="text-2xl text-white mb-2"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            Available Quests
          </motion.h2>
          <motion.p 
            className="text-slate-300"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            {selectedRealm 
              ? 'Complete challenges to earn XP and level up your skills.'
              : 'Select a realm from the World Map to see available quests, or browse all quests below.'}
          </motion.p>
        </Card>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <AnimatePresence mode="popLayout">
          {quests.map((quest, index) => {
            const isCompleted = playerData.completedQuests.includes(quest.id);
            const TypeIcon = typeIcons[quest.type];
            
            return (
              <motion.div
                key={quest.id}
                layout
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: -20 }}
                transition={{ 
                  delay: index * 0.05,
                  duration: 0.4,
                  layout: { duration: 0.3 }
                }}
                whileHover={{ 
                  scale: 1.05,
                  transition: { duration: 0.2 }
                }}
              >
                <Card
                  className={`bg-slate-800/50 border-slate-700 backdrop-blur-sm transition-all duration-300 h-full ${
                    isCompleted ? 'opacity-60' : ''
                  }`}
                >
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <motion.div
                        animate={isCompleted ? {} : { 
                          rotate: [0, 10, -10, 0],
                          scale: [1, 1.1, 1]
                        }}
                        transition={isCompleted ? {} : { 
                          duration: 2, 
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      >
                        <TypeIcon className={`w-6 h-6 ${isCompleted ? 'text-green-400' : 'text-purple-400'}`} />
                      </motion.div>
                      {isCompleted && (
                        <motion.div
                          initial={{ scale: 0, rotate: -180 }}
                          animate={{ scale: 1, rotate: 0 }}
                          transition={{ type: "spring", stiffness: 200 }}
                        >
                          <CheckCircle2 className="w-6 h-6 text-green-400" />
                        </motion.div>
                      )}
                    </div>

                    <h3 className="text-xl text-white mb-2">
                      {quest.title}
                    </h3>
                    
                    <p className="text-sm text-slate-300 mb-4 min-h-[60px]">
                      {quest.description}
                    </p>

                    <div className="flex items-center gap-2 mb-4">
                      <Badge className={difficultyColors[quest.difficulty]}>
                        {quest.difficulty}
                      </Badge>
                      <motion.div 
                        className="flex items-center gap-1 text-yellow-400"
                        whileHover={{ scale: 1.1 }}
                      >
                        <Star className="w-4 h-4" />
                        <span className="text-sm">{quest.xp} XP</span>
                      </motion.div>
                    </div>

                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Button
                        onClick={() => setSelectedQuest(quest)}
                        disabled={isCompleted}
                        className={`w-full ${isCompleted ? 'bg-green-600' : 'bg-purple-600 hover:bg-purple-700'}`}
                      >
                        {isCompleted ? 'Completed' : 'Start Quest'}
                      </Button>
                    </motion.div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {selectedQuest && (
          <CodeChallenge
            quest={selectedQuest}
            playerData={playerData}
            onClose={() => setSelectedQuest(null)}
            onComplete={handleCompleteChallenge}
          />
        )}
      </AnimatePresence>
    </>
  );
}