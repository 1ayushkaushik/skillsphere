import { Trophy, BookOpen, Users, Flame, Zap, GraduationCap, LucideIcon } from "lucide-react";
import { achievementDefinitions } from "@shared/schema";

const iconMap: Record<string, LucideIcon> = {
  Trophy,
  BookOpen,
  Users,
  Flame,
  Zap,
  GraduationCap,
};

interface AchievementBadgeProps {
  achievementId: string;
  size?: "sm" | "md" | "lg";
  showName?: boolean;
}

export function AchievementBadge({ achievementId, size = "md", showName = false }: AchievementBadgeProps) {
  const achievement = achievementDefinitions.find(a => a.id === achievementId);
  
  if (!achievement) return null;
  
  const Icon = iconMap[achievement.icon];
  
  const sizeClasses = {
    sm: "w-8 h-8 p-1.5",
    md: "w-12 h-12 p-2.5",
    lg: "w-16 h-16 p-3.5",
  };
  
  const iconSizes = {
    sm: "w-4 h-4",
    md: "w-6 h-6",
    lg: "w-8 h-8",
  };
  
  return (
    <div className="flex flex-col items-center gap-1" data-testid={`achievement-badge-${achievementId}`}>
      <div 
        className={`${sizeClasses[size]} rounded-full bg-gradient-to-br from-xp to-streak border-2 border-xp-border flex items-center justify-center`}
        title={achievement.description}
      >
        <Icon className={`${iconSizes[size]} text-white`} />
      </div>
      {showName && (
        <span className="text-xs font-medium text-center text-foreground max-w-[80px]">
          {achievement.name}
        </span>
      )}
    </div>
  );
}
