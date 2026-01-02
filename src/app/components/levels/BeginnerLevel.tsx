import { useState } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { User } from '../../types/user';
import { ArrowLeft, Rocket, Lightbulb, CheckCircle } from 'lucide-react';
import { FeedbackForm } from '../FeedbackForm';

interface BeginnerLevelProps {
  user: User;
  onUpdateUser: (user: User) => void;
  onBack: () => void;
}

export function BeginnerLevel({ user, onUpdateUser, onBack }: BeginnerLevelProps) {
  const [selectedTheme, setSelectedTheme] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  const themes = [
    {
      id: 'health',
      name: 'Health & Wellness',
      icon: '🏥',
      color: 'from-green-500 to-green-600',
      problems: [
        'Design a fitness tracking app for busy professionals',
        'Create a mental health support platform',
        'Build a nutrition planning tool for families',
      ],
    },
    {
      id: 'education',
      name: 'Education & Learning',
      icon: '📚',
      color: 'from-blue-500 to-blue-600',
      problems: [
        'Develop an interactive learning platform for kids',
        'Create a skill-sharing community',
        'Build a homework help system',
      ],
    },
    {
      id: 'environment',
      name: 'Environment & Sustainability',
      icon: '🌱',
      color: 'from-green-600 to-teal-600',
      problems: [
        'Design a carbon footprint tracker',
        'Create a community recycling initiative',
        'Build a sustainable shopping guide',
      ],
    },
    {
      id: 'business',
      name: 'Business & Productivity',
      icon: '💼',
      color: 'from-purple-500 to-purple-600',
      problems: [
        'Create a time management tool for entrepreneurs',
        'Build a local business discovery platform',
        'Design a freelancer collaboration system',
      ],
    },
    {
      id: 'social',
      name: 'Social Impact',
      icon: '🤝',
      color: 'from-pink-500 to-rose-600',
      problems: [
        'Design a volunteer matching platform',
        'Create a community support network',
        'Build a donation tracking system',
      ],
    },
    {
      id: 'entertainment',
      name: 'Entertainment & Media',
      icon: '🎬',
      color: 'from-orange-500 to-red-600',
      problems: [
        'Create a content discovery platform',
        'Build a creative collaboration tool',
        'Design a virtual event planning system',
      ],
    },
  ];

  const handleProblemSolve = (themeId: string, problemIndex: number) => {
    const updatedUser = { ...user };
    const themeKey = `${themeId}-${problemIndex}`;
    
    if (!updatedUser.progress.beginner.themesCompleted.includes(themeKey)) {
      updatedUser.progress.beginner.themesCompleted.push(themeKey);
      updatedUser.progress.beginner.problemsSolved += 1;

      // Add badge for solving problems
      if (updatedUser.progress.beginner.problemsSolved === 1) {
        updatedUser.progress.badges.push({
          id: Date.now().toString(),
          name: 'Problem Solver',
          description: 'Solved your first problem',
          icon: '🎯',
          earnedAt: new Date().toISOString(),
        });
      }

      // Complete level after solving 5 problems
      if (updatedUser.progress.beginner.problemsSolved >= 5) {
        updatedUser.progress.beginner.completed = true;
        updatedUser.currentLevel = 'intermediate';
        
        updatedUser.progress.certificates.push({
          id: Date.now().toString(),
          level: 'beginner',
          issuedAt: new Date().toISOString(),
        });

        updatedUser.progress.badges.push({
          id: Date.now().toString(),
          name: 'Beginner Graduate',
          description: 'Completed Beginner level',
          icon: '🚀',
          earnedAt: new Date().toISOString(),
        });

        setShowFeedback(true);
      }
    }

    onUpdateUser(updatedUser);
  };

  if (showFeedback) {
    return (
      <FeedbackForm
        level="beginner"
        onSubmit={() => {
          setShowFeedback(false);
          onBack();
        }}
        onSkip={() => {
          setShowFeedback(false);
          onBack();
        }}
      />
    );
  }

  const selectedThemeData = selectedTheme ? themes.find(t => t.id === selectedTheme) : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-6">
      <div className="max-w-6xl mx-auto">
        <Button variant="ghost" onClick={() => selectedTheme ? setSelectedTheme(null) : onBack()} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back {selectedTheme ? 'to Themes' : 'to Dashboard'}
        </Button>

        <div className="flex items-center gap-4 mb-6">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 w-16 h-16 rounded-xl flex items-center justify-center">
            <Rocket className="w-8 h-8 text-white" />
          </div>
          <div className="flex-1">
            <h1 className="text-3xl">🚀 Beginner Level</h1>
            <p className="text-muted-foreground">Solve themed problems and build ideas</p>
          </div>
          <Card className="px-6 py-3">
            <div className="text-center">
              <div className="text-2xl">{user.progress.beginner.problemsSolved}</div>
              <div className="text-xs text-muted-foreground">Problems Solved</div>
            </div>
          </Card>
        </div>

        {!selectedTheme ? (
          <>
            <Card className="mb-8">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <Lightbulb className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="mb-2">How It Works</h3>
                    <p className="text-sm text-muted-foreground">
                      Choose a theme that interests you, select a problem statement, and develop a solution. 
                      Complete 5 problems to graduate to the Intermediate level!
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {themes.map((theme, index) => {
                const solvedInTheme = user.progress.beginner.themesCompleted.filter(
                  t => t.startsWith(theme.id)
                ).length;

                return (
                  <motion.div
                    key={theme.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="hover:shadow-lg transition-shadow h-full">
                      <CardHeader>
                        <div className={`bg-gradient-to-br ${theme.color} w-14 h-14 rounded-xl flex items-center justify-center text-3xl mb-4`}>
                          {theme.icon}
                        </div>
                        <CardTitle className="flex items-center justify-between">
                          <span>{theme.name}</span>
                          {solvedInTheme > 0 && (
                            <Badge variant="secondary">{solvedInTheme}/3</Badge>
                          )}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground mb-4">
                          {theme.problems.length} problem statements available
                        </p>
                        <Button
                          onClick={() => setSelectedTheme(theme.id)}
                          className={`w-full bg-gradient-to-r ${theme.color}`}
                        >
                          Explore Problems
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </>
        ) : (
          selectedThemeData && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <Card className="mb-6">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className={`bg-gradient-to-br ${selectedThemeData.color} w-16 h-16 rounded-xl flex items-center justify-center text-3xl`}>
                      {selectedThemeData.icon}
                    </div>
                    <div>
                      <CardTitle>{selectedThemeData.name}</CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">
                        Choose a problem to solve
                      </p>
                    </div>
                  </div>
                </CardHeader>
              </Card>

              <div className="space-y-4">
                {selectedThemeData.problems.map((problem, index) => {
                  const problemKey = `${selectedThemeData.id}-${index}`;
                  const isSolved = user.progress.beginner.themesCompleted.includes(problemKey);

                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card>
                        <CardContent className="p-6">
                          <div className="flex items-start gap-4">
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-3">
                                <div className="bg-gradient-to-r from-purple-100 to-blue-100 w-10 h-10 rounded-full flex items-center justify-center">
                                  {index + 1}
                                </div>
                                <h4>{problem}</h4>
                                {isSolved && (
                                  <CheckCircle className="w-5 h-5 text-green-500" />
                                )}
                              </div>
                              <div className="space-y-2 text-sm text-muted-foreground mb-4">
                                <p>📝 Steps to complete:</p>
                                <ul className="list-disc list-inside ml-4 space-y-1">
                                  <li>Research the problem and understand user needs</li>
                                  <li>Brainstorm potential solutions</li>
                                  <li>Create a project outline or wireframe</li>
                                  <li>Plan the implementation approach</li>
                                </ul>
                              </div>
                              <Button
                                onClick={() => handleProblemSolve(selectedThemeData.id, index)}
                                className={`bg-gradient-to-r ${selectedThemeData.color}`}
                                disabled={isSolved}
                              >
                                {isSolved ? 'Completed ✓' : 'Mark as Solved'}
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )
        )}

        {user.progress.beginner.problemsSolved >= 5 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-8"
          >
            <Card className="bg-gradient-to-br from-green-50 to-blue-50 border-green-200">
              <CardContent className="p-6 text-center">
                <div className="text-6xl mb-4">🎉</div>
                <h3 className="text-2xl mb-2">Level Complete!</h3>
                <p className="text-muted-foreground">
                  You're ready for the Intermediate level!
                </p>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}
