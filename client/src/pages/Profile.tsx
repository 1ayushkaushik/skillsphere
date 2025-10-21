import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { XPProgressBar } from "@/components/gamification/XPProgressBar";
import { StreakCounter } from "@/components/gamification/StreakCounter";
import { AchievementBadge } from "@/components/gamification/AchievementBadge";
import { Settings, MapPin, School, Award, Target } from "lucide-react";
import { User } from "@shared/schema";
import { useQuery } from "@tanstack/react-query";

export default function Profile() {
  // For demo, we'll use the first user or create a default one
  const { data: users } = useQuery<User[]>({
    queryKey: ["/api/users"],
  });

  const currentUser = users?.[0] || {
    id: "demo",
    username: "demo_user",
    email: "demo@skillsphere.com",
    fullName: "Demo Student",
    bio: "Passionate learner exploring multiple fields",
    school: "Demo High School",
    grade: "Grade 11",
    profilePhoto: "",
    xp: 750,
    level: 3,
    currentStreak: 12,
    longestStreak: 25,
    achievements: ["contest_champion", "top_learner", "community_helper"],
    skills: ["JavaScript", "Python", "Web Design", "Public Speaking"],
    interests: ["Coding", "Music", "Robotics"],
  } as User;

  const initials = currentUser.fullName.split(' ').map(n => n[0]).join('').toUpperCase();

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-8">
      {/* Cover Banner */}
      <div className="h-48 bg-gradient-to-br from-primary via-info to-chart-2" />

      <div className="max-w-6xl mx-auto px-4 -mt-20">
        {/* Profile Header */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
              <Avatar className="w-32 h-32 border-4 border-card">
                <AvatarImage src={currentUser.profilePhoto} alt={currentUser.fullName} />
                <AvatarFallback className="text-3xl font-bold bg-gradient-to-br from-primary to-info text-primary-foreground">
                  {initials}
                </AvatarFallback>
              </Avatar>

              <div className="flex-1">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h1 className="text-3xl font-bold font-display text-foreground mb-1" data-testid="profile-name">
                      {currentUser.fullName}
                    </h1>
                    <p className="text-muted-foreground">@{currentUser.username}</p>
                  </div>
                  <Button variant="outline" data-testid="button-edit-profile">
                    <Settings className="w-4 h-4 mr-2" />
                    Edit Profile
                  </Button>
                </div>

                <div className="flex flex-wrap gap-4 mb-4 text-sm text-muted-foreground">
                  {currentUser.school && (
                    <div className="flex items-center gap-1.5">
                      <School className="w-4 h-4" />
                      <span>{currentUser.school}</span>
                    </div>
                  )}
                  {currentUser.grade && (
                    <div className="flex items-center gap-1.5">
                      <Target className="w-4 h-4" />
                      <span>{currentUser.grade}</span>
                    </div>
                  )}
                </div>

                {currentUser.bio && (
                  <p className="text-foreground mb-4">{currentUser.bio}</p>
                )}

                <div className="flex items-center gap-4">
                  <StreakCounter streak={currentUser.currentStreak} />
                  <div className="text-sm text-muted-foreground">
                    Longest: {currentUser.longestStreak} days
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* XP & Level */}
            <Card>
              <CardHeader>
                <h2 className="text-xl font-semibold font-display text-foreground">Progress</h2>
              </CardHeader>
              <CardContent>
                <XPProgressBar xp={currentUser.xp} />
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold font-display text-foreground">Achievements</h2>
                  <Badge variant="outline" className="bg-card">
                    {currentUser.achievements.length} Unlocked
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                {currentUser.achievements.length > 0 ? (
                  <div className="grid grid-cols-3 md:grid-cols-4 gap-4">
                    {currentUser.achievements.map((achievementId) => (
                      <AchievementBadge 
                        key={achievementId} 
                        achievementId={achievementId} 
                        size="lg"
                        showName
                      />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <Award className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p>No achievements yet. Keep learning to unlock badges!</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Skills */}
            <Card>
              <CardHeader>
                <h2 className="text-xl font-semibold font-display text-foreground">Skills</h2>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {currentUser.skills.map((skill, idx) => (
                    <Badge key={idx} variant="secondary" className="text-sm">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Stats */}
            <Card>
              <CardHeader>
                <h2 className="text-xl font-semibold font-display text-foreground">Stats</h2>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Total XP</span>
                  <span className="text-xl font-bold text-xp">{currentUser.xp.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Level</span>
                  <span className="text-xl font-bold text-primary">{currentUser.level}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Current Streak</span>
                  <span className="text-xl font-bold text-streak">{currentUser.currentStreak} days</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Achievements</span>
                  <span className="text-xl font-bold text-success">{currentUser.achievements.length}</span>
                </div>
              </CardContent>
            </Card>

            {/* Interests */}
            <Card>
              <CardHeader>
                <h2 className="text-xl font-semibold font-display text-foreground">Interests</h2>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {currentUser.interests.map((interest, idx) => (
                    <Badge key={idx} variant="outline" className="bg-primary/10 text-primary border-primary">
                      {interest}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
