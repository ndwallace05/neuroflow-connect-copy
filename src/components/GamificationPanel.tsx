import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Trophy, Star, Zap, Target, Flame, Award } from 'lucide-react';

interface GamificationStats {
  level: number;
  currentXP: number;
  xpToNextLevel: number;
  streak: number;
  totalTasks: number;
  completedToday: number;
  weeklyGoal: number;
  achievements: Achievement[];
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: Date;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

interface GamificationPanelProps {
  stats?: GamificationStats;
  className?: string;
}

const rarityColors = {
  common: 'bg-xp-bronze text-white',
  rare: 'bg-xp-silver text-foreground',
  epic: 'bg-primary text-primary-foreground',
  legendary: 'bg-xp-gold text-white'
};

const defaultStats: GamificationStats = {
  level: 3,
  currentXP: 750,
  xpToNextLevel: 1000,
  streak: 5,
  totalTasks: 127,
  completedToday: 3,
  weeklyGoal: 25,
  achievements: [
    {
      id: '1',
      title: 'First Steps',
      description: 'Complete your first task',
      icon: '🎯',
      unlocked: true,
      unlockedAt: new Date('2024-01-15'),
      rarity: 'common'
    },
    {
      id: '2',
      title: 'Streak Master',
      description: 'Maintain a 5-day streak',
      icon: '🔥',
      unlocked: true,
      unlockedAt: new Date('2024-01-20'),
      rarity: 'rare'
    },
    {
      id: '3',
      title: 'Focus Champion',
      description: 'Complete 10 deep work sessions',
      icon: '🧠',
      unlocked: false,
      rarity: 'epic'
    },
    {
      id: '4',
      title: 'Wellness Warrior',
      description: 'Complete 30 health-related tasks',
      icon: '💚',
      unlocked: false,
      rarity: 'legendary'
    }
  ]
};

export function GamificationPanel({ stats = defaultStats, className }: GamificationPanelProps) {
  const xpProgress = (stats.currentXP / stats.xpToNextLevel) * 100;
  const weeklyProgress = (stats.completedToday / stats.weeklyGoal) * 100;
  const unlockedAchievements = stats.achievements.filter(a => a.unlocked);

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Level and XP */}
      <Card className="bg-gradient-focus text-focus-foreground shadow-glow">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <Star className="h-5 w-5" />
            Level {stats.level}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span>XP Progress</span>
              <span>{stats.currentXP} / {stats.xpToNextLevel}</span>
            </div>
            <Progress value={xpProgress} className="h-3" />
            <p className="text-xs opacity-90">
              {stats.xpToNextLevel - stats.currentXP} XP to level {stats.level + 1}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Streak and Goals */}
      <div className="grid grid-cols-2 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Flame className="h-5 w-5 text-streak" />
              <div>
                <p className="text-lg font-bold text-streak">{stats.streak}</p>
                <p className="text-xs text-muted-foreground">Day Streak</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Target className="h-5 w-5 text-primary" />
              <div>
                <p className="text-lg font-bold">{stats.completedToday}</p>
                <p className="text-xs text-muted-foreground">Today</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Weekly Goal */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <Zap className="h-4 w-4" />
            Weekly Goal
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Progress</span>
              <span>{stats.completedToday} / {stats.weeklyGoal}</span>
            </div>
            <Progress value={weeklyProgress} className="h-2" />
          </div>
        </CardContent>
      </Card>

      {/* Recent Achievements */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <Trophy className="h-4 w-4" />
            Achievements
            <Badge variant="secondary">{unlockedAchievements.length}</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {stats.achievements.slice(0, 4).map((achievement) => (
              <div
                key={achievement.id}
                className={`flex items-center gap-3 p-3 rounded-lg transition-all ${
                  achievement.unlocked
                    ? 'bg-success/10 border border-success/20'
                    : 'bg-muted/50 border border-muted opacity-50'
                }`}
              >
                <div className="text-2xl">{achievement.icon}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium truncate">
                      {achievement.title}
                    </p>
                    <Badge
                      variant="outline"
                      className={`text-xs ${rarityColors[achievement.rarity]}`}
                    >
                      {achievement.rarity}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-1">
                    {achievement.description}
                  </p>
                  {achievement.unlocked && achievement.unlockedAt && (
                    <p className="text-xs text-success mt-1">
                      Unlocked {achievement.unlockedAt.toLocaleDateString()}
                    </p>
                  )}
                </div>
                {achievement.unlocked && (
                  <Award className="h-4 w-4 text-success" />
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <Card>
        <CardContent className="p-4">
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <p className="text-2xl font-bold text-primary">{stats.totalTasks}</p>
              <p className="text-xs text-muted-foreground">Total Tasks</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-success">{Math.round((stats.totalTasks * 0.78))}</p>
              <p className="text-xs text-muted-foreground">Completed</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}