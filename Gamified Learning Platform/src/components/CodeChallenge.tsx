import { useState, useEffect } from 'react';
import { PlayerData, Quest } from '../App';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card } from './ui/card';
import { Progress } from './ui/progress';
import { Textarea } from './ui/textarea';
import { 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Flame, 
  Trophy, 
  Zap,
  Target,
  AlertCircle,
  ChevronRight,
  Star,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner@2.0.3';
import { executeJavaScript, executePython, executeAsyncJavaScript, deepEqual } from '../utils/codeExecutor';
import { CodeMentor } from './CodeMentor';
import { challengeDatabase, ChallengeData as DBChallengeData } from '../data/challengeDatabase';

interface CodeChallengeProps {
  quest: Quest;
  playerData: PlayerData;
  onClose: () => void;
  onComplete: (quest: Quest, score: number, timeTaken: number) => void;
}

interface TestCase {
  input: any;
  expected: any;
  description: string;
}

interface ChallengeData {
  id: string;
  instructions: string;
  testCases: TestCase[];
  starterCode: string;
  hints: string[];
  validator: (code: string) => { passed: boolean; results: TestResult[] };
  nextLevelUnlockScore: number;
  timeLimit: number; // in seconds
}

interface TestResult {
  description: string;
  passed: boolean;
  input?: any;
  expected?: any;
  actual?: any;
  error?: string;
}

// Convert challenge database array to object keyed by ID
const challenges: Record<string, ChallengeData> = challengeDatabase.reduce((acc, challenge) => {
  acc[challenge.id] = challenge as any;
  return acc;
}, {} as Record<string, ChallengeData>);

export function CodeChallenge({ quest, playerData, onClose, onComplete }: CodeChallengeProps) {
  const challenge = challenges[quest.id];
  const [code, setCode] = useState(challenge?.starterCode || '');
  const [timeLeft, setTimeLeft] = useState(challenge?.timeLimit || 180);
  const [isRunning, setIsRunning] = useState(false);
  const [results, setResults] = useState<TestResult[] | null>(null);
  const [showHints, setShowHints] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [streak, setStreak] = useState(0);
  const [score, setScore] = useState(0);
  const [isPassed, setIsPassed] = useState(false);
  const [canAdvance, setCanAdvance] = useState(false);
  const [showMentor, setShowMentor] = useState(false);

  // Timer
  useEffect(() => {
    if (timeLeft > 0 && !isPassed) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [timeLeft, isPassed]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const calculateScore = (timeTaken: number, attemptsCount: number, passedAll: boolean) => {
    if (!passedAll) return 0;
    
    const baseScore = quest.xp;
    const timeBonus = Math.floor((timeLeft / (challenge?.timeLimit || 180)) * 200);
    const attemptPenalty = Math.max(0, (attemptsCount - 1) * 50);
    const streakBonus = Math.min(streak * 100, 500);
    
    return Math.max(0, baseScore + timeBonus + streakBonus - attemptPenalty);
  };

  const handleRunCode = () => {
    if (!challenge) return;
    
    setIsRunning(true);
    setAttempts(attempts + 1);
    
    // Simulate processing time
    setTimeout(() => {
      const validation = challenge.validator(code);
      setResults(validation.results);
      setIsPassed(validation.passed);
      
      if (validation.passed) {
        const timeTaken = (challenge.timeLimit || 180) - timeLeft;
        const finalScore = calculateScore(timeTaken, attempts + 1, true);
        setScore(finalScore);
        setStreak(streak + 1);
        setCanAdvance(finalScore >= (challenge.nextLevelUnlockScore || 800));
      } else {
        setStreak(0);
        setCanAdvance(false);
      }
      
      setIsRunning(false);
    }, 1000);
  };

  const handleComplete = () => {
    const timeTaken = (challenge?.timeLimit || 180) - timeLeft;
    onComplete(quest, score, timeTaken);
    onClose();
  };

  if (!challenge) {
    return (
      <Dialog open={true} onOpenChange={onClose}>
        <DialogContent className="bg-slate-800 border-slate-700 text-white">
          <DialogHeader>
            <DialogTitle>Challenge Not Found</DialogTitle>
            <DialogDescription>
              This challenge is not yet implemented.
            </DialogDescription>
          </DialogHeader>
          <Button onClick={onClose}>Close</Button>
        </DialogContent>
      </Dialog>
    );
  }

  const timeProgress = (timeLeft / (challenge.timeLimit || 180)) * 100;
  const isLowTime = timeProgress < 25;

  // Get solution from database challenge
  const dbChallenge = challengeDatabase.find((c: any) => c.id === quest.id);
  const solution = dbChallenge?.solution || '// Solution not available';
  const hints = dbChallenge?.hints || challenge.hints;

  return (
    <>
      <Dialog open={true} onOpenChange={onClose}>
        <DialogContent className="bg-slate-900 border-slate-700 text-white max-w-6xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <DialogTitle className="text-2xl flex items-center gap-3">
                  <motion.span
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    {quest.title}
                  </motion.span>
                  <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/50">
                    {quest.difficulty}
                  </Badge>
                </DialogTitle>
                <DialogDescription className="text-slate-300 mt-2">
                  {quest.description}
                </DialogDescription>
              </div>
            </div>

            {/* Stats Bar */}
            <motion.div 
              className="flex items-center gap-4 mt-4 flex-wrap"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className={`bg-slate-800/50 border-slate-700 px-3 py-2 flex items-center gap-2 ${isLowTime ? 'border-red-500' : ''}`}>
                <motion.div
                  animate={isLowTime ? { scale: [1, 1.2, 1] } : {}}
                  transition={{ duration: 0.5, repeat: Infinity }}
                >
                  <Clock className={`w-4 h-4 ${isLowTime ? 'text-red-400' : 'text-blue-400'}`} />
                </motion.div>
                <span className={`text-sm ${isLowTime ? 'text-red-400' : ''}`}>
                  {formatTime(timeLeft)}
                </span>
              </Card>

              <Card className="bg-slate-800/50 border-slate-700 px-3 py-2 flex items-center gap-2">
                <Target className="w-4 h-4 text-yellow-400" />
                <span className="text-sm">Attempts: {attempts}</span>
              </Card>

              {streak > 0 && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring" }}
                >
                  <Card className="bg-gradient-to-r from-orange-500/20 to-red-500/20 border-orange-500/50 px-3 py-2 flex items-center gap-2">
                    <motion.div
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 0.5, repeat: Infinity }}
                    >
                      <Flame className="w-4 h-4 text-orange-400" />
                    </motion.div>
                    <span className="text-sm text-orange-400">Streak: {streak}</span>
                  </Card>
                </motion.div>
              )}

              {score > 0 && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring" }}
                >
                  <Card className="bg-green-500/20 border-green-500/50 px-3 py-2 flex items-center gap-2">
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    <span className="text-sm text-green-400">Score: {score}</span>
                  </Card>
                </motion.div>
              )}
            </motion.div>
          </DialogHeader>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
            {/* Left Panel - Instructions & Test Cases */}
            <div className="space-y-4">
              <Card className="bg-slate-800/50 border-slate-700 p-4">
                <h3 className="text-lg mb-3 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-yellow-400" />
                  Challenge
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  {challenge.instructions}
                </p>
              </Card>

              {/* Hints */}
              <Card className="bg-slate-800/50 border-slate-700 p-4">
                <button
                  onClick={() => setShowHints(!showHints)}
                  className="w-full flex items-center justify-between text-sm"
                >
                  <span className="flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-purple-400" />
                    <span>Hints ({hints.length})</span>
                  </span>
                  <motion.div
                    animate={{ rotate: showHints ? 90 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </motion.div>
                </button>
                
                <AnimatePresence>
                  {showHints && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="mt-3 space-y-2 overflow-hidden"
                    >
                      {hints.map((hint, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ x: -20, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ delay: idx * 0.1 }}
                          className="text-sm text-slate-400 flex items-start gap-2"
                        >
                          <span className="text-purple-400 mt-0.5">•</span>
                          <span>{hint}</span>
                        </motion.div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </Card>

              {/* Test Results */}
              {results && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <Card className="bg-slate-800/50 border-slate-700 p-4">
                    <h3 className="text-lg mb-3 flex items-center gap-2">
                      {isPassed ? (
                        <>
                          <CheckCircle2 className="w-5 h-5 text-green-400" />
                          <span className="text-green-400">All Tests Passed!</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-5 h-5 text-red-400" />
                          <span className="text-red-400">Some Tests Failed</span>
                        </>
                      )}
                    </h3>
                    
                    <div className="space-y-2">
                      {results.map((result, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.05 }}
                          className={`p-3 rounded-lg border ${
                            result.passed
                              ? 'bg-green-500/10 border-green-500/30'
                              : 'bg-red-500/10 border-red-500/30'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-sm flex-1">{result.description}</span>
                            {result.passed ? (
                              <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0" />
                            ) : (
                              <XCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
                            )}
                          </div>
                          
                          {!result.passed && (
                            <div className="mt-2 text-xs space-y-1">
                              {result.input !== undefined && (
                                <div className="text-slate-400">
                                  Input: <code className="text-purple-300">{JSON.stringify(result.input)}</code>
                                </div>
                              )}
                              {result.expected !== undefined && (
                                <div className="text-slate-400">
                                  Expected: <code className="text-green-300">{JSON.stringify(result.expected)}</code>
                                </div>
                              )}
                              {result.actual !== undefined && (
                                <div className="text-slate-400">
                                  Got: <code className="text-red-300">{JSON.stringify(result.actual)}</code>
                                </div>
                              )}
                              {result.error && (
                                <div className="text-red-400">
                                  Error: {result.error}
                                </div>
                              )}
                            </div>
                          )}
                        </motion.div>
                      ))}
                    </div>

                    {isPassed && canAdvance && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 }}
                        className="mt-4 p-4 bg-gradient-to-r from-green-500/20 to-blue-500/20 border border-green-500/50 rounded-lg"
                      >
                        <div className="flex items-center gap-3">
                          <Trophy className="w-6 h-6 text-yellow-400" />
                          <div>
                            <p className="text-green-400">Excellent work! Next level unlocked!</p>
                            <p className="text-xs text-slate-400 mt-1">
                              Score: {score} / {challenge.nextLevelUnlockScore} required
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {isPassed && !canAdvance && (
                      <div className="mt-4 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
                        <div className="flex items-center gap-3">
                          <AlertCircle className="w-5 h-5 text-yellow-400" />
                          <div>
                            <p className="text-yellow-400 text-sm">Challenge completed, but score too low for next level</p>
                            <p className="text-xs text-slate-400 mt-1">
                              Score: {score} / {challenge.nextLevelUnlockScore} required
                            </p>
                            <p className="text-xs text-slate-400">Try again with less attempts and faster time!</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </Card>
                </motion.div>
              )}
            </div>

            {/* Right Panel - Code Editor */}
            <div className="space-y-4">
              <Card className="bg-slate-800/50 border-slate-700 p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg">Your Solution</h3>
                  <div className="flex items-center gap-2">
                    <Progress value={timeProgress} className="w-24 h-2" />
                  </div>
                </div>
                
                <Textarea
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className="min-h-[400px] font-mono text-sm bg-slate-900 border-slate-700 text-white resize-none"
                  placeholder="// Write your code here..."
                  disabled={isPassed}
                />
              </Card>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <motion.div 
                  className="flex-1"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button
                    onClick={handleRunCode}
                    disabled={isRunning || !code.trim() || timeLeft === 0 || isPassed}
                    className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                  >
                    {isRunning ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      >
                        <Zap className="w-4 h-4 mr-2" />
                      </motion.div>
                    ) : (
                      <Zap className="w-4 h-4 mr-2" />
                    )}
                    {isRunning ? 'Running Tests...' : 'Run Tests'}
                  </Button>
                </motion.div>

                {isPassed && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring" }}
                    className="flex-1"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button
                      onClick={handleComplete}
                      className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                    >
                      <Trophy className="w-4 h-4 mr-2" />
                      Complete Quest
                    </Button>
                  </motion.div>
                )}

                <Button
                  onClick={onClose}
                  variant="outline"
                  className="border-slate-700"
                >
                  {isPassed ? 'Close' : 'Exit'}
                </Button>
              </div>

              {/* Help Button */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button
                  onClick={() => setShowMentor(true)}
                  disabled={isPassed}
                  className="w-full bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-700 hover:to-orange-700"
                  variant="outline"
                >
                  <Sparkles className="w-4 h-4 mr-2" />
                  Need Help? Ask CodeMentor
                </Button>
              </motion.div>

              {timeLeft === 0 && !isPassed && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <Card className="bg-red-500/20 border-red-500/50 p-4">
                    <div className="flex items-center gap-3">
                      <Clock className="w-5 h-5 text-red-400" />
                      <div>
                        <p className="text-red-400">Time's up!</p>
                        <p className="text-xs text-slate-400 mt-1">
                          You can still complete the challenge, but you won't earn bonus points.
                        </p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* CodeMentor Modal */}
      <AnimatePresence>
        {showMentor && (
          <CodeMentor
            solution={solution}
            hints={hints}
            onClose={() => setShowMentor(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}