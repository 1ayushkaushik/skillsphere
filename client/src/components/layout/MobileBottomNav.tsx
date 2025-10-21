import { Home, Trophy, BookOpen, Users, User as UserIcon } from "lucide-react";
import { useLocation } from "wouter";
import { Link } from "wouter";

const navItems = [
  { title: "Home", url: "/", icon: Home },
  { title: "Contests", url: "/contests", icon: Trophy },
  { title: "Learn", url: "/learning", icon: BookOpen },
  { title: "Network", url: "/network", icon: Users },
  { title: "Profile", url: "/profile", icon: UserIcon },
];

export function MobileBottomNav() {
  const [location] = useLocation();
  
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border z-50 safe-area-bottom">
      <div className="flex items-center justify-around h-16 px-2">
        {navItems.map((item) => {
          const isActive = location === item.url;
          const Icon = item.icon;
          
          return (
            <Link 
              key={item.url} 
              href={item.url}
              className={`flex flex-col items-center justify-center flex-1 h-full gap-1 transition-colors ${
                isActive 
                  ? "text-primary" 
                  : "text-muted-foreground hover-elevate"
              }`}
              data-testid={`nav-${item.title.toLowerCase()}`}
            >
              <Icon className={`w-6 h-6 ${isActive ? 'fill-primary/20' : ''}`} />
              <span className="text-xs font-medium">{item.title}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
