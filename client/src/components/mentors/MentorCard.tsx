import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ShieldCheck, Star, Users, Calendar } from "lucide-react";
import { Mentor } from "@shared/schema";

interface MentorCardProps {
  mentor: Mentor;
  onBookSession?: () => void;
}

export function MentorCard({ mentor, onBookSession }: MentorCardProps) {
  const initials = mentor.name.split(' ').map(n => n[0]).join('').toUpperCase();
  
  return (
    <Card className="hover-elevate transition-all duration-200" data-testid={`mentor-card-${mentor.id}`}>
      <CardHeader className="pb-4">
        <div className="flex items-start gap-4">
          <Avatar className="w-16 h-16">
            <AvatarImage src={mentor.profilePhoto} alt={mentor.name} />
            <AvatarFallback className="text-lg font-semibold bg-gradient-to-br from-primary to-info text-primary-foreground">
              {initials}
            </AvatarFallback>
          </Avatar>
          
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-semibold text-lg text-foreground" data-testid={`mentor-name-${mentor.id}`}>
                {mentor.name}
              </h3>
              {mentor.verified && (
                <ShieldCheck className="w-5 h-5 text-success" title="Verified Mentor" />
              )}
            </div>
            <p className="text-sm text-muted-foreground">{mentor.title}</p>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4 pb-4">
        <p className="text-sm text-foreground line-clamp-3">
          {mentor.bio}
        </p>
        
        <div className="flex flex-wrap gap-1.5">
          {mentor.expertise.slice(0, 4).map((skill, idx) => (
            <Badge key={idx} variant="secondary" className="text-xs">
              {skill}
            </Badge>
          ))}
          {mentor.expertise.length > 4 && (
            <Badge variant="secondary" className="text-xs">
              +{mentor.expertise.length - 4}
            </Badge>
          )}
        </div>
        
        <div className="flex items-center justify-between pt-2 border-t">
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Star className="w-4 h-4 fill-xp text-xp" />
            <span className="font-medium">{mentor.rating.toFixed(1)}</span>
          </div>
          
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Users className="w-4 h-4" />
            <span>{mentor.studentsMentored}+ students</span>
          </div>
        </div>
      </CardContent>
      
      <CardFooter className="pt-4 border-t">
        <Button 
          className="w-full" 
          onClick={onBookSession}
          data-testid={`button-book-session-${mentor.id}`}
        >
          <Calendar className="w-4 h-4 mr-2" />
          Book Session
        </Button>
      </CardFooter>
    </Card>
  );
}
