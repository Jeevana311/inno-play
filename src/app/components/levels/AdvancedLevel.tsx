import { motion } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { User } from '../../types/user';
import { ArrowLeft, Trophy, Star, MessageSquare, Award } from 'lucide-react';

interface AdvancedLevelProps {
  user: User;
  onUpdateUser: (user: User) => void;
  onBack: () => void;
}

export function AdvancedLevel({ user, onUpdateUser, onBack }: AdvancedLevelProps) {
  const expertFeedback = [
    {
      id: 1,
      expert: 'Dr. Sarah Chen',
      role: 'Senior Software Engineer at Google',
      feedback: 'Your projects show excellent attention to detail and clean code practices. Consider diving deeper into performance optimization and scalability patterns.',
      rating: 5,
      date: '2024-12-15',
      avatar: '👩‍💻',
    },
    {
      id: 2,
      expert: 'Michael Rodriguez',
      role: 'Lead Designer at Apple',
      feedback: 'Great UI/UX sensibility! Your designs are user-centric and accessible. Next, focus on creating design systems and exploring advanced animations.',
      rating: 5,
      date: '2024-12-20',
      avatar: '🎨',
    },
    {
      id: 3,
      expert: 'James Wilson',
      role: 'CTO at Startup Inc.',
      feedback: 'Impressive problem-solving skills and project architecture. To level up further, explore microservices, CI/CD pipelines, and cloud infrastructure.',
      rating: 4,
      date: '2025-01-05',
      avatar: '🚀',
    },
  ];

  const nextSteps = [
    {
      title: 'Contribute to Open Source',
      description: 'Find projects on GitHub and make your first contribution',
      icon: '🌟',
      links: [
        { text: 'First Timers Only', url: 'https://www.firsttimersonly.com/' },
        { text: 'Good First Issues', url: 'https://goodfirstissue.dev/' },
      ],
    },
    {
      title: 'Build a Portfolio',
      description: 'Showcase your best projects and skills',
      icon: '💼',
      tips: [
        'Include 3-5 best projects',
        'Write detailed case studies',
        'Show your development process',
      ],
    },
    {
      title: 'Join Tech Communities',
      description: 'Connect with other developers and learn together',
      icon: '🤝',
      communities: [
        'Dev.to',
        'Stack Overflow',
        'Reddit r/programming',
        'Discord developer servers',
      ],
    },
    {
      title: 'Keep Learning',
      description: 'Continue expanding your skill set',
      icon: '📚',
      topics: [
        'Advanced algorithms',
        'System design',
        'Cloud computing (AWS/Azure/GCP)',
        'DevOps practices',
      ],
    },
  ];

  const handleRequestFeedback = () => {
    const updatedUser = { ...user };
    updatedUser.progress.advanced.feedbackReceived += 1;

    if (updatedUser.progress.advanced.feedbackReceived === 1) {
      updatedUser.progress.badges.push({
        id: Date.now().toString(),
        name: 'Expert Mentee',
        description: 'Received expert feedback',
        icon: '🎓',
        earnedAt: new Date().toISOString(),
      });
    }

    if (updatedUser.progress.advanced.feedbackReceived >= 3) {
      updatedUser.progress.advanced.completed = true;
      
      updatedUser.progress.certificates.push({
        id: Date.now().toString(),
        level: 'advanced',
        issuedAt: new Date().toISOString(),
      });

      updatedUser.progress.badges.push({
        id: Date.now().toString(),
        name: 'INNOVPLAY Master',
        description: 'Completed all levels!',
        icon: '🏆',
        earnedAt: new Date().toISOString(),
      });
    }

    onUpdateUser(updatedUser);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-pink-50 p-6">
      <div className="max-w-6xl mx-auto">
        <Button variant="ghost" onClick={onBack} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>

        <div className="flex items-center gap-4 mb-8">
          <div className="bg-gradient-to-br from-yellow-500 to-orange-600 w-16 h-16 rounded-xl flex items-center justify-center">
            <Trophy className="w-8 h-8 text-white" />
          </div>
          <div className="flex-1">
            <h1 className="text-3xl">🏆 Advanced Level</h1>
            <p className="text-muted-foreground">Receive expert feedback and refine your skills</p>
          </div>
        </div>

        {/* Congratulations Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-8"
        >
          <Card className="bg-gradient-to-br from-yellow-100 to-orange-100 border-yellow-300">
            <CardContent className="p-8 text-center">
              <div className="text-6xl mb-4">🎉</div>
              <h2 className="text-2xl mb-2">Congratulations on Reaching Advanced Level!</h2>
              <p className="text-muted-foreground mb-4">
                You've completed an incredible journey through Naive, Beginner, and Intermediate levels.
                Now it's time to get feedback from industry experts and continue your growth!
              </p>
              <div className="flex items-center justify-center gap-8 mt-6">
                <div className="text-center">
                  <div className="text-3xl mb-1">{user.progress.certificates.length}</div>
                  <div className="text-sm text-muted-foreground">Certificates</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl mb-1">{user.progress.badges.length}</div>
                  <div className="text-sm text-muted-foreground">Badges</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl mb-1">{user.streak}</div>
                  <div className="text-sm text-muted-foreground">Day Streak</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Expert Feedback Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl flex items-center gap-2">
              <MessageSquare className="w-6 h-6" />
              Expert Feedback
            </h2>
            <Button
              onClick={handleRequestFeedback}
              className="bg-gradient-to-r from-yellow-500 to-orange-600"
            >
              Request Feedback
            </Button>
          </div>

          <div className="grid gap-6">
            {expertFeedback.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card>
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className="text-4xl">{item.avatar}</div>
                      <div className="flex-1">
                        <CardTitle className="flex items-center justify-between">
                          <span>{item.expert}</span>
                          <div className="flex gap-1">
                            {Array.from({ length: item.rating }).map((_, i) => (
                              <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            ))}
                          </div>
                        </CardTitle>
                        <p className="text-sm text-muted-foreground">{item.role}</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{item.feedback}</p>
                    <p className="text-xs text-muted-foreground">Received on {item.date}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Next Steps */}
        <div>
          <h2 className="text-2xl mb-6 flex items-center gap-2">
            <Award className="w-6 h-6" />
            Your Path Forward
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {nextSteps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full">
                  <CardHeader>
                    <div className="text-4xl mb-3">{step.icon}</div>
                    <CardTitle>{step.title}</CardTitle>
                    <p className="text-sm text-muted-foreground">{step.description}</p>
                  </CardHeader>
                  <CardContent>
                    {step.links && (
                      <div className="space-y-2">
                        {step.links.map((link) => (
                          <a
                            key={link.text}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block text-sm text-blue-600 hover:underline"
                          >
                            → {link.text}
                          </a>
                        ))}
                      </div>
                    )}
                    {step.tips && (
                      <ul className="space-y-1 text-sm">
                        {step.tips.map((tip) => (
                          <li key={tip} className="flex items-start gap-2">
                            <span className="text-green-600">✓</span>
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {step.communities && (
                      <div className="flex flex-wrap gap-2">
                        {step.communities.map((community) => (
                          <span
                            key={community}
                            className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs"
                          >
                            {community}
                          </span>
                        ))}
                      </div>
                    )}
                    {step.topics && (
                      <ul className="space-y-1 text-sm">
                        {step.topics.map((topic) => (
                          <li key={topic} className="flex items-start gap-2">
                            <span className="text-blue-600">•</span>
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {user.progress.advanced.completed && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-8"
          >
            <Card className="bg-gradient-to-br from-purple-100 to-pink-100 border-purple-300">
              <CardContent className="p-8 text-center">
                <div className="text-6xl mb-4">🎊</div>
                <h2 className="text-3xl mb-2">You've Mastered INNOVPLAY!</h2>
                <p className="text-lg text-muted-foreground mb-4">
                  You've completed all levels and earned the title of INNOVPLAY Master!
                </p>
                <Button
                  onClick={onBack}
                  className="bg-gradient-to-r from-purple-600 to-pink-600"
                >
                  View Your Achievements
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}
