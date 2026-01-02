import { motion } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Rocket, Target, Trophy, Zap, Brain, Code } from 'lucide-react';

interface AboutPageProps {
  onContinue: () => void;
}

export function AboutPage({ onContinue }: AboutPageProps) {
  const features = [
    {
      icon: Target,
      title: 'Level-Based Learning',
      description: 'Progress through Naive, Beginner, Intermediate, and Advanced levels',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: Brain,
      title: 'Interactive Games',
      description: 'Learn through engaging, gamified experiences at every level',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: Code,
      title: 'Real Projects',
      description: 'Build actual projects and deploy them to showcase your skills',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: Trophy,
      title: 'Badges & Certificates',
      description: 'Earn recognition for your achievements and completed levels',
      color: 'from-yellow-500 to-yellow-600',
    },
    {
      icon: Zap,
      title: 'Streak System',
      description: 'Maintain your learning streak with daily engagement',
      color: 'from-red-500 to-red-600',
    },
    {
      icon: Rocket,
      title: 'AI Guidance',
      description: 'Get personalized hints and project recommendations',
      color: 'from-pink-500 to-pink-600',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 p-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="bg-gradient-to-br from-purple-500 to-blue-600 w-16 h-16 rounded-full flex items-center justify-center">
              <Rocket className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-5xl bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              INNOVPLAY
            </h1>
          </div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Transform your learning journey into an exciting adventure. Master skills through 
            interactive games, real projects, and AI-powered guidance.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className={`bg-gradient-to-br ${feature.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-center"
        >
          <Card className="max-w-3xl mx-auto bg-gradient-to-br from-purple-500/10 to-blue-500/10 border-purple-200">
            <CardContent className="p-8">
              <h2 className="text-2xl mb-4">Your Learning Path</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="p-4 bg-white rounded-lg shadow-sm">
                  <div className="text-2xl mb-2">🎯</div>
                  <div className="text-sm">Naive</div>
                  <div className="text-xs text-muted-foreground">Learn Fundamentals</div>
                </div>
                <div className="p-4 bg-white rounded-lg shadow-sm">
                  <div className="text-2xl mb-2">🚀</div>
                  <div className="text-sm">Beginner</div>
                  <div className="text-xs text-muted-foreground">Solve Problems</div>
                </div>
                <div className="p-4 bg-white rounded-lg shadow-sm">
                  <div className="text-2xl mb-2">💻</div>
                  <div className="text-sm">Intermediate</div>
                  <div className="text-xs text-muted-foreground">Build Projects</div>
                </div>
                <div className="p-4 bg-white rounded-lg shadow-sm">
                  <div className="text-2xl mb-2">🏆</div>
                  <div className="text-sm">Advanced</div>
                  <div className="text-xs text-muted-foreground">Expert Feedback</div>
                </div>
              </div>
              <Button 
                onClick={onContinue} 
                size="lg"
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
              >
                Start Learning Now
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
