import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { LearningPath } from "@shared/schema";
import { BookOpen, Play, Star } from "lucide-react";

interface LearningPathCardProps {
  learningPath: LearningPath;
  progress?: number; // 0-100
  onStart?: () => void;
}

const levelColors: Record<string, string> = {
  "Beginner": "bg-success/20 text-success border-success",
  "Intermediate": "bg-info/20 text-info border-info",
  "Expert": "bg-streak/20 text-streak border-streak",
};

export function LearningPathCard({ learningPath, progress = 0, onStart }: LearningPathCardProps) {
  const levelColor = levelColors[learningPath.level] || "bg-muted text-muted-foreground";
  const hasStarted = progress > 0;
  
  return (
    <Card className="hover-elevate transition-all duration-200" data-testid={`learning-path-card-${learningPath.id}`}>
      {learningPath.imageUrl && (
        <div className="h-40 bg-gradient-to-br from-primary/20 to-chart-2/20 flex items-center justify-center">
          <BookOpen className="w-16 h-16 text-primary/40" />
        </div>
      )}
      
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="outline" className="bg-card">
            {learningPath.field}
          </Badge>
          <Badge variant="outline" className={levelColor}>
            {learningPath.level}
          </Badge>
        </div>
        
        <h3 className="font-semibold text-lg text-foreground" data-testid={`learning-path-title-${learningPath.id}`}>
          {learningPath.title}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-2">
          {learningPath.description}
        </p>
      </CardHeader>
      
      <CardContent className="space-y-3 pb-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">
            {Array.isArray(learningPath.modules) ? learningPath.modules.length : 0} modules
          </span>
          <div className="flex items-center gap-1 text-xp">
            <Star className="w-4 h-4" />
            <span className="font-medium">{learningPath.totalXP} XP</span>
          </div>
        </div>
        
        {hasStarted && (
          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Progress</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        )}
      </CardContent>
      
      <CardFooter className="pt-4 border-t">
        <Button 
          className="w-full" 
          variant={hasStarted ? "outline" : "default"}
          onClick={onStart}
          data-testid={`button-start-${learningPath.id}`}
        >
          {hasStarted ? (
            <>
              <BookOpen className="w-4 h-4 mr-2" />
              Continue Learning
            </>
          ) : (
            <>
              <Play className="w-4 h-4 mr-2" />
              Start Learning
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
