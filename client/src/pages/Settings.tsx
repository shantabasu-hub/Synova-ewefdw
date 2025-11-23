import { useState } from "react";
import { Volume2, Moon, Sun, Zap, Languages, RotateCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useTranslations } from "@/hooks/use-translations";
import { useSpeech } from "@/hooks/use-speech";
import { cn } from "@/lib/utils";

export default function Settings() {
  const { t, language } = useTranslations();
  const { settings, setSettings } = useSpeech();
  const [darkMode, setDarkMode] = useState(false);

  const handleReset = () => {
    setSettings({
      pitch: 1,
      rate: 1,
      volume: 1,
      timbre: 1,
      preset: 'natural',
      lang: 'en-US'
    });
  };

  return (
    <div className="h-[calc(100vh-2rem)] p-4 md:p-8">
      <ScrollArea className="h-full">
        <div className="max-w-2xl mx-auto pr-4 space-y-6">
          {/* Header */}
          <div className="space-y-2">
            <h1 className="text-4xl font-serif font-bold text-foreground">Settings</h1>
            <p className="text-muted-foreground">Customize your Synova experience</p>
          </div>

          {/* Voice Settings */}
          <Card className="border-border/50 bg-card/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Volume2 className="w-5 h-5 text-primary" />
                Voice Settings
              </CardTitle>
              <CardDescription>Adjust how Synova speaks</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Volume */}
              <div className="space-y-2">
                <Label className="text-base font-semibold">Volume: {Math.round(settings.volume * 100)}%</Label>
                <input 
                  type="range" 
                  min="0" 
                  max="1" 
                  step="0.1" 
                  value={settings.volume}
                  onChange={(e) => setSettings({...settings, volume: parseFloat(e.target.value)})}
                  className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer accent-primary"
                />
                <p className="text-xs text-muted-foreground">How loud the voice speaks</p>
              </div>

              {/* Speed */}
              <div className="space-y-2">
                <Label className="text-base font-semibold">Speed: {settings.rate.toFixed(1)}x</Label>
                <input 
                  type="range" 
                  min="0.5" 
                  max="2" 
                  step="0.1" 
                  value={settings.rate}
                  onChange={(e) => setSettings({...settings, rate: parseFloat(e.target.value)})}
                  className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer accent-primary"
                />
                <p className="text-xs text-muted-foreground">How fast the voice speaks</p>
              </div>

              {/* Pitch */}
              <div className="space-y-2">
                <Label className="text-base font-semibold">Pitch: {settings.pitch.toFixed(1)}</Label>
                <input 
                  type="range" 
                  min="0.5" 
                  max="2" 
                  step="0.1" 
                  value={settings.pitch}
                  onChange={(e) => setSettings({...settings, pitch: parseFloat(e.target.value)})}
                  className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer accent-primary"
                />
                <p className="text-xs text-muted-foreground">Higher = higher pitch, Lower = deeper voice</p>
              </div>

              {/* Reset Button */}
              <Button 
                onClick={handleReset}
                variant="outline"
                className="w-full gap-2"
              >
                <RotateCw className="w-4 h-4" />
                Reset Voice to Default
              </Button>
            </CardContent>
          </Card>

          {/* Display Settings */}
          <Card className="border-border/50 bg-card/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sun className="w-5 h-5 text-primary" />
                Display Settings
              </CardTitle>
              <CardDescription>Personalize your interface</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-lg bg-background/50">
                <div className="flex items-center gap-3">
                  {darkMode ? <Moon className="w-5 h-5 text-primary" /> : <Sun className="w-5 h-5 text-primary" />}
                  <div>
                    <p className="font-semibold">{darkMode ? 'Dark Mode' : 'Light Mode'}</p>
                    <p className="text-xs text-muted-foreground">Currently {darkMode ? 'enabled' : 'disabled'}</p>
                  </div>
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => setDarkMode(!darkMode)}
                  className="rounded-full"
                >
                  {darkMode ? 'Light' : 'Dark'}
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">Tip: Dark mode coming soon! We're using a beautiful light blue theme right now.</p>
            </CardContent>
          </Card>

          {/* Accessibility Settings */}
          <Card className="border-border/50 bg-card/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-primary" />
                Accessibility
              </CardTitle>
              <CardDescription>Make Synova work better for you</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-lg bg-background/50">
                <div>
                  <p className="font-semibold">Capitals = Louder & Faster</p>
                  <p className="text-xs text-muted-foreground">Type in CAPS for emphasis</p>
                </div>
                <span className="text-sm font-bold text-primary bg-primary/20 px-3 py-1 rounded-full">Active</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-background/50">
                <div>
                  <p className="font-semibold">Quick Phrases</p>
                  <p className="text-xs text-muted-foreground">One-tap access to common messages</p>
                </div>
                <span className="text-sm font-bold text-primary bg-primary/20 px-3 py-1 rounded-full">Active</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-background/50">
                <div>
                  <p className="font-semibold">Sound Effects</p>
                  <p className="text-xs text-muted-foreground">Expressive audio cues</p>
                </div>
                <span className="text-sm font-bold text-primary bg-primary/20 px-3 py-1 rounded-full">Active</span>
              </div>
            </CardContent>
          </Card>

          {/* Language Info */}
          <Card className="border-border/50 bg-card/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Languages className="w-5 h-5 text-primary" />
                Language & Localization
              </CardTitle>
              <CardDescription>Change language anytime from the sidebar</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="p-4 rounded-lg bg-background/50 border border-border/50">
                <p className="font-semibold mb-2">Current Language</p>
                <p className="text-sm text-muted-foreground">
                  {language === 'en' ? 'English (US)' : 
                   language === 'es' ? 'Spanish' :
                   language === 'fr' ? 'French' :
                   language === 'de' ? 'German' :
                   language === 'pt' ? 'Portuguese' :
                   language === 'it' ? 'Italian' :
                   language === 'ja' ? 'Japanese' :
                   language === 'zh-CN' ? 'Simplified Chinese' :
                   language === 'zh-TW' ? 'Traditional Chinese' :
                   language === 'ko' ? 'Korean' :
                   language === 'th' ? 'Thai' :
                   language === 'ru' ? 'Russian' :
                   language === 'ar' ? 'Arabic' :
                   language === 'hi' ? 'Hindi' : 'Unknown'}
                </p>
                <p className="text-xs text-muted-foreground mt-2">
                  Synova supports 14 languages with full UI translation, including right-to-left languages.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* About */}
          <Card className="border-border/50 bg-card/50">
            <CardHeader>
              <CardTitle>About Synova</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-sm font-semibold">Version</p>
                <p className="text-sm text-muted-foreground">1.0.0</p>
              </div>
              <div>
                <p className="text-sm font-semibold">Purpose</p>
                <p className="text-sm text-muted-foreground">A fast, expressive communication tool for people with speech impairments, powered by pre-typed phrases and natural voice synthesis.</p>
              </div>
              <div>
                <p className="text-sm font-semibold">Features</p>
                <ul className="text-sm text-muted-foreground list-disc list-inside space-y-1">
                  <li>Grammar-focused word bank</li>
                  <li>Natural sound effects</li>
                  <li>Customizable voice settings</li>
                  <li>14 language support</li>
                  <li>LED wearable status indicator</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </ScrollArea>
    </div>
  );
}
