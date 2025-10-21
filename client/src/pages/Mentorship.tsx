import { useState } from "react";
import { MentorCard } from "@/components/mentors/MentorCard";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, GraduationCap } from "lucide-react";
import { Mentor } from "@shared/schema";
import { useQuery } from "@tanstack/react-query";

export default function Mentorship() {
  const [searchTerm, setSearchTerm] = useState("");
  const [expertiseFilter, setExpertiseFilter] = useState<string>("all");

  const { data: mentors, isLoading } = useQuery<Mentor[]>({
    queryKey: ["/api/mentors"],
  });

  const allExpertise = Array.from(new Set(mentors?.flatMap(m => m.expertise) || []));

  const filteredMentors = mentors?.filter(mentor => {
    const matchesSearch = mentor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         mentor.bio.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         mentor.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesExpertise = expertiseFilter === "all" || mentor.expertise.includes(expertiseFilter);
    
    return matchesSearch && matchesExpertise;
  }) || [];

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-8">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary/10 to-chart-2/10 border-b">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="flex items-center gap-3 mb-4">
            <GraduationCap className="w-10 h-10 text-primary" />
            <h1 className="text-3xl md:text-4xl font-bold font-display text-foreground" data-testid="page-title">
              Mentorship
            </h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Connect with verified mentors and industry experts. Get guidance to accelerate your growth
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Filters */}
        <div className="sticky top-0 z-10 bg-background pb-6 mb-6 border-b">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search mentors by name, title, or bio..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
                data-testid="input-search-mentors"
              />
            </div>
            
            <Select value={expertiseFilter} onValueChange={setExpertiseFilter}>
              <SelectTrigger className="md:w-[220px]" data-testid="select-expertise">
                <SelectValue placeholder="Expertise" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Expertise</SelectItem>
                {allExpertise.slice(0, 10).map((expertise) => (
                  <SelectItem key={expertise} value={expertise}>{expertise}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Results */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-96 bg-muted animate-pulse rounded-xl" />
            ))}
          </div>
        ) : filteredMentors.length === 0 ? (
          <div className="text-center py-16">
            <GraduationCap className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">No mentors found</h3>
            <p className="text-muted-foreground">Try a different search or browse all mentors</p>
          </div>
        ) : (
          <>
            <div className="mb-6 text-sm text-muted-foreground">
              {filteredMentors.length} mentor{filteredMentors.length !== 1 ? 's' : ''} available
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredMentors.map((mentor) => (
                <MentorCard 
                  key={mentor.id} 
                  mentor={mentor}
                  onBookSession={() => console.log('Book session', mentor.id)}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
