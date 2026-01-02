import { useState } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { User } from '../../types/user';
import { ArrowLeft, Code, ExternalLink, CheckCircle, Github } from 'lucide-react';
import { toast } from 'sonner';
import { FeedbackForm } from '../FeedbackForm';

interface IntermediateLevelProps {
  user: User;
  onUpdateUser: (user: User) => void;
  onBack: () => void;
}

export function IntermediateLevel({ user, onUpdateUser, onBack }: IntermediateLevelProps) {
  const [projectTitle, setProjectTitle] = useState('');
  const [projectDescription, setProjectDescription] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [deployUrl, setDeployUrl] = useState('');
  const [showFeedback, setShowFeedback] = useState(false);

  const deploymentPlatforms = [
    {
      name: 'GitHub Pages',
      url: 'https://pages.github.com',
      description: 'Free static site hosting',
      icon: '📄',
      bestFor: 'Static websites, portfolios',
    },
    {
      name: 'Vercel',
      url: 'https://vercel.com',
      description: 'Deploy web apps instantly',
      icon: '▲',
      bestFor: 'Next.js, React apps',
    },
    {
      name: 'Netlify',
      url: 'https://netlify.com',
      description: 'Modern web development platform',
      icon: '🔷',
      bestFor: 'JAMstack sites, forms',
    },
    {
      name: 'Heroku',
      url: 'https://heroku.com',
      description: 'Cloud application platform',
      icon: '☁️',
      bestFor: 'Full-stack apps, APIs',
    },
  ];

  const steps = [
    {
      title: 'Version Control',
      description: 'Learn Git and GitHub basics',
      tasks: [
        'Create a GitHub account',
        'Initialize a Git repository',
        'Commit your code changes',
        'Push to GitHub',
      ],
    },
    {
      title: 'Deployment',
      description: 'Deploy your project to the web',
      tasks: [
        'Choose a hosting platform',
        'Connect your GitHub repository',
        'Configure deployment settings',
        'Deploy and test your live site',
      ],
    },
    {
      title: 'Documentation',
      description: 'Document your project',
      tasks: [
        'Write a clear README file',
        'Add installation instructions',
        'Include screenshots or demos',
        'Describe features and technologies used',
      ],
    },
  ];

  const handleSubmit = () => {
    if (!projectTitle || !projectDescription) {
      toast.error('Please fill in all required fields');
      return;
    }

    const updatedUser = { ...user };
    updatedUser.progress.intermediate.projectsDeployed += 1;

    if (!updatedUser.profile.github && githubUrl) {
      updatedUser.profile.github = githubUrl;
    }

    // Complete level after 3 projects
    if (updatedUser.progress.intermediate.projectsDeployed >= 3) {
      updatedUser.progress.intermediate.completed = true;
      updatedUser.currentLevel = 'advanced';

      updatedUser.progress.certificates.push({
        id: Date.now().toString(),
        level: 'intermediate',
        issuedAt: new Date().toISOString(),
      });

      updatedUser.progress.badges.push({
        id: Date.now().toString(),
        name: 'Project Builder',
        description: 'Deployed 3 projects',
        icon: '💻',
        earnedAt: new Date().toISOString(),
      });

      setShowFeedback(true);
    }

    onUpdateUser(updatedUser);
    toast.success('Project submitted successfully!');

    // Reset form
    setProjectTitle('');
    setProjectDescription('');
    setGithubUrl('');
    setDeployUrl('');
  };

  if (showFeedback) {
    return (
      <FeedbackForm
        level="intermediate"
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 p-6">
      <div className="max-w-6xl mx-auto">
        <Button variant="ghost" onClick={onBack} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>

        <div className="flex items-center gap-4 mb-6">
          <div className="bg-gradient-to-br from-green-500 to-green-600 w-16 h-16 rounded-xl flex items-center justify-center">
            <Code className="w-8 h-8 text-white" />
          </div>
          <div className="flex-1">
            <h1 className="text-3xl">💻 Intermediate Level</h1>
            <p className="text-muted-foreground">Build and deploy real projects</p>
          </div>
          <Card className="px-6 py-3">
            <div className="text-center">
              <div className="text-2xl">{user.progress.intermediate.projectsDeployed} / 3</div>
              <div className="text-xs text-muted-foreground">Projects Deployed</div>
            </div>
          </Card>
        </div>

        <Tabs defaultValue="learn" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="learn">Learn</TabsTrigger>
            <TabsTrigger value="platforms">Platforms</TabsTrigger>
            <TabsTrigger value="submit">Submit Project</TabsTrigger>
          </TabsList>

          <TabsContent value="learn" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>📚 Project Development Steps</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {steps.map((step, index) => (
                    <motion.div
                      key={step.title}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="border-l-4 border-green-500 pl-6 py-4"
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <div className="bg-gradient-to-r from-green-500 to-blue-500 w-8 h-8 rounded-full flex items-center justify-center text-white">
                          {index + 1}
                        </div>
                        <div>
                          <h4>{step.title}</h4>
                          <p className="text-sm text-muted-foreground">{step.description}</p>
                        </div>
                      </div>
                      <ul className="space-y-2 ml-11">
                        {step.tasks.map((task, taskIndex) => (
                          <li key={taskIndex} className="flex items-center gap-2 text-sm">
                            <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                            <span>{task}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>💡 Project Ideas</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    '📝 Personal Portfolio Website',
                    '🛒 E-commerce Landing Page',
                    '📊 Data Visualization Dashboard',
                    '🎮 Interactive Game',
                    '📱 Responsive Web App',
                    '🔧 Developer Tool/Utility',
                  ].map((idea, index) => (
                    <div
                      key={index}
                      className="p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border"
                    >
                      {idea}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="platforms" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>🚀 Deployment Platforms</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  {deploymentPlatforms.map((platform, index) => (
                    <motion.div
                      key={platform.name}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card className="h-full hover:shadow-lg transition-shadow">
                        <CardContent className="p-6">
                          <div className="text-3xl mb-3">{platform.icon}</div>
                          <h4 className="mb-2">{platform.name}</h4>
                          <p className="text-sm text-muted-foreground mb-2">{platform.description}</p>
                          <div className="text-xs text-muted-foreground mb-4">
                            Best for: {platform.bestFor}
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => window.open(platform.url, '_blank')}
                          >
                            <ExternalLink className="w-4 h-4 mr-2" />
                            Learn More
                          </Button>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>📖 Deployment Guides</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    {
                      title: 'GitHub Pages Guide',
                      url: 'https://docs.github.com/en/pages',
                    },
                    {
                      title: 'Vercel Documentation',
                      url: 'https://vercel.com/docs',
                    },
                    {
                      title: 'Netlify Drop',
                      url: 'https://app.netlify.com/drop',
                    },
                  ].map((guide) => (
                    <a
                      key={guide.title}
                      href={guide.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-4 border rounded-lg hover:border-green-300 transition-colors"
                    >
                      <span className="text-sm">{guide.title}</span>
                      <ExternalLink className="w-4 h-4 text-muted-foreground" />
                    </a>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="submit" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>📤 Submit Your Deployed Project</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Project Title *</Label>
                  <Input
                    id="title"
                    placeholder="My Awesome Project"
                    value={projectTitle}
                    onChange={(e) => setProjectTitle(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Project Description *</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe your project, technologies used, features, and challenges you overcame..."
                    value={projectDescription}
                    onChange={(e) => setProjectDescription(e.target.value)}
                    rows={5}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="github">GitHub Repository URL</Label>
                  <div className="flex gap-2">
                    <Github className="w-10 h-10 p-2 border rounded-lg flex-shrink-0" />
                    <Input
                      id="github"
                      placeholder="https://github.com/username/project"
                      value={githubUrl}
                      onChange={(e) => setGithubUrl(e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="deploy">Live Deployment URL</Label>
                  <div className="flex gap-2">
                    <ExternalLink className="w-10 h-10 p-2 border rounded-lg flex-shrink-0" />
                    <Input
                      id="deploy"
                      placeholder="https://your-project.vercel.app"
                      value={deployUrl}
                      onChange={(e) => setDeployUrl(e.target.value)}
                    />
                  </div>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                  <h4 className="mb-2 text-sm">💡 Tips for Success</h4>
                  <ul className="text-xs space-y-1 ml-4 list-disc">
                    <li>Make sure your project is fully functional</li>
                    <li>Test on multiple devices and browsers</li>
                    <li>Include a comprehensive README</li>
                    <li>Add screenshots or a demo video</li>
                  </ul>
                </div>

                <Button
                  onClick={handleSubmit}
                  className="w-full bg-gradient-to-r from-green-500 to-blue-500"
                >
                  Submit Project
                </Button>

                <p className="text-xs text-center text-muted-foreground">
                  * Required fields. Complete 3 projects to advance to Advanced level.
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {user.progress.intermediate.projectsDeployed >= 3 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-8"
          >
            <Card className="bg-gradient-to-br from-green-50 to-blue-50 border-green-200">
              <CardContent className="p-6 text-center">
                <div className="text-6xl mb-4">🎉</div>
                <h3 className="text-2xl mb-2">Amazing Work!</h3>
                <p className="text-muted-foreground">
                  You've deployed 3 projects! Ready for expert feedback at the Advanced level.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}
