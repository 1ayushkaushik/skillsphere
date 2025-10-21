import { useState } from "react";
import { ContestCard } from "@/components/contests/ContestCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Filter, Trophy } from "lucide-react";
import { Contest } from "@shared/schema";
import { useQuery } from "@tanstack/react-query";

export default function Contests() {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [ageGroupFilter, setAgeGroupFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const { data: contests, isLoading } = useQuery<Contest[]>({
    queryKey: ["/api/contests"],
  });

  const filteredContests = contests?.filter(contest => {
    const matchesSearch = contest.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         contest.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === "all" || contest.category === categoryFilter;
    const matchesAgeGroup = ageGroupFilter === "all" || contest.ageGroup === ageGroupFilter;
    const matchesStatus = statusFilter === "all" || 
                         (statusFilter === "open" && contest.isRegistrationOpen) ||
                         (statusFilter === "closed" && !contest.isRegistrationOpen);
    
    return matchesSearch && matchesCategory && matchesAgeGroup && matchesStatus;
  }) || [];

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-8">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary/10 to-info/10 border-b">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="flex items-center gap-3 mb-4">
            <Trophy className="w-10 h-10 text-primary" />
            <h1 className="text-3xl md:text-4xl font-bold font-display text-foreground" data-testid="page-title">
              Contest Hub
            </h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Discover and register for contests across multiple fields. Build your portfolio and earn recognition!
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
                placeholder="Search contests..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
                data-testid="input-search-contests"
              />
            </div>
            
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="md:w-[180px]" data-testid="select-category">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="STEM">STEM</SelectItem>
                <SelectItem value="Arts">Arts</SelectItem>
                <SelectItem value="Sports">Sports</SelectItem>
                <SelectItem value="Coding">Coding</SelectItem>
                <SelectItem value="Debate">Debate</SelectItem>
              </SelectContent>
            </Select>

            <Select value={ageGroupFilter} onValueChange={setAgeGroupFilter}>
              <SelectTrigger className="md:w-[180px]" data-testid="select-age-group">
                <SelectValue placeholder="Age Group" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Ages</SelectItem>
                <SelectItem value="13-18">13-18</SelectItem>
                <SelectItem value="College">College</SelectItem>
                <SelectItem value="Graduate">Graduate</SelectItem>
              </SelectContent>
            </Select>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="md:w-[180px]" data-testid="select-status">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="open">Open</SelectItem>
                <SelectItem value="closed">Closed</SelectItem>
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
        ) : filteredContests.length === 0 ? (
          <div className="text-center py-16">
            <Trophy className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">No contests found</h3>
            <p className="text-muted-foreground">Try adjusting your filters or check back later for new opportunities</p>
          </div>
        ) : (
          <>
            <div className="mb-6 text-sm text-muted-foreground">
              Showing {filteredContests.length} contest{filteredContests.length !== 1 ? 's' : ''}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredContests.map((contest) => (
                <ContestCard key={contest.id} contest={contest} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
