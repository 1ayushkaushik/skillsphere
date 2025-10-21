import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/layout/AppSidebar";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import Home from "@/pages/Home";
import Contests from "@/pages/Contests";
import Learning from "@/pages/Learning";
import Network from "@/pages/Network";
import Scholarships from "@/pages/Scholarships";
import Mentorship from "@/pages/Mentorship";
import Messages from "@/pages/Messages";
import Profile from "@/pages/Profile";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/contests" component={Contests} />
      <Route path="/learning" component={Learning} />
      <Route path="/network" component={Network} />
      <Route path="/scholarships" component={Scholarships} />
      <Route path="/mentorship" component={Mentorship} />
      <Route path="/messages" component={Messages} />
      <Route path="/profile" component={Profile} />
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <SidebarProvider style={style as React.CSSProperties}>
          <div className="flex h-screen w-full">
            <AppSidebar />
            <div className="flex flex-col flex-1 overflow-hidden">
              <header className="flex items-center justify-between p-4 border-b md:block hidden">
                <SidebarTrigger data-testid="button-sidebar-toggle" />
                <div className="ml-auto">
                  <ThemeToggle />
                </div>
              </header>
              
              <header className="flex items-center justify-between p-4 border-b md:hidden">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-info flex items-center justify-center">
                    <span className="text-lg font-bold text-primary-foreground">S</span>
                  </div>
                  <span className="text-xl font-bold font-display text-foreground">SkillSphere</span>
                </div>
                <ThemeToggle />
              </header>
              
              <main className="flex-1 overflow-y-auto">
                <Router />
              </main>
            </div>
          </div>
          <MobileBottomNav />
        </SidebarProvider>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}
