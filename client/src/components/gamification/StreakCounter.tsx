import { Flame } from "lucide-react";

interface StreakCounterProps {
  streak: number;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
}

export function StreakCounter({ streak, size = "md", showLabel = true }: StreakCounterProps) {
  const iconSizes = {
    sm: "w-4 h-4",
    md: "w-6 h-6",
    lg: "w-8 h-8",
  };
  
  const textSizes = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-xl",
  };
  
  return (
    <div className="flex items-center gap-2" data-testid="streak-counter">
      <div className={`flex items-center gap-1 px-2 py-1 rounded-md bg-streak/10 border border-streak`}>
        <Flame className={`${iconSizes[size]} text-streak`} />
        <span className={`${textSizes[size]} font-bold text-streak`}>
          {streak}
        </span>
      </div>
      {showLabel && (
        <span className="text-sm text-muted-foreground">day streak</span>
      )}
    </div>
  );
}
