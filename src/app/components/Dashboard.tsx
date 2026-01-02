import { motion } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { User, SkillLevel } from '../types/user';
import { 
  Trophy, Medal, Star, Zap, Target, Rocket, 
  Brain, Code, Lightbulb, Award, LogOut 
} from 'lucide-react';

interface DashboardProps {
  user: User;
  onSelectLevel: (level: SkillLevel) => void;
  onViewProfile: () => void;
  onViewSubmissions: () => void;
  onLogout: () => void;
}

export function Dashboard({ user, onSelectLevel, onViewProfile, onLogout }: DashboardProps) {
  const getLevelProgress = (level: SkillLevel): number => {
    switch (level) {
      case 'naive':
        const naiveAvg = (
          user.progress.naive.dti +
          user.progress.naive.ppt +
          user.progress.naive.googleAI +
          user.progress.naive.frontendBackend
        ) / 4;
        return naiveAvg;
      case 'beginner':
        return user.progress.beginner.problemsSolved * 10;
      case 'intermediate':
        return user.progress.intermediate.projectsDeployed * 33;
      case 'advanced':
        return user.progress.advanced.feedbackReceived * 25;
      default:
        return 0;
    }
  };

  const isLevelUnlocked = (level: SkillLevel): boolean => {
    switch (level) {
      case 'naive':
        return true;
      case 'beginner':
        return user.progress.naive.completed || user.currentLevel !== 'naive';
      case 'intermediate':
        return user.progress.beginner.completed || ['intermediate', 'advanced'].includes(user.currentLevel);
      case 'advanced':
        return user.progress.intermediate.completed || user.currentLevel === 'advanced';
      default:
        return false;
    }
  };

  const levels = [
    {
      id: 'naive' as SkillLevel,
      name: 'Naive',
      description: 'Learn fundamentals through DTI, PPT, AI Tools, and Frontend/Backend basics',
      icon: Target,
      color: 'from-purple-500 to-purple-600',
      emoji: '🎯',
    },
    {
      id: 'beginner' as SkillLevel,
      name: 'Beginner',
      description: 'Solve themed problem statements and generate ideas based on your interests',
      icon: Rocket,
      color: 'from-blue-500 to-blue-600',
      emoji: '🚀',
    },
    {
      id: 'intermediate' as SkillLevel,
      name: 'Intermediate',
      description: 'Build and deploy real projects to GitHub and other platforms',
      icon: Code,
      color: 'from-green-500 to-green-600',
      emoji: '💻',
    },
    {
      id: 'advanced' as SkillLevel,
      name: 'Advanced',
      description: 'Receive expert feedback and refine your skills to mastery',
      icon: Trophy,
      color: 'from-yellow-500 to-yellow-600',
      emoji: '🏆',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="bg-gradient-to-br from-purple-500 to-blue-600 w-12 h-12 rounded-full flex items-center justify-center">
                <Rocket className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                  INNOVPLAY
                </h1>
                <p className="text-sm text-muted-foreground">Welcome back, {user.name}!</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-100 to-yellow-100 rounded-full">
                <Zap className="w-5 h-5 text-orange-600" />
                <span className="font-semibold text-orange-600">{user.streak} Day Streak</span>
              </div>
              <Button variant="outline" onClick={onViewProfile}>
                <Award className="w-4 h-4 mr-2" />
                Profile
              </Button>
              <Button variant="outline" onClick={() => onViewSubmissions()}>
                Submissions
              </Button>
              <Button variant="ghost" onClick={onLogout}>
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center">
                    <Target className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Current Level</p>
                    <p className="text-xl capitalize">{user.currentLevel}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center">
                    <Medal className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Badges Earned</p>
                    <p className="text-xl">{user.progress.badges.length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center">
                    <Trophy className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Certificates</p>
                    <p className="text-xl">{user.progress.certificates.length}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="bg-orange-100 w-12 h-12 rounded-lg flex items-center justify-center">
                    <Zap className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Streak</p>
                    <p className="text-xl">{user.streak} Days</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Learning Levels */}
        <div>
          <h2 className="text-2xl mb-6">Your Learning Journey</h2>
          <div className="grid gap-6">
            {levels.map((level, index) => {
              const progress = getLevelProgress(level.id);
              const unlocked = isLevelUnlocked(level.id);
              const Icon = level.icon;

              return (
                <motion.div
                  key={level.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className={`${unlocked ? 'hover:shadow-lg transition-shadow' : 'opacity-60'}`}>
                    <CardContent className="p-6">
                      <div className="flex items-start gap-6">
                        <div className={`bg-gradient-to-br ${level.color} w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0`}>
                          <Icon className="w-8 h-8 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-xl">{level.emoji} {level.name}</h3>
                            {user.currentLevel === level.id && (
                              <Badge className="bg-blue-100 text-blue-700">Current</Badge>
                            )}
                            {!unlocked && (
                              <Badge variant="secondary">🔒 Locked</Badge>
                            )}
                          </div>
                          <p className="text-muted-foreground mb-4">{level.description}</p>
                          <div className="flex items-center gap-4">
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-2">
                                <span className="text-sm text-muted-foreground">Progress</span>
                                <span className="text-sm">{Math.round(progress)}%</span>
                              </div>
                              <Progress value={progress} className="h-2" />
                            </div>
                            <Button
                              onClick={() => onSelectLevel(level.id)}
                              disabled={!unlocked}
                              className={unlocked ? `bg-gradient-to-r ${level.color}` : ''}
                            >
                              {unlocked ? 'Continue' : 'Locked'}
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Recent Badges */}
        {user.progress.badges.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-8"
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-yellow-500" />
                  Recent Achievements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-3">
                  {user.progress.badges.slice(0, 5).map((badge) => (
                    <div
                      key={badge.id}
                      className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-yellow-100 to-orange-100 rounded-full"
                    >
                      <span>{badge.icon}</span>
                      <span className="text-sm">{badge.name}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}
