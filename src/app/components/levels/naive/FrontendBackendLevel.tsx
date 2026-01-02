import { useState } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card';
import { Button } from '../../ui/button';
import { Input } from '../../ui/input';
import { Label } from '../../ui/label';
import { Textarea } from '../../ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../ui/tabs';
import { ArrowLeft, Code, Upload, CheckCircle, ExternalLink } from 'lucide-react';
import { toast } from 'sonner';

interface FrontendBackendLevelProps {
  onComplete: (score: number) => void;
  onBack: () => void;
}

export function FrontendBackendLevel({ onComplete, onBack }: FrontendBackendLevelProps) {
  const [projectUrl, setProjectUrl] = useState('');
  const [description, setDescription] = useState('');
  const [hasUploaded, setHasUploaded] = useState(false);

  const frontendTopics = [
    { topic: 'HTML', description: 'Structure and content of web pages', icon: '🏗️' },
    { topic: 'CSS', description: 'Styling and layout', icon: '🎨' },
    { topic: 'JavaScript', description: 'Interactivity and dynamic behavior', icon: '⚡' },
    { topic: 'React', description: 'Component-based UI development', icon: '⚛️' },
  ];

  const backendTopics = [
    { topic: 'APIs', description: 'Communication between frontend and backend', icon: '🔌' },
    { topic: 'Databases', description: 'Storing and retrieving data', icon: '💾' },
    { topic: 'Authentication', description: 'User login and security', icon: '🔐' },
    { topic: 'Deployment', description: 'Publishing your website', icon: '🚀' },
  ];

  const resources = [
    {
      name: 'MDN Web Docs',
      url: 'https://developer.mozilla.org',
      description: 'Comprehensive web development documentation',
    },
    {
      name: 'freeCodeCamp',
      url: 'https://www.freecodecamp.org',
      description: 'Free coding tutorials and projects',
    },
    {
      name: 'CodePen',
      url: 'https://codepen.io',
      description: 'Online code editor and playground',
    },
    {
      name: 'GitHub',
      url: 'https://github.com',
      description: 'Version control and code hosting',
    },
  ];

  const handleSubmit = () => {
    if (!projectUrl || !description) {
      toast.error('Please fill in all fields');
      return;
    }

    // submit to backend
    import('@/utils/api').then(({ submitProject }) =>
      submitProject({ projectUrl, description })
        .then(() => {
          toast.success('Project submitted successfully!');
          setHasUploaded(true);
          setTimeout(() => onComplete(100), 800);
        })
        .catch(() => toast.error('Submission failed'))
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50 p-6">
      <div className="max-w-5xl mx-auto">
        <Button variant="ghost" onClick={onBack} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        <div className="flex items-center gap-4 mb-6">
          <div className="bg-gradient-to-br from-orange-500 to-orange-600 w-14 h-14 rounded-xl flex items-center justify-center">
            <Code className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-3xl">💻 Frontend & Backend Basics</h1>
            <p className="text-muted-foreground">Build your first website</p>
          </div>
        </div>

        <Tabs defaultValue="learn" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="learn">Learn</TabsTrigger>
            <TabsTrigger value="practice">Practice</TabsTrigger>
            <TabsTrigger value="submit">Submit</TabsTrigger>
          </TabsList>

          <TabsContent value="learn" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Frontend */}
              <Card>
                <CardHeader>
                  <CardTitle>🎨 Frontend Development</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {frontendTopics.map((item, index) => (
                    <motion.div
                      key={item.topic}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border"
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-2xl">{item.icon}</span>
                        <h4>{item.topic}</h4>
                      </div>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </motion.div>
                  ))}
                </CardContent>
              </Card>

              {/* Backend */}
              <Card>
                <CardHeader>
                  <CardTitle>⚙️ Backend Development</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {backendTopics.map((item, index) => (
                    <motion.div
                      key={item.topic}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="p-4 bg-gradient-to-r from-orange-50 to-pink-50 rounded-lg border"
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-2xl">{item.icon}</span>
                        <h4>{item.topic}</h4>
                      </div>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </motion.div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Resources */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ExternalLink className="w-5 h-5" />
                  Learning Resources
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-3">
                  {resources.map((resource) => (
                    <a
                      key={resource.name}
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-4 border rounded-lg hover:border-orange-300 transition-colors"
                    >
                      <div>
                        <h4 className="text-sm">{resource.name}</h4>
                        <p className="text-xs text-muted-foreground">{resource.description}</p>
                      </div>
                      <ExternalLink className="w-4 h-4 text-muted-foreground flex-shrink-0 ml-2" />
                    </a>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="practice" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>🎯 Your Mission</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="p-6 bg-gradient-to-r from-orange-50 to-pink-50 rounded-lg border border-orange-200">
                  <h4 className="mb-4">Create a Simple Personal Website</h4>
                  <div className="space-y-2 text-sm">
                    <p>Your website should include:</p>
                    <ul className="list-disc list-inside space-y-1 ml-4">
                      <li>A homepage with your name and introduction</li>
                      <li>An "About Me" section</li>
                      <li>Your skills or interests</li>
                      <li>Contact information or social links</li>
                      <li>Basic styling with CSS</li>
                      <li>(Optional) Interactive elements with JavaScript</li>
                    </ul>
                  </div>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                  <h4 className="mb-2 flex items-center gap-2">
                    💡 Helpful Tools
                  </h4>
                  <div className="space-y-2 text-sm">
                    <p>• Use CodePen, Replit, or VS Code for development</p>
                    <p>• Deploy on GitHub Pages, Netlify, or Vercel</p>
                    <p>• Start with a simple HTML template</p>
                    <p>• Test your website on different devices</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="submit" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>📤 Submit Your Project</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="projectUrl">Website URL or GitHub Link</Label>
                  <Input
                    id="projectUrl"
                    placeholder="https://yourwebsite.com or https://github.com/username/repo"
                    value={projectUrl}
                    onChange={(e) => setProjectUrl(e.target.value)}
                  />
                  <p className="text-xs text-muted-foreground">
                    Share the deployed URL or your GitHub repository
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Project Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe what you built, what technologies you used, and any challenges you faced..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={5}
                  />
                </div>

                {hasUploaded && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 p-4 bg-green-50 rounded-lg border border-green-200"
                  >
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span className="text-sm text-green-700">Project submitted successfully!</span>
                  </motion.div>
                )}

                <Button
                  onClick={handleSubmit}
                  className="w-full bg-gradient-to-r from-orange-500 to-orange-600"
                >
                  <Upload className="w-4 h-4 mr-2" />
                  Submit Project
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
