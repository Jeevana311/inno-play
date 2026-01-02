import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Rocket, Mail, Lock } from 'lucide-react';
import { User, SkillLevel } from '../types/user';

interface LoginPageProps {
  onLogin: (user: User) => void;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [skillLevel, setSkillLevel] = useState<SkillLevel>('naive');
  const [isSignup, setIsSignup] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newUser: User = {
      id: Date.now().toString(),
      email,
      name: name || email.split('@')[0],
      currentLevel: skillLevel,
      progress: {
        naive: {
          dti: 0,
          ppt: 0,
          googleAI: 0,
          frontendBackend: 0,
          completed: false,
        },
        beginner: {
          themesCompleted: [],
          problemsSolved: 0,
          completed: false,
        },
        intermediate: {
          projectsDeployed: 0,
          completed: false,
        },
        advanced: {
          feedbackReceived: 0,
          completed: false,
        },
        badges: [],
        certificates: [],
      },
      profile: {},
      streak: 1,
      lastActive: new Date().toISOString(),
    };

    onLogin(newUser);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="w-full max-w-md shadow-xl">
          <CardHeader className="text-center space-y-4">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="mx-auto bg-gradient-to-br from-purple-500 to-blue-600 w-16 h-16 rounded-full flex items-center justify-center"
            >
              <Rocket className="w-8 h-8 text-white" />
            </motion.div>
            <div>
              <CardTitle className="text-3xl bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                INNOVPLAY
              </CardTitle>
              <CardDescription className="mt-2">
                Your journey to mastery begins here
              </CardDescription>
            </div>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              {isSignup && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="space-y-2"
                >
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </motion.div>
              )}

              <div className="space-y-2">
                <Label htmlFor="password" className="flex items-center gap-2">
                  <Lock className="w-4 h-4" />
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              {isSignup && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="space-y-3"
                >
                  <Label>Select Your Current Skill Level</Label>
                  <RadioGroup value={skillLevel} onValueChange={(value) => setSkillLevel(value as SkillLevel)}>
                    <div className="flex items-center space-x-2 p-3 rounded-lg hover:bg-accent transition-colors">
                      <RadioGroupItem value="naive" id="naive" />
                      <Label htmlFor="naive" className="flex-1 cursor-pointer">
                        <div>Naive</div>
                        <div className="text-sm text-muted-foreground">Just starting out</div>
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2 p-3 rounded-lg hover:bg-accent transition-colors">
                      <RadioGroupItem value="beginner" id="beginner" />
                      <Label htmlFor="beginner" className="flex-1 cursor-pointer">
                        <div>Beginner</div>
                        <div className="text-sm text-muted-foreground">Some basic knowledge</div>
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2 p-3 rounded-lg hover:bg-accent transition-colors">
                      <RadioGroupItem value="intermediate" id="intermediate" />
                      <Label htmlFor="intermediate" className="flex-1 cursor-pointer">
                        <div>Intermediate</div>
                        <div className="text-sm text-muted-foreground">Comfortable with fundamentals</div>
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2 p-3 rounded-lg hover:bg-accent transition-colors">
                      <RadioGroupItem value="advanced" id="advanced" />
                      <Label htmlFor="advanced" className="flex-1 cursor-pointer">
                        <div>Advanced</div>
                        <div className="text-sm text-muted-foreground">Expert level skills</div>
                      </Label>
                    </div>
                  </RadioGroup>
                </motion.div>
              )}

              <Button type="submit" className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700">
                {isSignup ? 'Start Your Journey' : 'Login'}
              </Button>

              <div className="text-center">
                <button
                  type="button"
                  onClick={() => setIsSignup(!isSignup)}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {isSignup ? 'Already have an account? Login' : "Don't have an account? Sign up"}
                </button>
              </div>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
