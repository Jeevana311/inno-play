import { useState } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Star } from 'lucide-react';
import { SkillLevel, Feedback } from '../types/user';
import { storage } from '../utils/storage';
import { toast } from 'sonner';

interface FeedbackFormProps {
  level: SkillLevel;
  sublevel?: string;
  onSubmit: () => void;
  onSkip: () => void;
}

export function FeedbackForm({ level, sublevel, onSubmit, onSkip }: FeedbackFormProps) {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [comment, setComment] = useState('');

  const handleSubmit = () => {
    if (rating === 0) {
      toast.error('Please provide a rating');
      return;
    }

    const feedback: Feedback = {
      id: Date.now().toString(),
      userId: storage.getUser()?.id || 'anonymous',
      level,
      sublevel,
      rating,
      comment,
      createdAt: new Date().toISOString(),
    };

    storage.addFeedback(feedback);
    toast.success('Thank you for your feedback!');
    onSubmit();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-2xl"
      >
        <Card>
          <CardHeader>
            <CardTitle className="text-center">
              🎉 Congratulations on Completing This Level!
            </CardTitle>
            <p className="text-center text-muted-foreground mt-2">
              Your feedback helps us improve the learning experience
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <Label>How would you rate this level?</Label>
              <div className="flex justify-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <motion.button
                    key={star}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoveredRating(star)}
                    onMouseLeave={() => setHoveredRating(0)}
                    className="focus:outline-none"
                  >
                    <Star
                      className={`w-10 h-10 transition-colors ${
                        star <= (hoveredRating || rating)
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-gray-300'
                      }`}
                    />
                  </motion.button>
                ))}
              </div>
              {rating > 0 && (
                <p className="text-center text-sm text-muted-foreground">
                  {rating === 1 && 'We\'ll work on improving this'}
                  {rating === 2 && 'Thanks, we can do better'}
                  {rating === 3 && 'Good to know!'}
                  {rating === 4 && 'Great! Glad you enjoyed it'}
                  {rating === 5 && 'Awesome! Thank you!'}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="comment">
                Any suggestions or comments? (Optional)
              </Label>
              <Textarea
                id="comment"
                placeholder="Share your thoughts, suggestions, or what you learned..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows={4}
              />
            </div>

            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={onSkip}
                className="flex-1"
              >
                Skip for Now
              </Button>
              <Button
                onClick={handleSubmit}
                className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600"
              >
                Submit Feedback
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
