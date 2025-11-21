import { useState, useEffect, useRef } from "react";
import { Mic, Play, Volume2, Smile, Frown, Laugh, Meh, Heart, ThumbsUp, Coffee, Clock, Sun, Moon, Plus, X, Trash2, Keyboard, MessageSquare, Delete, Grid, Hash, CaseUpper } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { useSpeech } from "@/hooks/use-speech";
import { toast } from "@/hooks/use-toast";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

const SOUND_EFFECTS = [
  { id: "laugh", label: "Laugh", icon: Laugh, text: "Hahaha! That is funny.", color: "bg-yellow-50 text-yellow-600 border-yellow-200 hover:bg-yellow-100 hover:border-yellow-300" },
  { id: "sigh", label: "Sigh", icon: Meh, text: "Ugh...", color: "bg-blue-50 text-blue-600 border-blue-200 hover:bg-blue-100 hover:border-blue-300" },
  { id: "giggle", label: "Giggle", icon: Smile, text: "Hehe!", color: "bg-pink-50 text-pink-600 border-pink-200 hover:bg-pink-100 hover:border-pink-300" },
  { id: "pfftt", label: "Pfftt", icon: Frown, text: "Pfft, whatever.", color: "bg-orange-50 text-orange-600 border-orange-200 hover:bg-orange-100 hover:border-orange-300" },
];

// Main Words Grid (Core Vocabulary)
const MAIN_WORDS_GRID = [
  { label: "I", color: "bg-yellow-100 text-yellow-800 hover:bg-yellow-200 border-yellow-200" },
  { label: "You", color: "bg-yellow-100 text-yellow-800 hover:bg-yellow-200 border-yellow-200" },
  { label: "We", color: "bg-yellow-100 text-yellow-800 hover:bg-yellow-200 border-yellow-200" },
  { label: "Want", color: "bg-green-100 text-green-800 hover:bg-green-200 border-green-200" },
  { label: "Need", color: "bg-green-100 text-green-800 hover:bg-green-200 border-green-200" },
  { label: "Like", color: "bg-green-100 text-green-800 hover:bg-green-200 border-green-200" },
  
  { label: "Yes", color: "bg-emerald-100 text-emerald-800 hover:bg-emerald-200 border-emerald-200" },
  { label: "No", color: "bg-red-100 text-red-800 hover:bg-red-200 border-red-200" },
  { label: "Not", color: "bg-slate-100 text-slate-800 hover:bg-slate-200 border-slate-200" },
  { label: "Go", color: "bg-green-100 text-green-800 hover:bg-green-200 border-green-200" },
  { label: "Have", color: "bg-green-100 text-green-800 hover:bg-green-200 border-green-200" },
  { label: "Help", color: "bg-green-100 text-green-800 hover:bg-green-200 border-green-200" },

  { label: "The", color: "bg-slate-100 text-slate-800 hover:bg-slate-200 border-slate-200" },
  { label: "A", color: "bg-slate-100 text-slate-800 hover:bg-slate-200 border-slate-200" },
  { label: "To", color: "bg-blue-100 text-blue-800 hover:bg-blue-200 border-blue-200" },
  { label: "In", color: "bg-blue-100 text-blue-800 hover:bg-blue-200 border-blue-200" },
  { label: "For", color: "bg-blue-100 text-blue-800 hover:bg-blue-200 border-blue-200" },
  { label: "With", color: "bg-blue-100 text-blue-800 hover:bg-blue-200 border-blue-200" },

  { label: "And", color: "bg-purple-100 text-purple-800 hover:bg-purple-200 border-purple-200" },
  { label: "But", color: "bg-purple-100 text-purple-800 hover:bg-purple-200 border-purple-200" },
  { label: "Because", color: "bg-purple-100 text-purple-800 hover:bg-purple-200 border-purple-200" },
  { label: "Good", color: "bg-blue-100 text-blue-800 hover:bg-blue-200 border-blue-200" },
  { label: "Bad", color: "bg-blue-100 text-blue-800 hover:bg-blue-200 border-blue-200" },
  { label: "Stop", color: "bg-red-100 text-red-800 hover:bg-red-200 border-red-200" },
];

// Secondary Words Grid (Numbers, Time, Questions)
const SECONDARY_WORDS_GRID = [
  { label: "1", color: "bg-orange-100 text-orange-800 hover:bg-orange-200 border-orange-200" },
  { label: "2", color: "bg-orange-100 text-orange-800 hover:bg-orange-200 border-orange-200" },
  { label: "3", color: "bg-orange-100 text-orange-800 hover:bg-orange-200 border-orange-200" },
  { label: "4", color: "bg-orange-100 text-orange-800 hover:bg-orange-200 border-orange-200" },
  { label: "5", color: "bg-orange-100 text-orange-800 hover:bg-orange-200 border-orange-200" },
  { label: "6", color: "bg-orange-100 text-orange-800 hover:bg-orange-200 border-orange-200" },
  
  { label: "Now", color: "bg-teal-100 text-teal-800 hover:bg-teal-200 border-teal-200" },
  { label: "Later", color: "bg-teal-100 text-teal-800 hover:bg-teal-200 border-teal-200" },
  { label: "Today", color: "bg-teal-100 text-teal-800 hover:bg-teal-200 border-teal-200" },
  { label: "Tomorrow", color: "bg-teal-100 text-teal-800 hover:bg-teal-200 border-teal-200" },
  { label: "Yesterday", color: "bg-teal-100 text-teal-800 hover:bg-teal-200 border-teal-200" },
  { label: "Soon", color: "bg-teal-100 text-teal-800 hover:bg-teal-200 border-teal-200" },

  { label: "Who", color: "bg-indigo-100 text-indigo-800 hover:bg-indigo-200 border-indigo-200" },
  { label: "What", color: "bg-indigo-100 text-indigo-800 hover:bg-indigo-200 border-indigo-200" },
  { label: "Where", color: "bg-indigo-100 text-indigo-800 hover:bg-indigo-200 border-indigo-200" },
  { label: "When", color: "bg-indigo-100 text-indigo-800 hover:bg-indigo-200 border-indigo-200" },
  { label: "Why", color: "bg-indigo-100 text-indigo-800 hover:bg-indigo-200 border-indigo-200" },
  { label: "How", color: "bg-indigo-100 text-indigo-800 hover:bg-indigo-200 border-indigo-200" },

  { label: "Monday", color: "bg-slate-100 text-slate-800 hover:bg-slate-200 border-slate-200" },
  { label: "Friday", color: "bg-slate-100 text-slate-800 hover:bg-slate-200 border-slate-200" },
  { label: "Morning", color: "bg-slate-100 text-slate-800 hover:bg-slate-200 border-slate-200" },
  { label: "Night", color: "bg-slate-100 text-slate-800 hover:bg-slate-200 border-slate-200" },
  { label: "Please", color: "bg-green-100 text-green-800 hover:bg-green-200 border-green-200" },
  { label: "Thanks", color: "bg-green-100 text-green-800 hover:bg-green-200 border-green-200" },
];

type GridPage = 'main' | 'secondary';

export default function Talk() {
  const { speak, stop, isSpeaking, settings } = useSpeech();
  const [text, setText] = useState("");
  const [activeGrid, setActiveGrid] = useState<GridPage>('main');
  
  const [customPhrases, setCustomPhrases] = useState<{icon: any, label: string}[]>([
    { icon: Sun, label: "Good Morning" },
    { icon: Moon, label: "Good Night" },
    { icon: Coffee, label: "I need water" },
    { icon: ThumbsUp, label: "Thank you" },
    { icon: Clock, label: "Wait a moment" },
    { icon: Heart, label: "I love you" },
  ]);
  
  const [newPhrase, setNewPhrase] = useState("");

  const handleSpeak = () => {
    if (isSpeaking) {
      stop();
    } else {
      speak(text);
    }
  };

  const handleWordClick = (word: string) => {
    setText(prev => prev ? `${prev} ${word}` : word);
    // Refocus after clicking a word so user can keep typing
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  };

  const playSoundEffect = (effect: typeof SOUND_EFFECTS[0]) => {
    speak(effect.text, { 
      rate: 1.5, 
      pitch: effect.id === 'laugh' ? 1.5 : effect.id === 'sigh' ? 0.7 : 1.2 
    });
  };

  const handleAddPhrase = () => {
    if (newPhrase.trim()) {
      setCustomPhrases([...customPhrases, { icon: MessageSquare, label: newPhrase }]);
      setNewPhrase("");
    }
  };

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  
  // Only focus on mount, don't force it on every render
  useEffect(() => {
    if (textareaRef.current) {
       textareaRef.current.focus();
    }
  }, []);

  const currentGrid = activeGrid === 'main' ? MAIN_WORDS_GRID : SECONDARY_WORDS_GRID;

  return (
    <div className="h-[calc(100vh-2rem)] flex flex-col lg:flex-row gap-6 p-4 md:p-6 max-w-[1600px] mx-auto">
      
      {/* LEFT COLUMN: Chat & Input */}
      <div className="flex-1 flex flex-col gap-4 h-full">
        
        {/* Input Area */}
        <div className="flex-[2] bg-card rounded-[2rem] shadow-sm border border-border/50 p-6 md:p-8 flex flex-col gap-4 relative overflow-hidden transition-all">
           <div className="absolute top-4 right-6 flex items-center gap-2">
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                {settings.lang === 'en-US' ? 'English (US)' : settings.lang}
              </span>
              <div className={cn("w-2 h-2 rounded-full", isSpeaking ? "bg-green-500 animate-pulse" : "bg-muted-foreground/30")} />
           </div>

           <textarea
            ref={textareaRef}
            className="flex-1 w-full bg-transparent resize-none border-none focus:ring-0 text-4xl md:text-5xl font-serif placeholder:text-muted-foreground/50 outline-none leading-tight z-10 relative"
            placeholder="Type to speak..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />

          <div className="flex justify-between items-end pt-4 border-t border-border/10">
             <Button 
              variant="ghost" 
              size="icon" 
              className="rounded-full text-muted-foreground hover:text-destructive hover:bg-destructive/10"
              onClick={() => setText("")}
              disabled={!text}
             >
              <Trash2 className="w-5 h-5" />
            </Button>
            <Button 
              size="lg" 
              onClick={handleSpeak}
              className={cn(
                "rounded-full h-16 px-10 text-xl shadow-xl transition-all duration-300",
                isSpeaking 
                  ? "bg-destructive hover:bg-destructive/90 shadow-destructive/20 scale-95" 
                  : "bg-primary hover:bg-primary/90 shadow-primary/25 hover:scale-105"
              )}
            >
              {isSpeaking ? (
                <><div className="w-3 h-3 bg-white rounded-full animate-bounce mr-2"/> Stop</>
              ) : (
                <><Play className="w-6 h-6 mr-2 fill-current" /> Speak</>
              )}
            </Button>
          </div>
        </div>

        {/* Communication Board (AAC Style Word Grid) */}
        <div className="bg-card/50 rounded-2xl border border-border/50 p-4 relative">
           {/* Mode Switcher Tabs (Phone style) */}
           <div className="absolute -top-3 left-6 flex gap-1">
              <button 
                onClick={() => setActiveGrid('main')}
                className={cn(
                  "px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wide transition-all border",
                  activeGrid === 'main' 
                    ? "bg-primary text-primary-foreground border-primary" 
                    : "bg-card text-muted-foreground border-border hover:bg-accent"
                )}
              >
                ABC
              </button>
              <button 
                onClick={() => setActiveGrid('secondary')}
                className={cn(
                  "px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wide transition-all border",
                  activeGrid === 'secondary' 
                    ? "bg-primary text-primary-foreground border-primary" 
                    : "bg-card text-muted-foreground border-border hover:bg-accent"
                )}
              >
                123 & ?
              </button>
           </div>

           <div className="grid grid-cols-6 gap-2 mt-2">
             {currentGrid.map((item, idx) => (
               <button
                 key={idx}
                 onClick={() => handleWordClick(item.label)}
                 className={cn(
                   "h-12 md:h-14 rounded-xl font-medium text-base md:text-lg transition-all hover:scale-105 active:scale-95 border shadow-sm animate-in fade-in zoom-in duration-200",
                   item.color
                 )}
               >
                 {item.label}
               </button>
             ))}
           </div>
        </div>

        {/* Quick Phrases */}
        <div className="h-40 xl:h-48 flex flex-col">
          <div className="flex justify-between items-center mb-3 px-1">
             <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Quick Phrases</h3>
             <Dialog>
               <DialogTrigger asChild>
                 <Button variant="ghost" size="sm" className="h-6 text-xs text-primary hover:text-primary hover:bg-primary/10">
                   <Plus className="w-3 h-3 mr-1" /> Add Phrase
                 </Button>
               </DialogTrigger>
               <DialogContent>
                 <DialogHeader>
                   <DialogTitle>Add Custom Phrase</DialogTitle>
                 </DialogHeader>
                 <Input 
                    placeholder="Enter phrase..." 
                    value={newPhrase} 
                    onChange={(e) => setNewPhrase(e.target.value)} 
                  />
                 <DialogFooter>
                   <Button onClick={handleAddPhrase}>Add</Button>
                 </DialogFooter>
               </DialogContent>
             </Dialog>
          </div>
          <ScrollArea className="flex-1 w-full rounded-2xl">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 pb-2">
              {customPhrases.map((phrase, idx) => (
                <Button 
                  key={idx} 
                  variant="outline" 
                  className="h-20 flex flex-col gap-2 rounded-2xl border-2 border-border/50 hover:border-primary/50 hover:bg-primary/5 transition-all whitespace-normal p-2"
                  onClick={() => {
                    setText(phrase.label);
                    speak(phrase.label);
                  }}
                >
                  <phrase.icon className="w-5 h-5 mb-1 opacity-50 text-primary" />
                  <span className="text-xs font-medium text-center leading-tight line-clamp-2">{phrase.label}</span>
                </Button>
              ))}
            </div>
          </ScrollArea>
        </div>
      </div>

      {/* RIGHT COLUMN: Sound Board */}
      <div className="lg:w-72 xl:w-80 h-full flex flex-col gap-4">
        <Card className="h-full border-border/50 bg-card/50 shadow-sm p-4 flex flex-col">
          <div className="flex items-center gap-2 mb-6">
            <Smile className="w-4 h-4 text-primary" />
            <h3 className="text-sm font-bold uppercase tracking-widest">Sound Board</h3>
          </div>
          
          <div className="grid grid-cols-1 gap-3 flex-1 content-start">
            {SOUND_EFFECTS.map((effect) => (
              <Button 
                key={effect.id}
                variant="outline"
                className={cn(
                  "h-24 flex flex-row items-center justify-start gap-4 px-6 rounded-xl border-2 transition-all duration-200 hover:scale-[1.02]",
                  effect.color
                )}
                onClick={() => playSoundEffect(effect)}
              >
                <effect.icon className="w-8 h-8" />
                <span className="text-lg font-serif font-medium">{effect.label}</span>
              </Button>
            ))}
          </div>
          
          <div className="mt-auto pt-6 border-t border-border/50">
             <p className="text-xs text-center text-muted-foreground">
               Expressive cues add emotional context to your speech.
             </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
