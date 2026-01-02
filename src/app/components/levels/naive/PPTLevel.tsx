import { useState } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card';
import { Button } from '../../ui/button';
import { Input } from '../../ui/input';
import { Label } from '../../ui/label';
import { Textarea } from '../../ui/textarea';
import { ArrowLeft, FileText, Upload, CheckCircle, ExternalLink } from 'lucide-react';
import { toast } from 'sonner';

interface PPTLevelProps {
  onComplete: (score: number) => void;
  onBack: () => void;
}

export function PPTLevel({ onComplete, onBack }: PPTLevelProps) {
  const [step, setStep] = useState<'learn' | 'practice' | 'upload'>('learn');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);

  const tools = [
    {
      name: 'Google Slides',
      url: 'https://slides.google.com',
      description: 'Free, collaborative presentation tool',
      icon: '📊',
    },
    {
      name: 'Canva',
      url: 'https://canva.com',
      description: 'Beautiful templates and design tools',
      icon: '🎨',
    },
    {
      name: 'Microsoft PowerPoint',
      url: 'https://www.microsoft.com/en-us/microsoft-365/powerpoint',
      description: 'Professional presentation software',
      icon: '📈',
    },
  ];

  const tips = [
    '📌 Keep slides simple and focused - one main idea per slide',
    '🎯 Use high-quality images and minimal text',
    '🎨 Maintain consistent colors, fonts, and styling',
    '📊 Use charts and diagrams to visualize data',
    '💡 Tell a story - have a clear beginning, middle, and end',
    '⚡ Practice your delivery before presenting',
  ];

  const problemStatement = `Create a presentation about "The Future of Technology in Education"

Your presentation should include:
• Introduction slide with your name
• Problem statement: Current challenges in education
• Solution: How technology can help
• Examples: 2-3 real-world examples
• Conclusion: Future outlook
• References (if any)

Aim for 8-10 slides with clear, concise content.`;

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFile(file.name);
      toast.success(`File "${file.name}" uploaded successfully!`);
    }
  };

  const handleComplete = () => {
    if (!title || !description) {
      toast.error('Please fill in all fields');
      return;
    }

    // Simulate submission and scoring
    const score = uploadedFile ? 100 : 80;
    toast.success('Presentation submitted successfully!');
    setTimeout(() => {
      onComplete(score);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-6">
      <div className="max-w-4xl mx-auto">
        <Button variant="ghost" onClick={onBack} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        <div className="flex items-center gap-4 mb-6">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 w-14 h-14 rounded-xl flex items-center justify-center">
            <FileText className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-3xl">📊 Presentation Skills</h1>
            <p className="text-muted-foreground">Learn to create compelling presentations</p>
          </div>
        </div>

        {/* Progress Steps */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className={`flex items-center gap-2 ${step === 'learn' ? 'text-blue-600' : 'text-green-600'}`}>
                {step !== 'learn' && <CheckCircle className="w-5 h-5" />}
                <span>1. Learn</span>
              </div>
              <div className="flex-1 h-1 bg-gray-200 mx-4">
                <div className={`h-full bg-blue-500 transition-all ${step !== 'learn' ? 'w-full' : 'w-0'}`} />
              </div>
              <div className={`flex items-center gap-2 ${step === 'practice' ? 'text-blue-600' : step === 'upload' ? 'text-green-600' : 'text-gray-400'}`}>
                {step === 'upload' && <CheckCircle className="w-5 h-5" />}
                <span>2. Practice</span>
              </div>
              <div className="flex-1 h-1 bg-gray-200 mx-4">
                <div className={`h-full bg-blue-500 transition-all ${step === 'upload' ? 'w-full' : 'w-0'}`} />
              </div>
              <div className={`flex items-center gap-2 ${step === 'upload' ? 'text-blue-600' : 'text-gray-400'}`}>
                <span>3. Submit</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Learn Step */}
        {step === 'learn' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <Card>
              <CardHeader>
                <CardTitle>Presentation Tools & Resources</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {tools.map((tool) => (
                  <div
                    key={tool.name}
                    className="flex items-center justify-between p-4 border rounded-lg hover:border-blue-300 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{tool.icon}</span>
                      <div>
                        <h4>{tool.name}</h4>
                        <p className="text-sm text-muted-foreground">{tool.description}</p>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => window.open(tool.url, '_blank')}
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Open
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Presentation Tips</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {tips.map((tip, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="p-3 bg-blue-50 rounded-lg"
                    >
                      {tip}
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Button
              onClick={() => setStep('practice')}
              className="w-full bg-gradient-to-r from-blue-500 to-blue-600"
            >
              Continue to Practice
            </Button>
          </motion.div>
        )}

        {/* Practice Step */}
        {step === 'practice' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>📝 Your Assignment</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="p-6 bg-blue-50 rounded-lg border border-blue-200 whitespace-pre-line">
                  {problemStatement}
                </div>

                <div className="flex gap-4">
                  <Button
                    variant="outline"
                    onClick={() => setStep('learn')}
                  >
                    Back to Resources
                  </Button>
                  <Button
                    onClick={() => setStep('upload')}
                    className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600"
                  >
                    Start Creating
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Upload Step */}
        {step === 'upload' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <Card>
              <CardHeader>
                <CardTitle>Submit Your Presentation</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Presentation Title</Label>
                  <Input
                    id="title"
                    placeholder="e.g., The Future of Technology in Education"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Brief Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe what your presentation covers..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={4}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="file">Upload Presentation (Optional)</Label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors">
                    <input
                      id="file"
                      type="file"
                      accept=".pptx,.pdf,.key"
                      onChange={handleUpload}
                      className="hidden"
                    />
                    <label htmlFor="file" className="cursor-pointer">
                      <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground mb-2">
                        Click to upload or drag and drop
                      </p>
                      <p className="text-xs text-muted-foreground">
                        PPTX, PDF, or KEY files
                      </p>
                    </label>
                    {uploadedFile && (
                      <div className="mt-4 flex items-center justify-center gap-2 text-green-600">
                        <CheckCircle className="w-5 h-5" />
                        <span>{uploadedFile}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex gap-4">
                  <Button
                    variant="outline"
                    onClick={() => setStep('practice')}
                  >
                    Back
                  </Button>
                  <Button
                    onClick={handleComplete}
                    className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600"
                  >
                    Submit Presentation
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}
