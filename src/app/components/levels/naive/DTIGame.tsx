import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from '../../ui/card';
import { Button } from '../../ui/button';
import { Progress } from '../../ui/progress';
import { ArrowLeft, Brain, CheckCircle, XCircle } from 'lucide-react';

interface DTIGameProps {
  onComplete: (score: number) => void;
  onBack: () => void;
}

export function DTIGame({ onComplete, onBack }: DTIGameProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [questions, setQuestions] = useState<Array<{ question: string; options: string[]; explanation?: string }>>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    import('@/utils/api').then(({ getQuiz }) => getQuiz('dti'))
      .then((data) => {
        if (mounted) {
          setQuestions(data.questions || []);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (mounted) {
          setError(String(err.message || err));
          setLoading(false);
        }
      });
    return () => {
      mounted = false;
    };
  }, []);

  const handleAnswer = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
    setShowResult(true);
    // store selection for submission; keep existing answers for previous questions
    setSelectedAnswers((s) => {
      const copy = [...s];
      copy[currentQuestion] = answerIndex;
      return copy;
    });
  };

  const handleNext = async () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      // submit answers to backend
      try {
        const { submitQuiz } = await import('@/utils/api');
        const data = await submitQuiz('dti', selectedAnswers);
        onComplete(data.percent ?? Math.round((data.correct / data.total) * 100));
      } catch (err) {
        setError(String((err as Error).message || err));
      }
    }
  };

  const progress = questions.length ? ((currentQuestion + 1) / questions.length) * 100 : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 p-6">
      <div className="max-w-3xl mx-auto">
        <Button variant="ghost" onClick={onBack} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="bg-gradient-to-br from-purple-500 to-purple-600 w-14 h-14 rounded-xl flex items-center justify-center">
                <Brain className="w-7 h-7 text-white" />
              </div>
              <div className="flex-1">
                <CardTitle>🧠 Design Thinking & Innovation</CardTitle>
                <p className="text-sm text-muted-foreground mt-1">
                  Question {currentQuestion + 1} of {questions.length}
                </p>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Progress value={progress} className="h-2" />
          </CardContent>
        </Card>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <Card>
              <CardHeader>
                <CardTitle>{loading ? 'Loading...' : questions[currentQuestion]?.question}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {loading && <div className="p-4">Fetching quiz...</div>}
                {!loading && error && <div className="p-4 text-red-600">{error}</div>}
                {!loading && !error && questions[currentQuestion] && (
                  <>
                    {questions[currentQuestion].options.map((option, index) => {
                      const isSelected = selectedAnswer === index;

                      return (
                        <motion.button
                          key={index}
                          whileHover={!showResult ? { scale: 1.02 } : {}}
                          whileTap={!showResult ? { scale: 0.98 } : {}}
                          onClick={() => !showResult && handleAnswer(index)}
                          disabled={showResult}
                          className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                            isSelected
                              ? 'border-purple-500 bg-purple-50'
                              : 'border-gray-200 hover:border-purple-300 bg-white'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span>{option}</span>
                          </div>
                        </motion.button>
                      );
                    })}

                    {showResult && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`p-4 rounded-lg bg-blue-50 border border-blue-200`}
                      >
                        <p className="text-sm">{questions[currentQuestion].explanation}</p>
                      </motion.div>
                    )}

                    {showResult && (
                      <Button onClick={handleNext} className="w-full bg-gradient-to-r from-purple-500 to-purple-600">
                        {currentQuestion < questions.length - 1 ? 'Next Question' : 'Complete Challenge'}
                      </Button>
                    )}
                  </>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </AnimatePresence>

        <Card className="mt-6">
          <CardContent className="p-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Answered</span>
              <span className="font-semibold">{selectedAnswers.filter((a) => typeof a === 'number').length} / {questions.length}</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
