import { useState } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card';
import { Button } from '../../ui/button';
import { Progress } from '../../ui/progress';
import { ArrowLeft, Lightbulb, ExternalLink, CheckCircle } from 'lucide-react';

interface GoogleAILevelProps {
  onComplete: (score: number) => void;
  onBack: () => void;
}

export function GoogleAILevel({ onComplete, onBack }: GoogleAILevelProps) {
  const [currentTool, setCurrentTool] = useState(0);
  const [completedTools, setCompletedTools] = useState<number[]>([]);

  const tools = [
    {
      name: 'Google Search Techniques',
      icon: '🔍',
      color: 'from-red-500 to-red-600',
      description: 'Master advanced search operators to find exactly what you need',
      tips: [
        'Use quotes "" for exact phrases',
        'Use site: to search within specific websites',
        'Use - to exclude words from results',
        'Use filetype: to find specific file types',
        'Use * as a wildcard for unknown words',
      ],
      tasks: [
        'Search for "machine learning" PDF files',
        'Find recent news from a specific website',
        'Exclude certain keywords from your search',
      ],
    },
    {
      name: 'Google Docs & Sheets',
      icon: '📝',
      color: 'from-blue-500 to-blue-600',
      description: 'Collaborate and create documents efficiently',
      tips: [
        'Use keyboard shortcuts: Ctrl+Alt+M for comments',
        'Explore templates for quick starts',
        'Use @ to mention collaborators',
        'Enable voice typing for hands-free writing',
        'Use Explore feature for research and suggestions',
      ],
      tasks: [
        'Create a collaborative document',
        'Use a template for a project',
        'Add comments and suggestions',
      ],
    },
    {
      name: 'AI Tools (ChatGPT, Gemini)',
      icon: '🤖',
      color: 'from-purple-500 to-purple-600',
      description: 'Leverage AI for productivity and learning',
      tips: [
        'Be specific and detailed in your prompts',
        'Ask AI to explain concepts step-by-step',
        'Use AI for brainstorming and idea generation',
        'Request multiple variations of outputs',
        'Verify AI-generated information from reliable sources',
      ],
      tasks: [
        'Generate ideas for a project',
        'Ask AI to explain a complex concept',
        'Create an outline for a presentation',
      ],
    },
    {
      name: 'Google Drive Organization',
      icon: '📁',
      color: 'from-green-500 to-green-600',
      description: 'Organize and manage your files effectively',
      tips: [
        'Create folders for different projects',
        'Use color coding for visual organization',
        'Star important files for quick access',
        'Use search operators in Drive',
        'Set up shared drives for team collaboration',
      ],
      tasks: [
        'Organize files into folders',
        'Share a folder with collaborators',
        'Use search to find old files',
      ],
    },
    {
      name: 'Google Calendar & Tasks',
      icon: '📅',
      color: 'from-yellow-500 to-orange-600',
      description: 'Manage your time and tasks efficiently',
      tips: [
        'Block time for focused work',
        'Set reminders for important tasks',
        'Color-code events by category',
        'Use recurring events for regular activities',
        'Integrate calendar with tasks',
      ],
      tasks: [
        'Create a weekly schedule',
        'Set up task lists',
        'Share your calendar with others',
      ],
    },
  ];

  const handleToolComplete = (index: number) => {
    if (!completedTools.includes(index)) {
      const newCompleted = [...completedTools, index];
      setCompletedTools(newCompleted);

      if (newCompleted.length === tools.length) {
        // All tools completed
        onComplete(100);
      } else if (currentTool < tools.length - 1) {
        setCurrentTool(currentTool + 1);
      }
    }
  };

  const progress = (completedTools.length / tools.length) * 100;
  const currentToolData = tools[currentTool];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 p-6">
      <div className="max-w-4xl mx-auto">
        <Button variant="ghost" onClick={onBack} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        <div className="flex items-center gap-4 mb-6">
          <div className="bg-gradient-to-br from-green-500 to-green-600 w-14 h-14 rounded-xl flex items-center justify-center">
            <Lightbulb className="w-7 h-7 text-white" />
          </div>
          <div className="flex-1">
            <h1 className="text-3xl">💡 Google & AI Tools</h1>
            <p className="text-muted-foreground">Master essential productivity tools</p>
          </div>
        </div>

        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm">Overall Progress</span>
              <span className="text-sm">{completedTools.length} / {tools.length} tools completed</span>
            </div>
            <Progress value={progress} className="h-2" />
          </CardContent>
        </Card>

        {/* Tool Selection */}
        <div className="grid grid-cols-5 gap-2 mb-6">
          {tools.map((tool, index) => {
            const isCompleted = completedTools.includes(index);
            const isCurrent = currentTool === index;

            return (
              <button
                key={index}
                onClick={() => setCurrentTool(index)}
                className={`p-3 rounded-lg border-2 transition-all ${
                  isCurrent
                    ? 'border-blue-500 bg-blue-50'
                    : isCompleted
                    ? 'border-green-500 bg-green-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="text-2xl mb-1">{tool.icon}</div>
                <div className="text-xs">
                  {isCompleted && <CheckCircle className="w-4 h-4 mx-auto text-green-600" />}
                </div>
              </button>
            );
          })}
        </div>

        {/* Current Tool Content */}
        <motion.div
          key={currentTool}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <Card>
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className={`bg-gradient-to-br ${currentToolData.color} w-16 h-16 rounded-xl flex items-center justify-center text-3xl`}>
                  {currentToolData.icon}
                </div>
                <div>
                  <CardTitle>{currentToolData.name}</CardTitle>
                  <p className="text-sm text-muted-foreground mt-1">{currentToolData.description}</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h4 className="mb-3">Key Tips & Techniques</h4>
                <div className="space-y-2">
                  {currentToolData.tips.map((tip, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg"
                    >
                      <span className="text-blue-600 mt-0.5">✓</span>
                      <span className="text-sm">{tip}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="mb-3">Practice Tasks</h4>
                <div className="space-y-2">
                  {currentToolData.tasks.map((task, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 p-3 border rounded-lg"
                    >
                      <div className="w-6 h-6 rounded-full border-2 border-gray-300 flex items-center justify-center text-sm">
                        {index + 1}
                      </div>
                      <span className="text-sm">{task}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-4">
                {currentTool > 0 && (
                  <Button
                    variant="outline"
                    onClick={() => setCurrentTool(currentTool - 1)}
                  >
                    Previous Tool
                  </Button>
                )}
                <Button
                  onClick={() => handleToolComplete(currentTool)}
                  className={`flex-1 bg-gradient-to-r ${currentToolData.color}`}
                >
                  {completedTools.includes(currentTool) ? 'Review Again' : 'Mark as Complete'}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Helpful Resources */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ExternalLink className="w-5 h-5" />
                Helpful Resources
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <a
                href="https://www.google.com/search/howsearchworks/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 border rounded-lg hover:border-blue-300 transition-colors"
              >
                <span className="text-sm">Google Search Guide</span>
                <ExternalLink className="w-4 h-4 text-muted-foreground" />
              </a>
              <a
                href="https://support.google.com/docs/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 border rounded-lg hover:border-blue-300 transition-colors"
              >
                <span className="text-sm">Google Workspace Help</span>
                <ExternalLink className="w-4 h-4 text-muted-foreground" />
              </a>
              <a
                href="https://ai.google.dev/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 border rounded-lg hover:border-blue-300 transition-colors"
              >
                <span className="text-sm">Google AI Resources</span>
                <ExternalLink className="w-4 h-4 text-muted-foreground" />
              </a>
            </CardContent>
          </Card>
        </motion.div>

        {completedTools.length === tools.length && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-6"
          >
            <Card className="bg-gradient-to-br from-green-50 to-blue-50 border-green-200">
              <CardContent className="p-6 text-center">
                <div className="text-6xl mb-4">🎉</div>
                <h3 className="text-2xl mb-2">Excellent Work!</h3>
                <p className="text-muted-foreground">
                  You've completed all the Google & AI Tools modules!
                </p>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}
