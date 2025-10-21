import { useState } from "react";
import { StudentProfileCard } from "@/components/network/StudentProfileCard";
import { Input } from "@/components/ui/input";
import { Search, Users } from "lucide-react";
import { User } from "@shared/schema";
import { useQuery } from "@tanstack/react-query";

export default function Network() {
  const [searchTerm, setSearchTerm] = useState("");

  const { data: users, isLoading } = useQuery<User[]>({
    queryKey: ["/api/users"],
  });

  const filteredUsers = users?.filter(user => 
    user.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.school?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.bio?.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-8">
      {/* Header */}
      <div className="bg-gradient-to-br from-info/10 to-primary/10 border-b">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="flex items-center gap-3 mb-4">
            <Users className="w-10 h-10 text-info" />
            <h1 className="text-3xl md:text-4xl font-bold font-display text-foreground" data-testid="page-title">
              Student Network
            </h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Connect with fellow students, share achievements, and build your professional network
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Search */}
        <div className="sticky top-0 z-10 bg-background pb-6 mb-6 border-b">
          <div className="relative max-w-2xl">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search students by name, school, or bio..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
              data-testid="input-search-students"
            />
          </div>
        </div>

        {/* Results */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-80 bg-muted animate-pulse rounded-xl" />
            ))}
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="text-center py-16">
            <Users className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">No students found</h3>
            <p className="text-muted-foreground">Try a different search term or explore all students</p>
          </div>
        ) : (
          <>
            <div className="mb-6 text-sm text-muted-foreground">
              {filteredUsers.length} student{filteredUsers.length !== 1 ? 's' : ''} found
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredUsers.map((user) => (
                <StudentProfileCard 
                  key={user.id} 
                  user={user}
                  onConnect={() => console.log('Connect', user.id)}
                  onMessage={() => console.log('Message', user.id)}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
