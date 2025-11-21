import { Link, useLocation } from "wouter";
import { MessageSquare, Brain, Mic, LogOut, Sparkles, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  const navItems = [
    { icon: MessageSquare, label: "Talk", path: "/app" },
    { icon: Mic, label: "EchoSync™", path: "/app/echosync" },
    { icon: Brain, label: "The Synapse", path: "/app/synapse" },
    { icon: Settings, label: "Settings", path: "/app/settings" },
  ];

  return (
    <div className="flex h-screen bg-background overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className="w-20 md:w-64 border-r border-border bg-card/50 flex flex-col justify-between py-6">
        <div className="flex flex-col gap-6">
          <div className="px-6 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="text-lg font-serif font-semibold tracking-tight hidden md:block text-foreground">
              CommuniSync
            </span>
          </div>

          <nav className="px-2 md:px-4 space-y-1">
            {navItems.map((item) => (
              <Link key={item.path} href={item.path}>
                <Button
                  variant="ghost"
                  className={cn(
                    "w-full justify-start gap-3 h-12 rounded-xl transition-all duration-200",
                    location === item.path 
                      ? "bg-primary text-primary-foreground shadow-md shadow-primary/20" 
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                  )}
                >
                  <item.icon className={cn("w-5 h-5", location === item.path && "fill-current")} />
                  <span className="hidden md:block font-medium">{item.label}</span>
                </Button>
              </Link>
            ))}
          </nav>
        </div>

        <div className="px-2 md:px-4">
          <div className="p-4 rounded-xl bg-secondary/50 mb-4 hidden md:block border border-secondary">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
              <span className="text-xs font-medium uppercase tracking-wider opacity-70">Wearable</span>
            </div>
            <p className="text-sm font-medium">LED Matrix: Active</p>
          </div>
          
          <Link href="/">
            <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground hover:text-destructive hover:bg-destructive/10">
              <LogOut className="w-5 h-5" />
              <span className="hidden md:block">Exit</span>
            </Button>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto relative selection:bg-primary/20">
        {children}
      </main>
    </div>
  );
}
