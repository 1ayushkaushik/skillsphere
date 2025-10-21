import { useState } from "react";
import { ScholarshipCard } from "@/components/scholarships/ScholarshipCard";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, DollarSign } from "lucide-react";
import { Scholarship } from "@shared/schema";
import { useQuery } from "@tanstack/react-query";

export default function Scholarships() {
  const [searchTerm, setSearchTerm] = useState("");
  const [academicLevelFilter, setAcademicLevelFilter] = useState<string>("all");
  const [countryFilter, setCountryFilter] = useState<string>("all");

  const { data: scholarships, isLoading } = useQuery<Scholarship[]>({
    queryKey: ["/api/scholarships"],
  });

  const filteredScholarships = scholarships?.filter(scholarship => {
    const matchesSearch = scholarship.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         scholarship.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLevel = academicLevelFilter === "all" || scholarship.academicLevel === academicLevelFilter;
    const matchesCountry = countryFilter === "all" || scholarship.country === countryFilter;
    
    return matchesSearch && matchesLevel && matchesCountry;
  }) || [];

  const countries = Array.from(new Set(scholarships?.map(s => s.country) || []));

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-8">
      {/* Header */}
      <div className="bg-gradient-to-br from-xp/10 to-streak/10 border-b">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="flex items-center gap-3 mb-4">
            <DollarSign className="w-10 h-10 text-xp" />
            <h1 className="text-3xl md:text-4xl font-bold font-display text-foreground" data-testid="page-title">
              Scholarships
            </h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Find and bookmark scholarships that match your academic goals and eligibility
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
                placeholder="Search scholarships..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
                data-testid="input-search-scholarships"
              />
            </div>
            
            <Select value={academicLevelFilter} onValueChange={setAcademicLevelFilter}>
              <SelectTrigger className="md:w-[180px]" data-testid="select-academic-level">
                <SelectValue placeholder="Academic Level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Levels</SelectItem>
                <SelectItem value="School">School</SelectItem>
                <SelectItem value="College">College</SelectItem>
                <SelectItem value="Graduate">Graduate</SelectItem>
              </SelectContent>
            </Select>

            <Select value={countryFilter} onValueChange={setCountryFilter}>
              <SelectTrigger className="md:w-[180px]" data-testid="select-country">
                <SelectValue placeholder="Country" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Countries</SelectItem>
                {countries.map((country) => (
                  <SelectItem key={country} value={country}>{country}</SelectItem>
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
        ) : filteredScholarships.length === 0 ? (
          <div className="text-center py-16">
            <DollarSign className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">No scholarships found</h3>
            <p className="text-muted-foreground">Try adjusting your filters or check back later</p>
          </div>
        ) : (
          <>
            <div className="mb-6 text-sm text-muted-foreground">
              Showing {filteredScholarships.length} scholarship{filteredScholarships.length !== 1 ? 's' : ''}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredScholarships.map((scholarship) => (
                <ScholarshipCard 
                  key={scholarship.id} 
                  scholarship={scholarship}
                  onBookmarkToggle={() => console.log('Bookmark', scholarship.id)}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
