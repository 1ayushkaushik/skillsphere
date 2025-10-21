import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Trophy, Users, ExternalLink } from "lucide-react";
import { Contest } from "@shared/schema";
import { format } from "date-fns";

interface ContestCardProps {
  contest: Contest;
}

const categoryColors: Record<string, string> = {
  "STEM": "bg-info/20 text-info border-info",
  "Arts": "bg-purple-500/20 text-purple-500 border-purple-500",
  "Sports": "bg-success/20 text-success border-success",
  "Coding": "bg-chart-1/20 text-chart-1 border-chart-1",
  "Debate": "bg-streak/20 text-streak border-streak",
};

export function ContestCard({ contest }: ContestCardProps) {
  const isOpen = contest.isRegistrationOpen;
  const categoryColor = categoryColors[contest.category] || "bg-muted text-muted-foreground";
  
  return (
    <Card className="hover-elevate transition-all duration-200 overflow-hidden" data-testid={`contest-card-${contest.id}`}>
      <div className="absolute top-4 left-4 z-10">
        <Badge variant="outline" className={`${categoryColor} font-medium`}>
          {contest.category}
        </Badge>
      </div>
      
      <div className="absolute top-4 right-4 z-10">
        <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-card text-card-foreground border">
          <div className={`w-2 h-2 rounded-full ${isOpen ? 'bg-success' : 'bg-muted-foreground'}`} />
          <span className="text-xs font-medium">{isOpen ? 'Open' : 'Closed'}</span>
        </div>
      </div>
      
      {contest.imageUrl && (
        <div className="h-40 bg-gradient-to-br from-primary/20 to-info/20 flex items-center justify-center">
          <Trophy className="w-16 h-16 text-primary/40" />
        </div>
      )}
      
      <CardHeader className="pb-3">
        <h3 className="font-semibold text-lg text-foreground line-clamp-2" data-testid={`contest-title-${contest.id}`}>
          {contest.title}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-2">
          {contest.description}
        </p>
      </CardHeader>
      
      <CardContent className="space-y-3 pb-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="w-4 h-4" />
          <span>{format(new Date(contest.startDate), "MMM d, yyyy")}</span>
        </div>
        
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Users className="w-4 h-4" />
          <span>{contest.ageGroup}</span>
        </div>
        
        <div className="flex items-center gap-2">
          <Trophy className="w-4 h-4 text-xp" />
          <span className="text-sm font-medium text-xp">{contest.prizes}</span>
        </div>
      </CardContent>
      
      <CardFooter className="pt-4 border-t">
        <Button 
          className="w-full" 
          variant={isOpen ? "default" : "secondary"}
          disabled={!isOpen}
          data-testid={`button-register-${contest.id}`}
        >
          {isOpen ? (
            <>
              Register Now
              <ExternalLink className="w-4 h-4 ml-2" />
            </>
          ) : (
            "Registration Closed"
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
