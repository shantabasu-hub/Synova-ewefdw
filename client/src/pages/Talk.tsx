import { useState } from "react";
import { Mic, Play, Volume2, Smile, Frown, Laugh, Meh, Heart, ThumbsUp, Coffee, Clock, Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

export default function Talk() {
  const [text, setText] = useState("");
  const [pitch, setPitch] = useState([50]);
  const [speed, setSpeed] = useState([50]);

  const quickPhrases = [
    { icon: Sun, label: "Good Morning" },
    { icon: Moon, label: "Good Night" },
    { icon: Coffee, label: "I need water" },
    { icon: ThumbsUp, label: "Thank you" },
    { icon: Clock, label: "Wait a moment" },
    { icon: Heart, label: "I love you" },
  ];

  const soundEffects = [
    { icon: Laugh, label: "Laugh", color: "hover:bg-yellow-100 hover:text-yellow-600 hover:border-yellow-200" },
    { icon: Meh, label: "Sigh", color: "hover:bg-blue-100 hover:text-blue-600 hover:border-blue-200" },
    { icon: Smile, label: "Giggle", color: "hover:bg-pink-100 hover:text-pink-600 hover:border-pink-200" },
    { icon: Frown, label: "Pfftt", color: "hover:bg-orange-100 hover:text-orange-600 hover:border-orange-200" },
  ];

  return (
    <div className="h-full flex flex-col md:flex-row">
      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col h-full p-4 md:p-8 gap-6">
        
        {/* Input Area */}
        <div className="flex-1 bg-card rounded-3xl shadow-sm border border-border p-6 flex flex-col gap-4 relative overflow-hidden">
           <textarea
            className="w-full h-full bg-transparent resize-none border-none focus:ring-0 text-3xl md:text-5xl font-serif placeholder:text-muted-foreground/30 outline-none"
            placeholder="Type to speak..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          
          <div className="flex justify-between items-end">
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" className="rounded-full">
                <Volume2 className="w-5 h-5 text-muted-foreground" />
              </Button>
            </div>
            <Button 
              size="lg" 
              className="rounded-full h-16 px-8 text-lg shadow-lg shadow-primary/25 hover:scale-105 transition-transform"
            >
              <Play className="w-6 h-6 mr-2 fill-current" /> Speak
            </Button>
          </div>
        </div>

        {/* Quick Phrases Grid */}
        <div className="h-1/3">
          <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-4 px-1">Quick Phrases</h3>
          <ScrollArea className="h-full w-full rounded-2xl">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 pb-4">
              {quickPhrases.map((phrase, idx) => (
                <Button 
                  key={idx} 
                  variant="outline" 
                  className="h-24 flex flex-col gap-2 rounded-2xl border-2 hover:border-primary hover:bg-primary/5 transition-all"
                  onClick={() => setText(phrase.label)}
                >
                  <phrase.icon className="w-6 h-6 mb-1 opacity-50" />
                  <span className="text-sm font-medium whitespace-normal text-center leading-tight">{phrase.label}</span>
                </Button>
              ))}
              {/* Add more placeholder buttons */}
              {[...Array(6)].map((_, i) => (
                <Button key={`empty-${i}`} variant="ghost" className="h-24 rounded-2xl border-2 border-dashed border-border opacity-50 hover:opacity-100">
                  <span className="text-2xl text-muted-foreground">+</span>
                </Button>
              ))}
            </div>
          </ScrollArea>
        </div>
      </div>

      {/* Right Sidebar - Controls */}
      <div className="w-full md:w-80 bg-card/50 border-l border-border p-6 flex flex-col gap-8 overflow-y-auto">
        
        {/* Sound Board */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Smile className="w-4 h-4 text-primary" />
            <h3 className="text-sm font-bold uppercase tracking-widest">Sound Board</h3>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {soundEffects.map((effect, idx) => (
              <Button 
                key={idx}
                variant="outline"
                className={cn(
                  "h-20 flex flex-col items-center justify-center gap-2 rounded-xl border-2 transition-all duration-200",
                  effect.color
                )}
              >
                <effect.icon className="w-6 h-6" />
                <span className="text-xs font-medium">{effect.label}</span>
              </Button>
            ))}
          </div>
        </div>

        {/* EchoSync Controls */}
        <div className="space-y-6 p-6 bg-secondary/20 rounded-2xl border border-secondary/50">
          <div className="flex items-center gap-2 mb-2">
            <Mic className="w-4 h-4 text-primary" />
            <h3 className="text-sm font-bold uppercase tracking-widest">EchoSync™</h3>
          </div>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-medium">
                <span>Pitch</span>
                <span className="text-muted-foreground">{pitch}%</span>
              </div>
              <Slider value={pitch} onValueChange={setPitch} max={100} step={1} />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-medium">
                <span>Tone Warmth</span>
                <span className="text-muted-foreground">{speed}%</span>
              </div>
              <Slider value={speed} onValueChange={setSpeed} max={100} step={1} />
            </div>
          </div>
          
          <div className="pt-2">
             <label className="text-xs font-medium mb-2 block">Voice Preset</label>
             <select className="w-full p-2 rounded-lg bg-background border border-input text-sm outline-none focus:ring-2 focus:ring-primary/20">
               <option>Natural - Warm (Default)</option>
               <option>Natural - Bright</option>
               <option>Natural - Deep</option>
               <option>Expressive - Cheerful</option>
             </select>
          </div>
        </div>

      </div>
    </div>
  );
}
