import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  Sparkles, 
  Code, 
  Lightbulb, 
  Eye, 
  EyeOff,
  MessageCircle,
  X,
  Copy,
  Check
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface CodeMentorProps {
  solution: string;
  hints: string[];
  onClose: () => void;
}

export function CodeMentor({ solution, hints, onClose }: CodeMentorProps) {
  const [showSolution, setShowSolution] = useState(false);
  const [currentHintIndex, setCurrentHintIndex] = useState(0);
  const [copiedSolution, setCopiedSolution] = useState(false);
  const [mentorMessage, setMentorMessage] = useState("Hi there! I'm CodeMentor, your friendly coding assistant. How can I help you today?");

  const handleShowNextHint = () => {
    if (currentHintIndex < hints.length - 1) {
      setCurrentHintIndex(currentHintIndex + 1);
      setMentorMessage(`Here's another hint to help you out!`);
    } else {
      setMentorMessage("Those are all the hints I have! Want to see the solution?");
    }
  };

  const handleRevealSolution = () => {
    setShowSolution(true);
    setMentorMessage("Here's the complete solution! Study it carefully and try to understand each part.");
    toast.info('💡 Solution Revealed', {
      description: 'Learn from this and try the next challenge!'
    });
  };

  const handleCopySolution = () => {
    navigator.clipboard.writeText(solution);
    setCopiedSolution(true);
    toast.success('✅ Solution Copied!');
    setTimeout(() => setCopiedSolution(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto"
      >
        <Card className="bg-gradient-to-br from-purple-900/90 via-slate-900/90 to-blue-900/90 border-purple-500/50 backdrop-blur-xl">
          {/* Header */}
          <div className="p-6 border-b border-purple-500/30">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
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
                  className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center"
                >
                  <Sparkles className="w-6 h-6 text-white" />
                </motion.div>
                <div>
                  <h2 className="text-2xl text-white flex items-center gap-2">
                    CodeMentor
                    <Badge className="bg-yellow-500/20 text-yellow-300 border-yellow-500/50">
                      AI Assistant
                    </Badge>
                  </h2>
                  <p className="text-sm text-slate-300">Your personal coding guide</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={onClose}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Mentor Message */}
          <div className="p-6 border-b border-purple-500/30">
            <motion.div
              key={mentorMessage}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-4"
            >
              <div className="flex items-start gap-3">
                <MessageCircle className="w-5 h-5 text-purple-400 mt-0.5 flex-shrink-0" />
                <p className="text-slate-200 leading-relaxed">{mentorMessage}</p>
              </div>
            </motion.div>
          </div>

          {/* Hints Section */}
          <div className="p-6 border-b border-purple-500/30">
            <h3 className="text-lg text-white mb-4 flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-yellow-400" />
              Hints
            </h3>
            
            <div className="space-y-3">
              {hints.slice(0, currentHintIndex + 1).map((hint, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-3"
                >
                  <div className="flex items-start gap-2">
                    <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/50 flex-shrink-0">
                      Hint {index + 1}
                    </Badge>
                    <p className="text-slate-300 text-sm">{hint}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {currentHintIndex < hints.length - 1 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-4"
              >
                <Button
                  onClick={handleShowNextHint}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                >
                  <Lightbulb className="w-4 h-4 mr-2" />
                  Show Next Hint ({currentHintIndex + 1}/{hints.length})
                </Button>
              </motion.div>
            )}
          </div>

          {/* Solution Section */}
          <div className="p-6">
            <h3 className="text-lg text-white mb-4 flex items-center gap-2">
              <Code className="w-5 h-5 text-green-400" />
              Complete Solution
            </h3>

            {!showSolution ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-4"
              >
                <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <EyeOff className="w-5 h-5 text-yellow-400 mt-0.5 flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-yellow-200 mb-2">
                        The solution is hidden to encourage learning.
                      </p>
                      <p className="text-xs text-slate-400">
                        Try using the hints first! If you're really stuck, you can reveal the complete solution.
                      </p>
                    </div>
                  </div>
                </div>

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button
                    onClick={handleRevealSolution}
                    className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    Reveal Complete Solution
                  </Button>
                </motion.div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-green-400 text-sm">Solution Code</span>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={handleCopySolution}
                      className="text-green-400 hover:text-green-300"
                    >
                      {copiedSolution ? (
                        <>
                          <Check className="w-4 h-4 mr-1" />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 mr-1" />
                          Copy
                        </>
                      )}
                    </Button>
                  </div>
                  <pre className="bg-slate-900/50 rounded p-4 overflow-x-auto">
                    <code className="text-sm text-slate-200 font-mono whitespace-pre">
                      {solution}
                    </code>
                  </pre>
                </div>

                <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <Sparkles className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-blue-200 mb-2">
                        Study this solution carefully!
                      </p>
                      <ul className="text-xs text-slate-400 space-y-1">
                        <li>• Understand why each line of code is necessary</li>
                        <li>• Try to recreate it from memory</li>
                        <li>• Apply these concepts to the next challenge</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-purple-500/30 bg-purple-500/5">
            <div className="flex items-center justify-between">
              <p className="text-xs text-slate-400">
                Remember: Learning from mistakes makes you a better coder!
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={onClose}
                className="border-purple-500/50 text-purple-300"
              >
                Close
              </Button>
            </div>
          </div>
        </Card>
      </motion.div>
    </motion.div>
  );
}
