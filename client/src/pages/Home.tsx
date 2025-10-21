import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Trophy, Users, BookOpen, GraduationCap, DollarSign, TrendingUp } from "lucide-react";
import heroImage from "@assets/generated_images/Students_collaborating_with_gamification_elements_36239108.png";
import { Link } from "wouter";

const features = [
  {
    icon: Trophy,
    title: "Contest Hub",
    description: "Discover and register for contests across STEM, Arts, Sports, Coding, and more",
    color: "text-chart-1",
    bgColor: "bg-chart-1/10",
  },
  {
    icon: Users,
    title: "Student Network",
    description: "Connect with peers, showcase your achievements, and build your portfolio",
    color: "text-info",
    bgColor: "bg-info/10",
  },
  {
    icon: BookOpen,
    title: "Learning Paths",
    description: "Follow curated roadmaps with video resources and earn XP as you progress",
    color: "text-success",
    bgColor: "bg-success/10",
  },
  {
    icon: GraduationCap,
    title: "Mentorship",
    description: "Get guidance from verified mentors and industry experts",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: DollarSign,
    title: "Scholarships",
    description: "Find and bookmark scholarships that match your academic goals",
    color: "text-xp",
    bgColor: "bg-xp/10",
  },
  {
    icon: TrendingUp,
    title: "Gamification",
    description: "Earn XP, level up, maintain streaks, and unlock achievement badges",
    color: "text-streak",
    bgColor: "bg-streak/10",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-[500px] md:h-[600px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/40" />
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold font-display text-foreground mb-4" data-testid="hero-title">
            Level Up Your
            <span className="bg-gradient-to-r from-primary to-info bg-clip-text text-transparent"> Student Journey</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Discover contests, connect with peers, access curated learning roadmaps, find scholarships, and get mentorship—all in one gamified platform
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/contests">
              <Button size="lg" data-testid="button-explore-contests">
                <Trophy className="w-5 h-5 mr-2" />
                Explore Contests
              </Button>
            </Link>
            <Link href="/network">
              <Button size="lg" variant="outline" data-testid="button-join-network">
                <Users className="w-5 h-5 mr-2" />
                Join Network
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-4">
            Everything You Need to Succeed
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            SkillSphere combines powerful features with gamification to make your learning journey engaging and rewarding
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="hover-elevate transition-all duration-200" data-testid={`feature-card-${index}`}>
                <CardHeader className="pb-3">
                  <div className={`w-12 h-12 rounded-lg ${feature.bgColor} flex items-center justify-center mb-3`}>
                    <Icon className={`w-6 h-6 ${feature.color}`} />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">{feature.title}</h3>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-primary/10 to-info/10 border-y">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join thousands of students already leveling up their skills and building connections
          </p>
          <Link href="/profile">
            <Button size="lg" data-testid="button-get-started">
              Get Started Now
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
