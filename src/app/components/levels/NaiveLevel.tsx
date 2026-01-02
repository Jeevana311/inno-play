import { useState } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';
import { User } from '../../types/user';
import { Brain, FileText, Lightbulb, Code, ArrowLeft, CheckCircle } from 'lucide-react';
import { DTIGame } from './naive/DTIGame';
import { PPTLevel } from './naive/PPTLevel';
import { GoogleAILevel } from './naive/GoogleAILevel';
import { FrontendBackendLevel } from './naive/FrontendBackendLevel';
import { FeedbackForm } from '../FeedbackForm';

interface NaiveLevelProps {
  user: User;
  onUpdateUser: (user: User) => void;
  onBack: () => void;
}

type SubLevel = 'menu' | 'dti' | 'ppt' | 'googleai' | 'frontend' | 'feedback';

export function NaiveLevel({ user, onUpdateUser, onBack }: NaiveLevelProps) {
  const [currentSubLevel, setCurrentSubLevel] = useState<SubLevel>('menu');

  const subLevels = [
    {
      id: 'dti' as const,
      name: 'Design Thinking & Innovation',
      description: 'Learn the fundamentals of design thinking and innovative problem-solving',
      icon: Brain,
      color: 'from-purple-500 to-purple-600',
      progress: user.progress.naive.dti,
      emoji: '🧠',
    },
    {
      id: 'ppt' as const,
      name: 'Presentation Skills',
      description: 'Master creating compelling presentations and communicating ideas',
      icon: FileText,
      color: 'from-blue-500 to-blue-600',
      progress: user.progress.naive.ppt,
      emoji: '📊',
    },
    {
      id: 'googleai' as const,
      name: 'Google & AI Tools',
      description: 'Explore essential Google tools and AI assistants for productivity',
      icon: Lightbulb,
      color: 'from-green-500 to-green-600',
      progress: user.progress.naive.googleAI,
      emoji: '💡',
    },
    {
      id: 'frontend' as const,
      name: 'Frontend & Backend Basics',
      description: 'Introduction to web development - both frontend and backend',
      icon: Code,
      color: 'from-orange-500 to-orange-600',
      progress: user.progress.naive.frontendBackend,
      emoji: '💻',
    },
  ];

  const handleSubLevelComplete = (subLevelId: string, score: number) => {
    const updatedUser = { ...user };
    
    switch (subLevelId) {
      case 'dti':
        updatedUser.progress.naive.dti = Math.max(score, updatedUser.progress.naive.dti);
        break;
      case 'ppt':
        updatedUser.progress.naive.ppt = Math.max(score, updatedUser.progress.naive.ppt);
        break;
      case 'googleai':
        updatedUser.progress.naive.googleAI = Math.max(score, updatedUser.progress.naive.googleAI);
        break;
      case 'frontend':
        updatedUser.progress.naive.frontendBackend = Math.max(score, updatedUser.progress.naive.frontendBackend);
        break;
    }

    // Check if all sublevels are complete
    const allComplete = 
      updatedUser.progress.naive.dti === 100 &&
      updatedUser.progress.naive.ppt === 100 &&
      updatedUser.progress.naive.googleAI === 100 &&
      updatedUser.progress.naive.frontendBackend === 100;

    if (allComplete && !updatedUser.progress.naive.completed) {
      updatedUser.progress.naive.completed = true;
      updatedUser.currentLevel = 'beginner';
      
      // Award certificate and badge
      updatedUser.progress.certificates.push({
        id: Date.now().toString(),
        level: 'naive',
        issuedAt: new Date().toISOString(),
      });
      
      updatedUser.progress.badges.push({
        id: Date.now().toString(),
        name: 'Naive Master',
        description: 'Completed all Naive level challenges',
        icon: '🎯',
        earnedAt: new Date().toISOString(),
      });

      setCurrentSubLevel('feedback');
    } else {
      setCurrentSubLevel('menu');
    }

    onUpdateUser(updatedUser);
  };

  const renderSubLevel = () => {
    switch (currentSubLevel) {
      case 'dti':
        return (
          <DTIGame
            onComplete={(score) => handleSubLevelComplete('dti', score)}
            onBack={() => setCurrentSubLevel('menu')}
          />
        );
      case 'ppt':
        return (
          <PPTLevel
            onComplete={(score) => handleSubLevelComplete('ppt', score)}
            onBack={() => setCurrentSubLevel('menu')}
          />
        );
      case 'googleai':
        return (
          <GoogleAILevel
            onComplete={(score) => handleSubLevelComplete('googleai', score)}
            onBack={() => setCurrentSubLevel('menu')}
          />
        );
      case 'frontend':
        return (
          <FrontendBackendLevel
            onComplete={(score) => handleSubLevelComplete('frontend', score)}
            onBack={() => setCurrentSubLevel('menu')}
          />
        );
      case 'feedback':
        return (
          <FeedbackForm
            level="naive"
            onSubmit={() => {
              setCurrentSubLevel('menu');
              onBack();
            }}
            onSkip={() => {
              setCurrentSubLevel('menu');
              onBack();
            }}
          />
        );
      default:
        return null;
    }
  };

  if (currentSubLevel !== 'menu') {
    return renderSubLevel();
  }

  const overallProgress = (
    user.progress.naive.dti +
    user.progress.naive.ppt +
    user.progress.naive.googleAI +
    user.progress.naive.frontendBackend
  ) / 4;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <Button variant="ghost" onClick={onBack} className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
          
          <div className="flex items-center gap-4 mb-4">
            <div className="bg-gradient-to-br from-purple-500 to-purple-600 w-16 h-16 rounded-xl flex items-center justify-center">
              <Brain className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1">
              <h1 className="text-3xl">🎯 Naive Level</h1>
              <p className="text-muted-foreground">Master the fundamentals through 4 engaging challenges</p>
            </div>
          </div>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm">Overall Progress</span>
                <span className="text-sm">{Math.round(overallProgress)}%</span>
              </div>
              <Progress value={overallProgress} className="h-3" />
            </CardContent>
          </Card>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {subLevels.map((level, index) => {
            const Icon = level.icon;
            const isComplete = level.progress === 100;

            return (
              <motion.div
                key={level.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="hover:shadow-lg transition-shadow h-full">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`bg-gradient-to-br ${level.color} w-14 h-14 rounded-xl flex items-center justify-center`}>
                          <Icon className="w-7 h-7 text-white" />
                        </div>
                        <div>
                          <CardTitle className="flex items-center gap-2">
                            {level.emoji} {level.name}
                            {isComplete && (
                              <CheckCircle className="w-5 h-5 text-green-500" />
                            )}
                          </CardTitle>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{level.description}</p>
                    
                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-muted-foreground">Progress</span>
                        <span className="text-sm">{level.progress}%</span>
                      </div>
                      <Progress value={level.progress} className="h-2" />
                    </div>

                    <Button
                      onClick={() => setCurrentSubLevel(level.id)}
                      className={`w-full bg-gradient-to-r ${level.color}`}
                    >
                      {isComplete ? 'Replay' : 'Start Challenge'}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {user.progress.naive.completed && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-8"
          >
            <Card className="bg-gradient-to-br from-green-50 to-blue-50 border-green-200">
              <CardContent className="p-6 text-center">
                <div className="text-6xl mb-4">🎉</div>
                <h3 className="text-2xl mb-2">Congratulations!</h3>
                <p className="text-muted-foreground mb-4">
                  You've completed the Naive level! You're now ready for Beginner challenges.
                </p>
                <Button
                  onClick={onBack}
                  className="bg-gradient-to-r from-green-500 to-blue-500"
                >
                  Continue to Next Level
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}
