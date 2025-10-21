import { useState } from "react";
import { LearningPathCard } from "@/components/learning/LearningPathCard";
import { Button } from "@/components/ui/button";
import { BookOpen, Code, Music, Palette, Bot, Mic } from "lucide-react";
import { LearningPath } from "@shared/schema";
import { useQuery } from "@tanstack/react-query";

const fieldIcons: Record<string, any> = {
  "Coding": Code,
  "Music": Music,
  "Design": Palette,
  "Robotics": Bot,
  "Public Speaking": Mic,
};

const fields = ["All", "Coding", "Music", "Design", "Robotics", "Public Speaking"];

export default function Learning() {
  const [selectedField, setSelectedField] = useState("All");

  const { data: learningPaths, isLoading } = useQuery<LearningPath[]>({
    queryKey: ["/api/learning-paths"],
  });

  const filteredPaths = learningPaths?.filter(path => 
    selectedField === "All" || path.field === selectedField
  ) || [];

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-8">
      {/* Header */}
      <div className="bg-gradient-to-br from-success/10 to-chart-2/10 border-b">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="flex items-center gap-3 mb-4">
            <BookOpen className="w-10 h-10 text-success" />
            <h1 className="text-3xl md:text-4xl font-bold font-display text-foreground" data-testid="page-title">
              Learning Paths
            </h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Follow curated roadmaps, access video resources, and earn XP as you progress through your learning journey
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Field Filter */}
        <div className="sticky top-0 z-10 bg-background pb-6 mb-6 border-b">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {fields.map((field) => {
              const Icon = fieldIcons[field] || BookOpen;
              const isSelected = selectedField === field;
              
              return (
                <Button
                  key={field}
                  variant={isSelected ? "default" : "outline"}
                  onClick={() => setSelectedField(field)}
                  className="whitespace-nowrap"
                  data-testid={`button-filter-${field.toLowerCase()}`}
                >
                  {field !== "All" && <Icon className="w-4 h-4 mr-2" />}
                  {field}
                </Button>
              );
            })}
          </div>
        </div>

        {/* Results */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-96 bg-muted animate-pulse rounded-xl" />
            ))}
          </div>
        ) : filteredPaths.length === 0 ? (
          <div className="text-center py-16">
            <BookOpen className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">No learning paths found</h3>
            <p className="text-muted-foreground">Check back soon for new courses in this field</p>
          </div>
        ) : (
          <>
            <div className="mb-6 text-sm text-muted-foreground">
              {filteredPaths.length} learning path{filteredPaths.length !== 1 ? 's' : ''} available
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPaths.map((path) => (
                <LearningPathCard 
                  key={path.id} 
                  learningPath={path}
                  onStart={() => console.log('Start learning', path.id)}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
