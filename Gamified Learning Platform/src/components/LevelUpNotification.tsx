import { motion, AnimatePresence } from 'motion/react';
import { Trophy, Star, Zap, ChevronUp } from 'lucide-react';
import { Card } from './ui/card';
import { useEffect, useState } from 'react';

interface LevelUpNotificationProps {
  level: number;
  onClose: () => void;
}

export function LevelUpNotification({ level, onClose }: LevelUpNotificationProps) {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(false);
      setTimeout(onClose, 500);
    }, 3000);

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
        >
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 180 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="pointer-events-auto"
          >
            <Card className="bg-gradient-to-br from-yellow-500/20 via-purple-500/20 to-blue-500/20 border-yellow-500/50 p-8 backdrop-blur-xl">
              <div className="text-center">
                <motion.div
                  animate={{ 
                    rotate: [0, 360],
                    scale: [1, 1.2, 1]
                  }}
                  transition={{ 
                    duration: 2, 
                    repeat: Infinity,
                    ease: "linear"
                  }}
                  className="inline-block mb-4"
                >
                  <Trophy className="w-16 h-16 text-yellow-400" />
                </motion.div>

                <motion.h2
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="text-4xl mb-2 text-white"
                >
                  Level Up!
                </motion.h2>

                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.4, type: "spring" }}
                  className="flex items-center justify-center gap-2 mb-4"
                >
                  <ChevronUp className="w-8 h-8 text-green-400" />
                  <span className="text-6xl text-yellow-400">{level}</span>
                </motion.div>

                <motion.p
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="text-slate-300"
                >
                  New challenges unlocked!
                </motion.p>

                <div className="flex justify-center gap-4 mt-6">
                  {[...Array(3)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ y: 0 }}
                      animate={{ 
                        y: [-10, 0],
                        opacity: [1, 0]
                      }}
                      transition={{ 
                        delay: i * 0.2,
                        duration: 1,
                        repeat: Infinity
                      }}
                    >
                      {i === 1 ? (
                        <Zap className="w-6 h-6 text-blue-400" />
                      ) : (
                        <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>
            </Card>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
