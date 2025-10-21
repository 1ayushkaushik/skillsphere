import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User } from "@shared/schema";
import { XPProgressBar } from "@/components/gamification/XPProgressBar";
import { StreakCounter } from "@/components/gamification/StreakCounter";
import { MessageCircle, UserPlus } from "lucide-react";

interface StudentProfileCardProps {
  user: User;
  onConnect?: () => void;
  onMessage?: () => void;
  isConnected?: boolean;
}

export function StudentProfileCard({ user, onConnect, onMessage, isConnected = false }: StudentProfileCardProps) {
  const initials = user.fullName.split(' ').map(n => n[0]).join('').toUpperCase();
  
  return (
    <Card className="hover-elevate transition-all duration-200" data-testid={`student-card-${user.id}`}>
      <CardHeader className="pb-4">
        <div className="flex items-start gap-4">
          <div className="relative">
            <Avatar className="w-16 h-16">
              <AvatarImage src={user.profilePhoto} alt={user.fullName} />
              <AvatarFallback className="text-lg font-semibold bg-gradient-to-br from-primary to-info text-primary-foreground">
                {initials}
              </AvatarFallback>
            </Avatar>
            {user.currentStreak > 0 && (
              <div className="absolute -top-1 -right-1">
                <StreakCounter streak={user.currentStreak} size="sm" showLabel={false} />
              </div>
            )}
          </div>
          
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-lg text-foreground truncate" data-testid={`student-name-${user.id}`}>
              {user.fullName}
            </h3>
            <p className="text-sm text-muted-foreground">{user.school}</p>
            {user.grade && (
              <p className="text-xs text-muted-foreground">{user.grade}</p>
            )}
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4 pb-4">
        {user.bio && (
          <p className="text-sm text-foreground line-clamp-2">
            {user.bio}
          </p>
        )}
        
        <XPProgressBar xp={user.xp} size="sm" />
        
        {user.skills.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {user.skills.slice(0, 3).map((skill, idx) => (
              <Badge key={idx} variant="secondary" className="text-xs">
                {skill}
              </Badge>
            ))}
            {user.skills.length > 3 && (
              <Badge variant="secondary" className="text-xs">
                +{user.skills.length - 3} more
              </Badge>
            )}
          </div>
        )}
        
        {user.achievements.length > 0 && (
          <div className="text-xs text-muted-foreground">
            {user.achievements.length} achievement{user.achievements.length !== 1 ? 's' : ''} unlocked
          </div>
        )}
      </CardContent>
      
      <CardFooter className="flex gap-2 pt-4 border-t">
        <Button 
          variant={isConnected ? "secondary" : "default"}
          className="flex-1"
          onClick={onConnect}
          disabled={isConnected}
          data-testid={`button-connect-${user.id}`}
        >
          <UserPlus className="w-4 h-4 mr-2" />
          {isConnected ? "Connected" : "Connect"}
        </Button>
        <Button 
          variant="outline"
          className="flex-1"
          onClick={onMessage}
          data-testid={`button-message-${user.id}`}
        >
          <MessageCircle className="w-4 h-4 mr-2" />
          Message
        </Button>
      </CardFooter>
    </Card>
  );
}
