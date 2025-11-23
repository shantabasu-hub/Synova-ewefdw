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
import { useTranslations } from "@/hooks/use-translations";
import { getWordTranslation } from "@/lib/translations";

const SOUND_EFFECTS_EN = [
  { id: "laugh", labelEn: "Laugh", icon: Laugh, text: "Ha ha, that's so funny!", color: "bg-yellow-50 text-yellow-600 border-yellow-200 hover:bg-yellow-100 hover:border-yellow-300" },
  { id: "sigh", labelEn: "Sigh", icon: Meh, text: "Oh well, I see.", color: "bg-blue-50 text-blue-600 border-blue-200 hover:bg-blue-100 hover:border-blue-300" },
  { id: "giggle", labelEn: "Giggle", icon: Smile, text: "He he, that's nice!", color: "bg-pink-50 text-pink-600 border-pink-200 hover:bg-pink-100 hover:border-pink-300" },
  { id: "pfftt", labelEn: "Pfftt", icon: Frown, text: "Hmm, I disagree.", color: "bg-orange-50 text-orange-600 border-orange-200 hover:bg-orange-100 hover:border-orange-300" },
  { id: "wow", labelEn: "Wow", icon: Heart, text: "Wow, that's amazing!", color: "bg-red-50 text-red-600 border-red-200 hover:bg-red-100 hover:border-red-300" },
  { id: "hmm", labelEn: "Hmm", icon: Meh, text: "Hmm, let me think about that.", color: "bg-violet-50 text-violet-600 border-violet-200 hover:bg-violet-100 hover:border-violet-300" },
];

// Main Words Grid (Core Vocabulary - Most Frequently Used)
const MAIN_WORDS_GRID_EN = [
  { labelEn: "I", color: "bg-yellow-100 text-yellow-800 hover:bg-yellow-200 border-yellow-200" },
  { labelEn: "You", color: "bg-yellow-100 text-yellow-800 hover:bg-yellow-200 border-yellow-200" },
  { labelEn: "We", color: "bg-yellow-100 text-yellow-800 hover:bg-yellow-200 border-yellow-200" },
  { labelEn: "They", color: "bg-yellow-100 text-yellow-800 hover:bg-yellow-200 border-yellow-200" },
  { labelEn: "It", color: "bg-yellow-100 text-yellow-800 hover:bg-yellow-200 border-yellow-200" },
  { labelEn: "This", color: "bg-yellow-100 text-yellow-800 hover:bg-yellow-200 border-yellow-200" },
  { labelEn: "Want", color: "bg-green-100 text-green-800 hover:bg-green-200 border-green-200" },
  { labelEn: "Need", color: "bg-green-100 text-green-800 hover:bg-green-200 border-green-200" },
  { labelEn: "Like", color: "bg-green-100 text-green-800 hover:bg-green-200 border-green-200" },
  { labelEn: "Love", color: "bg-green-100 text-green-800 hover:bg-green-200 border-green-200" },
  { labelEn: "Go", color: "bg-green-100 text-green-800 hover:bg-green-200 border-green-200" },
  { labelEn: "Have", color: "bg-green-100 text-green-800 hover:bg-green-200 border-green-200" },
  { labelEn: "Help", color: "bg-green-100 text-green-800 hover:bg-green-200 border-green-200" },
  { labelEn: "See", color: "bg-green-100 text-green-800 hover:bg-green-200 border-green-200" },
  { labelEn: "Get", color: "bg-green-100 text-green-800 hover:bg-green-200 border-green-200" },
  { labelEn: "Do", color: "bg-green-100 text-green-800 hover:bg-green-200 border-green-200" },
  { labelEn: "Make", color: "bg-green-100 text-green-800 hover:bg-green-200 border-green-200" },
  { labelEn: "Come", color: "bg-green-100 text-green-800 hover:bg-green-200 border-green-200" },
  { labelEn: "Yes", color: "bg-emerald-100 text-emerald-800 hover:bg-emerald-200 border-emerald-200" },
  { labelEn: "No", color: "bg-red-100 text-red-800 hover:bg-red-200 border-red-200" },
  { labelEn: "Maybe", color: "bg-orange-100 text-orange-800 hover:bg-orange-200 border-orange-200" },
  { labelEn: "Not", color: "bg-slate-100 text-slate-800 hover:bg-slate-200 border-slate-200" },
  { labelEn: "Don't", color: "bg-slate-100 text-slate-800 hover:bg-slate-200 border-slate-200" },
  { labelEn: "Stop", color: "bg-red-100 text-red-800 hover:bg-red-200 border-red-200" },
  { labelEn: "The", color: "bg-slate-100 text-slate-800 hover:bg-slate-200 border-slate-200" },
  { labelEn: "A", color: "bg-slate-100 text-slate-800 hover:bg-slate-200 border-slate-200" },
  { labelEn: "And", color: "bg-purple-100 text-purple-800 hover:bg-purple-200 border-purple-200" },
  { labelEn: "But", color: "bg-purple-100 text-purple-800 hover:bg-purple-200 border-purple-200" },
  { labelEn: "Or", color: "bg-purple-100 text-purple-800 hover:bg-purple-200 border-purple-200" },
  { labelEn: "To", color: "bg-blue-100 text-blue-800 hover:bg-blue-200 border-blue-200" },
  { labelEn: "In", color: "bg-blue-100 text-blue-800 hover:bg-blue-200 border-blue-200" },
  { labelEn: "On", color: "bg-blue-100 text-blue-800 hover:bg-blue-200 border-blue-200" },
  { labelEn: "At", color: "bg-blue-100 text-blue-800 hover:bg-blue-200 border-blue-200" },
  { labelEn: "For", color: "bg-blue-100 text-blue-800 hover:bg-blue-200 border-blue-200" },
  { labelEn: "With", color: "bg-blue-100 text-blue-800 hover:bg-blue-200 border-blue-200" },
  { labelEn: "From", color: "bg-blue-100 text-blue-800 hover:bg-blue-200 border-blue-200" },
  { labelEn: "By", color: "bg-blue-100 text-blue-800 hover:bg-blue-200 border-blue-200" },
  { labelEn: "Good", color: "bg-teal-100 text-teal-800 hover:bg-teal-200 border-teal-200" },
  { labelEn: "Bad", color: "bg-teal-100 text-teal-800 hover:bg-teal-200 border-teal-200" },
  { labelEn: "Big", color: "bg-teal-100 text-teal-800 hover:bg-teal-200 border-teal-200" },
  { labelEn: "Small", color: "bg-teal-100 text-teal-800 hover:bg-teal-200 border-teal-200" },
  { labelEn: "Happy", color: "bg-teal-100 text-teal-800 hover:bg-teal-200 border-teal-200" },
  { labelEn: "Sad", color: "bg-teal-100 text-teal-800 hover:bg-teal-200 border-teal-200" },
  { labelEn: "Please", color: "bg-pink-100 text-pink-800 hover:bg-pink-200 border-pink-200" },
  { labelEn: "Thanks", color: "bg-pink-100 text-pink-800 hover:bg-pink-200 border-pink-200" },
  { labelEn: "Sorry", color: "bg-pink-100 text-pink-800 hover:bg-pink-200 border-pink-200" },
  { labelEn: "Okay", color: "bg-pink-100 text-pink-800 hover:bg-pink-200 border-pink-200" },
];

// Secondary Words Grid (Numbers 0-9, Questions, Time)
const SECONDARY_WORDS_GRID_EN = [
  { labelEn: "0", color: "bg-orange-100 text-orange-800 hover:bg-orange-200 border-orange-200" },
  { labelEn: "1", color: "bg-orange-100 text-orange-800 hover:bg-orange-200 border-orange-200" },
  { labelEn: "2", color: "bg-orange-100 text-orange-800 hover:bg-orange-200 border-orange-200" },
  { labelEn: "3", color: "bg-orange-100 text-orange-800 hover:bg-orange-200 border-orange-200" },
  { labelEn: "4", color: "bg-orange-100 text-orange-800 hover:bg-orange-200 border-orange-200" },
  { labelEn: "5", color: "bg-orange-100 text-orange-800 hover:bg-orange-200 border-orange-200" },
  { labelEn: "6", color: "bg-orange-100 text-orange-800 hover:bg-orange-200 border-orange-200" },
  { labelEn: "7", color: "bg-orange-100 text-orange-800 hover:bg-orange-200 border-orange-200" },
  { labelEn: "8", color: "bg-orange-100 text-orange-800 hover:bg-orange-200 border-orange-200" },
  { labelEn: "9", color: "bg-orange-100 text-orange-800 hover:bg-orange-200 border-orange-200" },
  { labelEn: "Who", color: "bg-indigo-100 text-indigo-800 hover:bg-indigo-200 border-indigo-200" },
  { labelEn: "What", color: "bg-indigo-100 text-indigo-800 hover:bg-indigo-200 border-indigo-200" },
  { labelEn: "Where", color: "bg-indigo-100 text-indigo-800 hover:bg-indigo-200 border-indigo-200" },
  { labelEn: "When", color: "bg-indigo-100 text-indigo-800 hover:bg-indigo-200 border-indigo-200" },
  { labelEn: "Why", color: "bg-indigo-100 text-indigo-800 hover:bg-indigo-200 border-indigo-200" },
  { labelEn: "How", color: "bg-indigo-100 text-indigo-800 hover:bg-indigo-200 border-indigo-200" },
];

type GridPage = 'main' | 'secondary';

export default function Talk() {
  const { speak, stop, isSpeaking, settings } = useSpeech();
  const { t, language } = useTranslations();
  const [text, setText] = useState("");
  const [activeGrid, setActiveGrid] = useState<GridPage>('main');
  const [customPhrases, setCustomPhrases] = useState<{icon: any, label: string}[]>([
    { icon: Sun, label: "Good Morning" },
    { icon: Moon, label: "Good Night" },
    { icon: Coffee, label: "I need water" },
    { icon: ThumbsUp, label: "Thank you" },
  ]);
  const [customWords, setCustomWords] = useState<{label: string}[]>([]);
  const [newPhrase, setNewPhrase] = useState("");
  const [newCustomWord, setNewCustomWord] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Get translated word grids
  const MAIN_WORDS_GRID = MAIN_WORDS_GRID_EN.map(w => ({ 
    label: getWordTranslation(language, w.labelEn),
    color: w.color
  }));
  const SECONDARY_WORDS_GRID = SECONDARY_WORDS_GRID_EN.map(w => ({ 
    label: getWordTranslation(language, w.labelEn),
    color: w.color
  }));
  const SOUND_EFFECTS = SOUND_EFFECTS_EN.map(e => ({
    ...e,
    label: getWordTranslation(language, e.labelEn),
  }));
  
  // Translate custom phrases
  const translatedPhrases = customPhrases.map(p => ({
    ...p,
    label: getWordTranslation(language, p.label),
  }));

  const handleSpeak = () => {
    if (isSpeaking) {
      stop();
    } else if (text.trim()) {
      speak(text);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSpeak();
    }
  };

  const handleWordClick = (word: string) => {
    const newText = text ? `${text} ${word}` : word;
    setText(newText);
    setTimeout(() => {
      if (textareaRef.current) {
        textareaRef.current.focus();
        textareaRef.current.setSelectionRange(newText.length, newText.length);
      }
    }, 0);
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

  const handleAddCustomWord = () => {
    if (newCustomWord.trim()) {
      setCustomWords([...customWords, { label: newCustomWord }]);
      setNewCustomWord("");
    }
  };

  const currentGrid = activeGrid === 'main' ? MAIN_WORDS_GRID : SECONDARY_WORDS_GRID;

  return (
    <div className="h-[calc(100vh-2rem)] flex flex-col lg:flex-row gap-4 p-4 md:p-6 max-w-[1600px] mx-auto">
      
      {/* LEFT COLUMN: Main Input Area */}
      <div className="flex-1 flex flex-col gap-3 h-full">
        
        {/* TEXT INPUT */}
        <div className="flex-[0.8] bg-card rounded-2xl shadow-sm border border-border/50 p-6 flex flex-col gap-4 relative overflow-hidden transition-all">
           <div className="absolute top-4 right-6 flex items-center gap-2">
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                {settings.lang === 'en-US' ? 'English (US)' : settings.lang}
              </span>
              <div className={cn("w-2 h-2 rounded-full", isSpeaking ? "bg-green-500 animate-pulse" : "bg-muted-foreground/30")} />
           </div>

           <textarea
            ref={textareaRef}
            className="flex-1 w-full bg-transparent resize-none border-none focus:ring-0 text-3xl md:text-4xl font-serif placeholder:text-muted-foreground/60 outline-none leading-tight"
            placeholder={t('talk.typeToSpeak')}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
          />

          <div className="flex justify-between items-end gap-4 pt-4 border-t border-border/10">
             <Button 
              variant="ghost" 
              size="icon" 
              className="rounded-full text-muted-foreground hover:text-destructive hover:bg-destructive/10"
              onClick={() => setText("")}
              disabled={!text}
             >
              <Trash2 className="w-5 h-5" />
            </Button>
            <div className="text-xs text-muted-foreground">Press <kbd className="px-2 py-1 bg-muted rounded text-foreground font-mono">{t('talk.enter')}</kbd> to speak</div>
            <Button 
              size="lg" 
              onClick={handleSpeak}
              className={cn(
                "rounded-full h-12 px-6 text-base shadow-xl transition-all duration-300",
                isSpeaking 
                  ? "bg-destructive hover:bg-destructive/90 shadow-destructive/20" 
                  : "bg-primary hover:bg-primary/90 shadow-primary/25 hover:scale-105"
              )}
            >
              {isSpeaking ? t('talk.stop') : t('talk.speak')}
            </Button>
          </div>
        </div>

        {/* SCROLLABLE SECTION: Quick Phrases + Word Grid + Sound Board */}
        <ScrollArea className="flex-1 rounded-xl">
          <div className="pr-4 space-y-4">
            
            {/* Add Custom Word & Phrase Buttons */}
            <div className="flex justify-between items-center gap-2">
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="ghost" size="sm" className="h-6 text-xs text-primary hover:text-primary hover:bg-primary/10 flex-1">
                    <Plus className="w-4 h-4 mr-1" /> Word
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Add Custom Word</DialogTitle>
                  </DialogHeader>
                  <Input 
                     placeholder="Enter word..." 
                     value={newCustomWord} 
                     onChange={(e) => setNewCustomWord(e.target.value)} 
                     onKeyDown={(e) => e.key === 'Enter' && handleAddCustomWord()}
                   />
                  <DialogFooter>
                    <Button onClick={handleAddCustomWord}>Add</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>

              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="ghost" size="sm" className="h-6 text-xs text-primary hover:text-primary hover:bg-primary/10 flex-1">
                    <Plus className="w-4 h-4 mr-1" /> Phrase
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
                     onKeyDown={(e) => e.key === 'Enter' && handleAddPhrase()}
                   />
                  <DialogFooter>
                    <Button onClick={handleAddPhrase}>Add</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>

            {/* Word Grid */}
            <div className="bg-card/50 rounded-xl border border-border/50 p-4">
               <div className="flex gap-1 mb-3">
                  <button 
                    onClick={() => setActiveGrid('main')}
                    className={cn(
                      "px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide transition-all border",
                      activeGrid === 'main' 
                        ? "bg-primary text-primary-foreground border-primary" 
                        : "bg-card text-muted-foreground border-border hover:bg-accent"
                    )}
                  >
                    {t('talk.abc')}
                  </button>
                  <button 
                    onClick={() => setActiveGrid('secondary')}
                    className={cn(
                      "px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide transition-all border",
                      activeGrid === 'secondary' 
                        ? "bg-primary text-primary-foreground border-primary" 
                        : "bg-card text-muted-foreground border-border hover:bg-accent"
                    )}
                  >
                    {t('talk.numbers')}
                  </button>
               </div>

               <div className="grid grid-cols-4 gap-2 mb-3">
                 {currentGrid.map((item, idx) => (
                   <button
                     key={idx}
                     onClick={() => handleWordClick(item.label)}
                     className={cn(
                       "h-8 rounded-lg font-medium text-xs transition-all hover:scale-105 active:scale-95 border shadow-sm",
                       item.color
                     )}
                   >
                     {item.label}
                   </button>
                 ))}
               </div>

               {customWords.length > 0 && (
                 <div className="grid grid-cols-4 gap-2">
                   {customWords.map((word, idx) => (
                     <button
                       key={idx}
                       onClick={() => handleWordClick(word.label)}
                       className="h-8 rounded-lg font-medium text-xs bg-purple-100 text-purple-800 hover:bg-purple-200 border border-purple-200 transition-all hover:scale-105 active:scale-95 shadow-sm flex items-center justify-center"
                     >
                       {word.label}
                     </button>
                   ))}
                 </div>
               )}
            </div>

            {/* Quick Phrases */}
            <div className="flex flex-col">
              <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2">{t('talk.quickPhrases')}</h3>
              <div className="flex gap-2 flex-wrap">
                {translatedPhrases.map((phrase, idx) => (
                  <Button 
                    key={idx} 
                    variant="outline" 
                    className="flex flex-col gap-2 rounded-lg border border-border/50 hover:border-primary/50 hover:bg-primary/5 transition-all p-2 min-w-[90px] h-20"
                    onClick={() => {
                      setText(phrase.label);
                      speak(phrase.label);
                    }}
                  >
                    <phrase.icon className="w-5 h-5 text-primary" />
                    <span className="text-xs font-medium text-center leading-tight line-clamp-2">{phrase.label}</span>
                  </Button>
                ))}
              </div>
            </div>

            {/* Sound Board */}
            <div className="flex flex-col">
              <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2">{t('talk.soundBoard')}</h3>
              <div className="grid grid-cols-2 gap-2">
                {SOUND_EFFECTS.map((effect) => (
                  <Button 
                    key={effect.id}
                    variant="outline"
                    className={cn(
                      "h-16 flex flex-col items-center justify-center gap-2 px-3 rounded-lg border transition-all duration-200 hover:scale-[1.02]",
                      effect.color
                    )}
                    onClick={() => playSoundEffect(effect)}
                  >
                    <effect.icon className="w-5 h-5" />
                    <span className="text-xs font-serif font-medium">{effect.label}</span>
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </ScrollArea>
      </div>

    </div>
  );
}
