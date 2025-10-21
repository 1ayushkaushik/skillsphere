import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, DollarSign, Heart, MapPin, ExternalLink } from "lucide-react";
import { Scholarship } from "@shared/schema";
import { format, differenceInDays } from "date-fns";

interface ScholarshipCardProps {
  scholarship: Scholarship;
  isBookmarked?: boolean;
  onBookmarkToggle?: () => void;
}

export function ScholarshipCard({ scholarship, isBookmarked = false, onBookmarkToggle }: ScholarshipCardProps) {
  const daysUntilDeadline = differenceInDays(new Date(scholarship.deadline), new Date());
  const isUrgent = daysUntilDeadline <= 14 && daysUntilDeadline > 0;
  
  return (
    <Card className="hover-elevate transition-all duration-200 relative" data-testid={`scholarship-card-${scholarship.id}`}>
      <div className="absolute top-4 right-4 z-10">
        <Button
          size="icon"
          variant="ghost"
          onClick={onBookmarkToggle}
          data-testid={`button-bookmark-${scholarship.id}`}
          className={isBookmarked ? "text-destructive" : "text-muted-foreground"}
        >
          <Heart className={`w-5 h-5 ${isBookmarked ? 'fill-current' : ''}`} />
        </Button>
      </div>
      
      <CardHeader className="pb-3">
        <div className="flex items-start gap-3 mb-2">
          <Badge 
            variant="outline" 
            className={isUrgent ? "bg-streak/20 text-streak border-streak" : "bg-info/20 text-info border-info"}
          >
            {daysUntilDeadline > 0 ? `${daysUntilDeadline} days left` : 'Expired'}
          </Badge>
          <Badge variant="outline" className="bg-card">
            {scholarship.academicLevel}
          </Badge>
        </div>
        
        <h3 className="font-semibold text-lg text-foreground line-clamp-2 pr-8" data-testid={`scholarship-title-${scholarship.id}`}>
          {scholarship.title}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-2">
          {scholarship.description}
        </p>
      </CardHeader>
      
      <CardContent className="space-y-3 pb-4">
        <div className="flex items-center gap-2">
          <DollarSign className="w-4 h-4 text-xp" />
          <span className="text-base font-semibold text-xp" data-testid={`scholarship-amount-${scholarship.id}`}>
            {scholarship.amount}
          </span>
        </div>
        
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="w-4 h-4" />
          <span>{scholarship.country}</span>
        </div>
        
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="w-4 h-4" />
          <span>Deadline: {format(new Date(scholarship.deadline), "MMM d, yyyy")}</span>
        </div>
        
        {scholarship.eligibility.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-2">
            {scholarship.eligibility.slice(0, 3).map((criterion, idx) => (
              <Badge key={idx} variant="secondary" className="text-xs">
                {criterion}
              </Badge>
            ))}
            {scholarship.eligibility.length > 3 && (
              <Badge variant="secondary" className="text-xs">
                +{scholarship.eligibility.length - 3} more
              </Badge>
            )}
          </div>
        )}
      </CardContent>
      
      <CardFooter className="pt-4 border-t">
        <Button variant="outline" className="w-full" data-testid={`button-learn-more-${scholarship.id}`}>
          Learn More
          <ExternalLink className="w-4 h-4 ml-2" />
        </Button>
      </CardFooter>
    </Card>
  );
}
