import { getLevelFromXP } from "@shared/schema";
import { Badge } from "@/components/ui/badge";

interface LevelBadgeProps {
  xp: number;
  size?: "sm" | "md" | "lg";
}

export function LevelBadge({ xp, size = "md" }: LevelBadgeProps) {
  const { level, name } = getLevelFromXP(xp);
  
  const sizeClasses = {
    sm: "text-xs px-2 py-0.5",
    md: "text-sm px-3 py-1",
    lg: "text-base px-4 py-1.5",
  };
  
  return (
    <Badge 
      variant="outline"
      className={`${sizeClasses[size]} bg-primary/10 border-primary text-primary font-semibold`}
      data-testid="level-badge"
    >
      Lv {level} - {name}
    </Badge>
  );
}
