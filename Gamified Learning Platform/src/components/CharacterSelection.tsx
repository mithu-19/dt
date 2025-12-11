import { Character } from '../App';
import { Code2, Zap, Shield, Bug } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { motion } from 'motion/react';

interface CharacterSelectionProps {
  onSelectCharacter: (character: Character) => void;
}

const characters: Character[] = [
  {
    id: 'python-paladin',
    name: 'Python Paladin',
    title: 'Master of Versatility',
    description: 'Wields the power of Python for data manipulation, web development, and automation. Excels in rapid prototyping and clean, readable code.',
    language: 'Python',
    color: 'from-blue-500 to-yellow-500',
    icon: 'shield'
  },
  {
    id: 'javascript-ninja',
    name: 'JavaScript Ninja',
    title: 'Frontend Warrior',
    description: 'Commands the DOM with precision and grace. Masters modern frameworks and creates dynamic, responsive web experiences.',
    language: 'JavaScript',
    color: 'from-yellow-400 to-orange-500',
    icon: 'zap'
  },
  {
    id: 'cpp-warrior',
    name: 'C++ Warrior',
    title: 'System Level Champion',
    description: 'Controls memory and performance with unmatched skill. Builds high-performance applications and system-level software.',
    language: 'C++',
    color: 'from-purple-500 to-pink-500',
    icon: 'code'
  },
  {
    id: 'hacker-rogue',
    name: 'Hacker Rogue',
    title: 'Security Expert',
    description: 'Uncovers vulnerabilities and strengthens defenses. Master of ethical hacking, penetration testing, and cybersecurity.',
    language: 'Multiple',
    color: 'from-green-500 to-emerald-600',
    icon: 'bug'
  }
];

const getIcon = (iconName: string) => {
  switch (iconName) {
    case 'shield':
      return Shield;
    case 'zap':
      return Zap;
    case 'bug':
      return Bug;
    default:
      return Code2;
  }
};

export function CharacterSelection({ onSelectCharacter }: CharacterSelectionProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8">
      <div className="max-w-7xl w-full">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.h1 
            className="text-6xl mb-4 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
            animate={{ 
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
            transition={{ 
              duration: 5, 
              repeat: Infinity, 
              ease: "linear" 
            }}
            style={{ backgroundSize: "200% 200%" }}
          >
            CodeQuest: The Cyber Adventure
          </motion.h1>
          <motion.p 
            className="text-xl text-purple-200"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Choose your character and begin your journey to mastery
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {characters.map((character, index) => {
            const Icon = getIcon(character.icon);
            return (
              <motion.div
                key={character.id}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ 
                  delay: index * 0.1,
                  duration: 0.5,
                  ease: "easeOut"
                }}
                whileHover={{ 
                  scale: 1.05,
                  transition: { duration: 0.2 }
                }}
              >
                <Card 
                  className="bg-slate-800/50 border-slate-700 backdrop-blur-sm overflow-hidden h-full"
                >
                  <motion.div 
                    className={`h-32 bg-gradient-to-br ${character.color} relative`}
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
                          duration: 3, 
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      >
                        <Icon className="w-16 h-16 text-white opacity-90" />
                      </motion.div>
                    </div>
                  </motion.div>
                  
                  <div className="p-6">
                    <h3 className="text-2xl mb-1 text-white">
                      {character.name}
                    </h3>
                    <p className="text-sm text-purple-300 mb-3">
                      {character.title}
                    </p>
                    <p className="text-sm text-slate-300 mb-4 min-h-[80px]">
                      {character.description}
                    </p>
                    <div className="mb-4">
                      <span className="inline-block px-3 py-1 bg-slate-700 rounded-full text-xs text-purple-200">
                        {character.language}
                      </span>
                    </div>
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button 
                        onClick={() => onSelectCharacter(character)}
                        className={`w-full bg-gradient-to-r ${character.color} hover:opacity-90 text-white`}
                      >
                        Select Character
                      </Button>
                    </motion.div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}