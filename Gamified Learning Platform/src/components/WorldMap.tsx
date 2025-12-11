import { Character } from '../App';
import { Card } from './ui/card';
import { Code, Globe, Cpu, Lock } from 'lucide-react';
import { motion } from 'motion/react';

interface Realm {
  id: string;
  name: string;
  description: string;
  color: string;
  icon: string;
  focus: string[];
}

const realms: Realm[] = [
  {
    id: 'python-valley',
    name: 'Python Valley',
    description: 'Master data structures, algorithms, and web development',
    color: 'from-blue-500 to-cyan-500',
    icon: 'code',
    focus: ['Data Structures', 'Algorithms', 'Web Development', 'Automation']
  },
  {
    id: 'javascript-jungle',
    name: 'JavaScript Jungle',
    description: 'Conquer front-end development and modern frameworks',
    color: 'from-yellow-500 to-orange-500',
    icon: 'globe',
    focus: ['DOM Manipulation', 'React', 'Node.js', 'Async Programming']
  },
  {
    id: 'cpp-castle',
    name: 'C++ Castle',
    description: 'Explore memory management and system-level programming',
    color: 'from-purple-500 to-pink-500',
    icon: 'cpu',
    focus: ['Memory Management', 'OOP', 'Systems Programming', 'Performance']
  },
  {
    id: 'hackers-den',
    name: "Hacker's Den",
    description: 'Learn ethical hacking and cybersecurity principles',
    color: 'from-green-500 to-emerald-600',
    icon: 'lock',
    focus: ['Penetration Testing', 'Network Security', 'Cryptography', 'CTF']
  }
];

const getIcon = (iconName: string) => {
  switch (iconName) {
    case 'globe':
      return Globe;
    case 'cpu':
      return Cpu;
    case 'lock':
      return Lock;
    default:
      return Code;
  }
};

interface WorldMapProps {
  character: Character;
  onRealmSelect: (realmId: string) => void;
  selectedRealm: string | null;
}

export function WorldMap({ character, onRealmSelect, selectedRealm }: WorldMapProps) {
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
            Welcome, {character.name}!
          </motion.h2>
          <motion.p 
            className="text-slate-300"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            Choose a realm to begin your adventure. Each realm offers unique challenges and opportunities to level up your skills.
          </motion.p>
        </Card>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {realms.map((realm, index) => {
          const Icon = getIcon(realm.icon);
          const isSelected = selectedRealm === realm.id;
          
          return (
            <motion.div
              key={realm.id}
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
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
                className={`bg-slate-800/50 border-2 backdrop-blur-sm cursor-pointer transition-all duration-300 ${
                  isSelected ? 'border-purple-500 ring-2 ring-purple-500/50' : 'border-slate-700'
                }`}
                onClick={() => onRealmSelect(realm.id)}
              >
                <motion.div 
                  className={`h-40 bg-gradient-to-br ${realm.color} relative overflow-hidden`}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <motion.div 
                    className="absolute inset-0 flex items-center justify-center"
                    animate={{ 
                      rotate: [0, 5, -5, 0],
                      scale: [1, 1.05, 1]
                    }}
                    transition={{ 
                      duration: 4, 
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    <Icon className="w-24 h-24 text-white opacity-20" />
                  </motion.div>
                  <motion.div 
                    className="absolute top-4 left-4"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </motion.div>
                  {isSelected && (
                    <motion.div 
                      className="absolute top-4 right-4 bg-white text-purple-600 px-3 py-1 rounded-full text-xs"
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", stiffness: 200 }}
                    >
                      Selected
                    </motion.div>
                  )}
                </motion.div>
                
                <div className="p-6">
                  <h3 className="text-2xl text-white mb-2">
                    {realm.name}
                  </h3>
                  <p className="text-slate-300 mb-4">
                    {realm.description}
                  </p>
                  <div className="space-y-2">
                    <p className="text-sm text-purple-300">Focus Areas:</p>
                    <div className="flex flex-wrap gap-2">
                      {realm.focus.map((area, areaIndex) => (
                        <motion.span
                          key={area}
                          className="px-3 py-1 bg-slate-700 rounded-full text-xs text-slate-200"
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ 
                            delay: index * 0.1 + areaIndex * 0.05,
                            duration: 0.3
                          }}
                          whileHover={{ scale: 1.1, backgroundColor: "rgb(71, 85, 105)" }}
                        >
                          {area}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}