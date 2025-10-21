import { Progress } from "@/components/ui/progress";
import { getLevelFromXP } from "@shared/schema";
import { Zap } from "lucide-react";

interface XPProgressBarProps {
  xp: number;
  showLabel?: boolean;
  size?: "sm" | "md" | "lg";
}

export function XPProgressBar({ xp, showLabel = true, size = "md" }: XPProgressBarProps) {
  const { level, name, progress, nextLevelXP } = getLevelFromXP(xp);
  
  const heightClass = size === "sm" ? "h-2" : size === "md" ? "h-3" : "h-4";
  
  return (
    <div className="w-full" data-testid="xp-progress-bar">
      {showLabel && (
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-xp" />
            <span className="text-sm font-medium text-foreground">
              Level {level} - {name}
            </span>
          </div>
          <span className="text-xs text-muted-foreground">
            {xp} / {nextLevelXP} XP
          </span>
        </div>
      )}
      <Progress 
        value={progress} 
        className={`${heightClass} bg-muted`}
        indicatorClassName="bg-gradient-to-r from-primary to-info"
        data-testid="xp-progress"
      />
    </div>
  );
}
