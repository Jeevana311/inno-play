import { useState } from 'react';
import { motion } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { User } from '../types/user';
import { 
  ArrowLeft, Award, Trophy, Medal, Calendar, 
  Github, Linkedin, Globe, Edit, Save, X 
} from 'lucide-react';
import { toast } from 'sonner';

interface UserProfileProps {
  user: User;
  onUpdateUser: (user: User) => void;
  onBack: () => void;
}

export function UserProfile({ user, onUpdateUser, onBack }: UserProfileProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [linkedin, setLinkedin] = useState(user.profile.linkedin || '');
  const [github, setGithub] = useState(user.profile.github || '');
  const [website, setWebsite] = useState(user.profile.website || '');

  const handleSave = () => {
    const updatedUser = {
      ...user,
      profile: {
        linkedin: linkedin || undefined,
        github: github || undefined,
        website: website || undefined,
      },
    };
    onUpdateUser(updatedUser);
    setIsEditing(false);
    toast.success('Profile updated successfully!');
  };

  const handleCancel = () => {
    setLinkedin(user.profile.linkedin || '');
    setGithub(user.profile.github || '');
    setWebsite(user.profile.website || '');
    setIsEditing(false);
  };

  const getLevelProgress = () => {
    const levels = ['naive', 'beginner', 'intermediate', 'advanced'];
    const currentIndex = levels.indexOf(user.currentLevel);
    return ((currentIndex + 1) / levels.length) * 100;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 p-6">
      <div className="max-w-5xl mx-auto">
        <Button variant="ghost" onClick={onBack} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>

        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="mb-6">
            <CardContent className="p-8">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-6">
                  <div className="bg-gradient-to-br from-purple-500 to-blue-600 w-24 h-24 rounded-full flex items-center justify-center text-white text-4xl">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h1 className="text-3xl mb-2">{user.name}</h1>
                    <p className="text-muted-foreground mb-3">{user.email}</p>
                    <Badge className="bg-gradient-to-r from-purple-600 to-blue-600 text-white capitalize">
                      {user.currentLevel} Level
                    </Badge>
                  </div>
                </div>
                <Button
                  variant="outline"
                  onClick={() => isEditing ? handleCancel() : setIsEditing(true)}
                >
                  {isEditing ? (
                    <>
                      <X className="w-4 h-4 mr-2" />
                      Cancel
                    </>
                  ) : (
                    <>
                      <Edit className="w-4 h-4 mr-2" />
                      Edit Profile
                    </>
                  )}
                </Button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-4 gap-4 mb-6">
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <div className="text-2xl mb-1">{user.streak}</div>
                  <div className="text-xs text-muted-foreground">Day Streak</div>
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl mb-1">{user.progress.badges.length}</div>
                  <div className="text-xs text-muted-foreground">Badges</div>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <div className="text-2xl mb-1">{user.progress.certificates.length}</div>
                  <div className="text-xs text-muted-foreground">Certificates</div>
                </div>
                <div className="text-center p-4 bg-yellow-50 rounded-lg">
                  <div className="text-2xl mb-1">{Math.round(getLevelProgress())}%</div>
                  <div className="text-xs text-muted-foreground">Progress</div>
                </div>
              </div>

              {/* Profile Links */}
              <div className="space-y-3">
                {isEditing ? (
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="linkedin" className="flex items-center gap-2">
                        <Linkedin className="w-4 h-4" />
                        LinkedIn
                      </Label>
                      <Input
                        id="linkedin"
                        placeholder="https://linkedin.com/in/username"
                        value={linkedin}
                        onChange={(e) => setLinkedin(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="github" className="flex items-center gap-2">
                        <Github className="w-4 h-4" />
                        GitHub
                      </Label>
                      <Input
                        id="github"
                        placeholder="https://github.com/username"
                        value={github}
                        onChange={(e) => setGithub(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="website" className="flex items-center gap-2">
                        <Globe className="w-4 h-4" />
                        Website
                      </Label>
                      <Input
                        id="website"
                        placeholder="https://yourwebsite.com"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                      />
                    </div>
                    <Button
                      onClick={handleSave}
                      className="w-full bg-gradient-to-r from-purple-600 to-blue-600"
                    >
                      <Save className="w-4 h-4 mr-2" />
                      Save Changes
                    </Button>
                  </>
                ) : (
                  <div className="space-y-2">
                    {user.profile.linkedin && (
                      <a
                        href={user.profile.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 p-3 border rounded-lg hover:border-blue-300 transition-colors"
                      >
                        <Linkedin className="w-5 h-5 text-blue-600" />
                        <span className="text-sm">LinkedIn Profile</span>
                      </a>
                    )}
                    {user.profile.github && (
                      <a
                        href={user.profile.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 p-3 border rounded-lg hover:border-purple-300 transition-colors"
                      >
                        <Github className="w-5 h-5" />
                        <span className="text-sm">GitHub Profile</span>
                      </a>
                    )}
                    {user.profile.website && (
                      <a
                        href={user.profile.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 p-3 border rounded-lg hover:border-green-300 transition-colors"
                      >
                        <Globe className="w-5 h-5 text-green-600" />
                        <span className="text-sm">Personal Website</span>
                      </a>
                    )}
                    {!user.profile.linkedin && !user.profile.github && !user.profile.website && (
                      <div className="text-center p-6 text-muted-foreground">
                        <p className="text-sm">No profile links added yet</p>
                        <Button
                          variant="link"
                          onClick={() => setIsEditing(true)}
                          className="mt-2"
                        >
                          Add your links
                        </Button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6"
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Medal className="w-5 h-5 text-yellow-600" />
                Badges Earned ({user.progress.badges.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              {user.progress.badges.length > 0 ? (
                <div className="grid md:grid-cols-3 gap-4">
                  {user.progress.badges.map((badge, index) => (
                    <motion.div
                      key={badge.id}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.05 }}
                      className="p-4 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-lg border border-yellow-200"
                    >
                      <div className="text-3xl mb-2">{badge.icon}</div>
                      <h4 className="mb-1">{badge.name}</h4>
                      <p className="text-xs text-muted-foreground mb-2">{badge.description}</p>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Calendar className="w-3 h-3" />
                        <span>{new Date(badge.earnedAt).toLocaleDateString()}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center p-6 text-muted-foreground">
                  <Medal className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p className="text-sm">Complete challenges to earn badges</p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Certificates */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-blue-600" />
                Certificates ({user.progress.certificates.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              {user.progress.certificates.length > 0 ? (
                <div className="grid md:grid-cols-2 gap-4">
                  {user.progress.certificates.map((cert, index) => (
                    <motion.div
                      key={cert.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="p-6 bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg border border-blue-200"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <Award className="w-8 h-8 text-blue-600" />
                        <Badge className="capitalize">{cert.level}</Badge>
                      </div>
                      <h4 className="mb-2">Certificate of Completion</h4>
                      <p className="text-sm text-muted-foreground mb-3">
                        Successfully completed {cert.level} level
                      </p>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Calendar className="w-3 h-3" />
                        <span>Issued {new Date(cert.issuedAt).toLocaleDateString()}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center p-6 text-muted-foreground">
                  <Trophy className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p className="text-sm">Complete levels to earn certificates</p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
