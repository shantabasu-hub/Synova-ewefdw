import { Link, useLocation } from "wouter";
import { MessageSquare, Brain, Mic, LogOut, Sparkles, Settings, ChevronDown, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { useTranslations } from "@/hooks/use-translations";
import { Language } from "@/lib/translations";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useState } from "react";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [ledColor, setLedColor] = useState<'red' | 'green' | 'yellow'>('green');
  const { language, setLanguage, t } = useTranslations();

  const navItems = [
    { icon: MessageSquare, label: t('app.talk'), path: "/app" },
    { icon: Mic, label: t('app.echosync'), path: "/app/echosync" },
    { icon: Brain, label: t('app.synapse'), path: "/app/synapse" },
    { icon: Settings, label: t('app.settings'), path: "/app/settings" },
  ];

  const languages: { code: Language; name: string; flag: string }[] = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
    { code: 'pt', name: 'Português', flag: '🇵🇹' },
    { code: 'it', name: 'Italiano', flag: '🇮🇹' },
    { code: 'ja', name: '日本語', flag: '🇯🇵' },
    { code: 'zh-CN', name: '简体中文', flag: '🇨🇳' },
    { code: 'zh-TW', name: '繁體中文', flag: '🇹🇼' },
    { code: 'ko', name: '한국어', flag: '🇰🇷' },
    { code: 'th', name: 'ไทย', flag: '🇹🇭' },
    { code: 'ru', name: 'Русский', flag: '🇷🇺' },
    { code: 'ar', name: 'العربية', flag: '🇸🇦' },
    { code: 'hi', name: 'हिंदी', flag: '🇮🇳' },
  ];

  const ledColors = {
    green: "bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]",
    red: "bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.6)]",
    yellow: "bg-yellow-500 shadow-[0_0_8px_rgba(234,179,8,0.6)]"
  };

  const currentLang = languages.find(l => l.code === language);

  return (
    <div className="flex h-screen bg-background overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className="w-20 md:w-64 border-r border-border bg-card/50 flex flex-col justify-between py-6">
        <div className="flex flex-col gap-6">
          <div className="px-6 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="text-lg font-serif font-bold tracking-tight hidden md:block text-foreground bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/70">
              Synova
            </span>
          </div>

          {/* Language Selector - Prominent */}
          <div className="px-2 md:px-4">
            <div className="p-3 rounded-xl bg-primary/10 border-2 border-primary/30 hidden md:block">
              <div className="flex items-center gap-2 mb-2">
                <Globe className="w-4 h-4 text-primary" />
                <span className="text-xs font-bold uppercase tracking-wider text-primary">{t('app.language')}</span>
              </div>
              <Select value={language} onValueChange={(val) => setLanguage(val as Language)}>
                <SelectTrigger className="w-full h-10 bg-primary/20 border-primary/30 text-sm font-semibold">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {languages.map((lang) => (
                    <SelectItem key={lang.code} value={lang.code} className="font-semibold">
                      <span className="mr-2">{lang.flag}</span>
                      {lang.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Mobile Language Selector */}
            <div className="md:hidden">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="w-full h-10 rounded-lg hover:bg-primary/10">
                    <Globe className="w-5 h-5 text-primary" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start">
                  {languages.map((lang) => (
                    <DropdownMenuItem key={lang.code} onClick={() => setLanguage(lang.code)}>
                      <span className="mr-2">{lang.flag}</span>
                      {lang.name}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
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

        {/* LED Wearable - Desktop */}
        <div className="px-2 md:px-4">
          <div className="p-4 rounded-xl bg-secondary/50 mb-4 hidden md:block border border-secondary">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className={cn("w-2 h-2 rounded-full animate-pulse transition-colors duration-300", ledColors[ledColor])} />
                <span className="text-xs font-medium uppercase tracking-wider opacity-70">Wearable</span>
              </div>
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-6 w-6 rounded-full hover:bg-background/50">
                    <ChevronDown className="w-3 h-3 text-muted-foreground" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => setLedColor('green')}>
                    <div className="w-2 h-2 rounded-full bg-green-500 mr-2" /> Green (Active)
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setLedColor('yellow')}>
                    <div className="w-2 h-2 rounded-full bg-yellow-500 mr-2" /> Yellow (Standby)
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setLedColor('red')}>
                    <div className="w-2 h-2 rounded-full bg-red-500 mr-2" /> Red (Busy)
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            <p className="text-sm font-medium">LED Matrix: On</p>
          </div>

          {/* LED Wearable - Mobile */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="w-full h-10 rounded-lg hover:bg-primary/10 md:hidden mb-4 border-2 border-secondary/50">
                <div className={cn("w-2 h-2 rounded-full animate-pulse transition-colors duration-300", ledColors[ledColor])} />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-40">
              <div className="px-2 py-1 text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">LED Wearable</div>
              <DropdownMenuItem onClick={() => setLedColor('green')}>
                <div className="w-2 h-2 rounded-full bg-green-500 mr-2" /> Green (Active)
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setLedColor('yellow')}>
                <div className="w-2 h-2 rounded-full bg-yellow-500 mr-2" /> Yellow (Standby)
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setLedColor('red')}>
                <div className="w-2 h-2 rounded-full bg-red-500 mr-2" /> Red (Busy)
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          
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
