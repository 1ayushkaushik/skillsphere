import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { User } from "@shared/schema";
import { Trophy, Medal, Award } from "lucide-react";

interface LeaderboardRowProps {
  user: User;
  rank: number;
}

export function LeaderboardRow({ user, rank }: LeaderboardRowProps) {
  const initials = user.fullName.split(' ').map(n => n[0]).join('').toUpperCase();
  
  const getMedalIcon = () => {
    if (rank === 1) return <Trophy className="w-6 h-6 text-xp fill-xp" />;
    if (rank === 2) return <Medal className="w-6 h-6 text-muted-foreground" />;
    if (rank === 3) return <Award className="w-6 h-6 text-streak" />;
    return null;
  };
  
  return (
    <div 
      className={`flex items-center gap-4 p-4 rounded-lg ${rank <= 3 ? 'bg-muted/50 border border-border' : 'hover-elevate'}`}
      data-testid={`leaderboard-row-${user.id}`}
    >
      <div className="flex items-center justify-center w-12 h-12">
        {rank <= 3 ? (
          getMedalIcon()
        ) : (
          <span className="text-2xl font-bold text-muted-foreground">
            {rank}
          </span>
        )}
      </div>
      
      <Avatar className="w-12 h-12">
        <AvatarImage src={user.profilePhoto} alt={user.fullName} />
        <AvatarFallback className="text-base font-semibold bg-gradient-to-br from-primary to-info text-primary-foreground">
          {initials}
        </AvatarFallback>
      </Avatar>
      
      <div className="flex-1 min-w-0">
        <h4 className="font-semibold text-foreground truncate" data-testid={`leaderboard-name-${user.id}`}>
          {user.fullName}
        </h4>
        <p className="text-sm text-muted-foreground truncate">{user.school}</p>
      </div>
      
      <div className="flex flex-col items-end gap-1">
        <Badge variant="outline" className="bg-xp/10 text-xp border-xp">
          {user.xp.toLocaleString()} XP
        </Badge>
        <span className="text-xs text-muted-foreground">Level {user.level}</span>
      </div>
    </div>
  );
}
