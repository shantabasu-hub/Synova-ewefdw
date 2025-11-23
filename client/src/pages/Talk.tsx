import { useState, useEffect, useRef } from "react";
import { Mic, Play, Volume2, Smile, Frown, Laugh, Meh, Heart, ThumbsUp, Coffee, Clock, Sun, Moon, Plus, X, Trash2, Keyboard, MessageSquare, Delete, Grid, Hash, CaseUpper, Zap, Sparkles } from "lucide-react";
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
  { id: "laugh", labelEn: "Laugh", icon: Laugh, text: "Ha ha ha ha!", color: "bg-blue-200 text-blue-700 border-blue-300 hover:bg-blue-300 hover:border-blue-400" },
  { id: "sigh", labelEn: "Sigh", icon: Meh, text: "Haaaaa", color: "bg-blue-200 text-blue-700 border-blue-300 hover:bg-blue-300 hover:border-blue-400" },
  { id: "giggle", labelEn: "Giggle", icon: Smile, text: "Tee hee hee!", color: "bg-blue-200 text-blue-700 border-blue-300 hover:bg-blue-300 hover:border-blue-400" },
  { id: "wow", labelEn: "Wow", icon: Heart, text: "Ooooh! Wow wow!", color: "bg-blue-200 text-blue-700 border-blue-300 hover:bg-blue-300 hover:border-blue-400" },
];

// Grammar Words Grid (Articles, Prepositions, Conjunctions, Modals)
const MAIN_WORDS_GRID_EN = [
  // Articles
  { labelEn: "The", color: "bg-cyan-200 text-cyan-800 hover:bg-cyan-300 border-cyan-300" },
  { labelEn: "A", color: "bg-cyan-200 text-cyan-800 hover:bg-cyan-300 border-cyan-300" },
  { labelEn: "An", color: "bg-cyan-200 text-cyan-800 hover:bg-cyan-300 border-cyan-300" },
  // Prepositions
  { labelEn: "In", color: "bg-blue-200 text-blue-800 hover:bg-blue-300 border-blue-300" },
  { labelEn: "On", color: "bg-blue-200 text-blue-800 hover:bg-blue-300 border-blue-300" },
  { labelEn: "At", color: "bg-blue-200 text-blue-800 hover:bg-blue-300 border-blue-300" },
  { labelEn: "To", color: "bg-blue-200 text-blue-800 hover:bg-blue-300 border-blue-300" },
  { labelEn: "For", color: "bg-blue-200 text-blue-800 hover:bg-blue-300 border-blue-300" },
  { labelEn: "With", color: "bg-blue-200 text-blue-800 hover:bg-blue-300 border-blue-300" },
  { labelEn: "From", color: "bg-blue-200 text-blue-800 hover:bg-blue-300 border-blue-300" },
  { labelEn: "By", color: "bg-blue-200 text-blue-800 hover:bg-blue-300 border-blue-300" },
  // Conjunctions
  { labelEn: "And", color: "bg-indigo-200 text-indigo-800 hover:bg-indigo-300 border-indigo-300" },
  { labelEn: "But", color: "bg-indigo-200 text-indigo-800 hover:bg-indigo-300 border-indigo-300" },
  { labelEn: "Or", color: "bg-indigo-200 text-indigo-800 hover:bg-indigo-300 border-indigo-300" },
  { labelEn: "Because", color: "bg-indigo-200 text-indigo-800 hover:bg-indigo-300 border-indigo-300" },
  // Modals
  { labelEn: "Can", color: "bg-violet-200 text-violet-800 hover:bg-violet-300 border-violet-300" },
  { labelEn: "Could", color: "bg-violet-200 text-violet-800 hover:bg-violet-300 border-violet-300" },
  { labelEn: "Will", color: "bg-violet-200 text-violet-800 hover:bg-violet-300 border-violet-300" },
  { labelEn: "Would", color: "bg-violet-200 text-violet-800 hover:bg-violet-300 border-violet-300" },
  { labelEn: "Should", color: "bg-violet-200 text-violet-800 hover:bg-violet-300 border-violet-300" },
  { labelEn: "May", color: "bg-violet-200 text-violet-800 hover:bg-violet-300 border-violet-300" },
];

// Secondary Words Grid (Numbers 0-9)
const SECONDARY_WORDS_GRID_EN = [
  { labelEn: "0", color: "bg-orange-200 text-orange-800 hover:bg-orange-300 border-orange-300" },
  { labelEn: "1", color: "bg-orange-200 text-orange-800 hover:bg-orange-300 border-orange-300" },
  { labelEn: "2", color: "bg-orange-200 text-orange-800 hover:bg-orange-300 border-orange-300" },
  { labelEn: "3", color: "bg-orange-200 text-orange-800 hover:bg-orange-300 border-orange-300" },
  { labelEn: "4", color: "bg-orange-200 text-orange-800 hover:bg-orange-300 border-orange-300" },
  { labelEn: "5", color: "bg-orange-200 text-orange-800 hover:bg-orange-300 border-orange-300" },
  { labelEn: "6", color: "bg-orange-200 text-orange-800 hover:bg-orange-300 border-orange-300" },
  { labelEn: "7", color: "bg-orange-200 text-orange-800 hover:bg-orange-300 border-orange-300" },
  { labelEn: "8", color: "bg-orange-200 text-orange-800 hover:bg-orange-300 border-orange-300" },
  { labelEn: "9", color: "bg-orange-200 text-orange-800 hover:bg-orange-300 border-orange-300" },
];

type PaletteTab = 'sounds' | 'phrases' | 'grammar' | 'numbers' | 'custom';

export default function Talk() {
  const { speak, stop, isSpeaking, settings } = useSpeech();
  const { t, language } = useTranslations();
  const [text, setText] = useState("");
  const [mobileTab, setMobileTab] = useState<PaletteTab>('sounds');
  const [customPhrases, setCustomPhrases] = useState<{icon: any, label: string}[]>([
    { icon: Sun, label: "Good Morning" },
    { icon: Moon, label: "Good Night" },
    { icon: Coffee, label: "I need water" },
    { icon: ThumbsUp, label: "Thank you" },
    { icon: Heart, label: "I love you" },
    { icon: MessageSquare, label: "How are you" },
    { icon: Smile, label: "That's great" },
    { icon: Clock, label: "What time is it" },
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
      // Detect if text is all caps or mostly caps
      const capsCount = (text.match(/[A-Z]/g) || []).length;
      const totalLetters = (text.match(/[a-zA-Z]/g) || []).length;
      const isCaps = totalLetters > 0 && capsCount / totalLetters > 0.7;
      
      speak(text, isCaps ? { rate: 1.4, volume: 1 } : {});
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

  const addSoundEffectToText = (effect: typeof SOUND_EFFECTS[0]) => {
    let effectText = effect.text;
    
    // Special handling for sigh - add custom pitch/rate settings
    if (effect.id === 'sigh') {
      const newText = text ? `${text} ${effectText}` : effectText;
      setText(newText);
      setTimeout(() => {
        if (textareaRef.current) {
          textareaRef.current.focus();
          textareaRef.current.setSelectionRange(newText.length, newText.length);
        }
      }, 0);
      // Store sigh flag for special processing
      sessionStorage.setItem('nextSoundIsSigh', 'true');
      return;
    }
    
    const newText = text ? `${text} ${effectText}` : effectText;
    setText(newText);
    setTimeout(() => {
      if (textareaRef.current) {
        textareaRef.current.focus();
        textareaRef.current.setSelectionRange(newText.length, newText.length);
      }
    }, 0);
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

  return (
    <div className="h-[calc(100vh-2rem)] flex flex-col p-4 md:p-6">
      {/* TEXT INPUT - Always at top */}
      <div className="bg-card rounded-2xl shadow-sm border border-border/50 p-4 md:p-6 mb-4 flex flex-col gap-4">
        <textarea
          ref={textareaRef}
          className="flex-1 w-full bg-transparent resize-none border-none focus:ring-0 text-2xl md:text-4xl font-serif placeholder:text-muted-foreground/60 outline-none leading-tight min-h-20 md:min-h-32"
          placeholder={t('talk.typeToSpeak')}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
        />

        <div className="flex justify-between items-end gap-3 pt-4 border-t border-border/10">
          <Button 
            variant="ghost" 
            size="icon" 
            className="rounded-full text-muted-foreground hover:text-destructive hover:bg-destructive/10"
            onClick={() => setText("")}
            disabled={!text}
          >
            <Trash2 className="w-5 h-5" />
          </Button>
          <div className="text-xs text-muted-foreground hidden md:block">Press <kbd className="px-2 py-1 bg-muted rounded text-foreground font-mono">Enter</kbd> to speak</div>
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

      {/* TABLET/DESKTOP LAYOUT */}
      <div className="hidden md:flex flex-1 gap-4 overflow-hidden">
        {/* LEFT COLUMN: Sound Effects & Phrases */}
        <ScrollArea className="w-48 rounded-lg">
          <div className="flex flex-col gap-4 pr-4">
            {/* Sound Board */}
            <div className="bg-card/50 rounded-xl border border-border/50 p-3 flex flex-col gap-2">
              <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{t('talk.soundBoard')}</h3>
              <div className="grid grid-cols-2 gap-2">
                {SOUND_EFFECTS.map((effect) => (
                  <Button 
                    key={effect.id}
                    variant="outline"
                    className={cn(
                      "h-12 flex flex-col items-center justify-center gap-1 px-2 rounded-lg border transition-all duration-200 hover:scale-[1.02] text-xs",
                      effect.color
                    )}
                    onClick={() => addSoundEffectToText(effect)}
                  >
                    <effect.icon className="w-4 h-4" />
                    <span className="text-xs font-serif font-medium">{effect.label}</span>
                  </Button>
                ))}
              </div>
            </div>

            {/* Quick Phrases */}
            <div className="bg-card/50 rounded-xl border border-border/50 p-3 flex flex-col gap-2">
              <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{t('talk.quickPhrases')}</h3>
              <div className="flex flex-col gap-1">
                {translatedPhrases.map((phrase, idx) => (
                  <Button 
                    key={idx} 
                    variant="outline" 
                    className="flex items-center gap-2 rounded-lg border border-border/50 hover:border-primary/50 hover:bg-primary/5 transition-all p-2 h-auto text-xs justify-start"
                    onClick={() => setText(phrase.label)}
                  >
                    <phrase.icon className="w-4 h-4 text-primary shrink-0" />
                    <span className="text-xs font-medium line-clamp-2">{phrase.label}</span>
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </ScrollArea>

        {/* RIGHT COLUMN: Word Grid */}
        <ScrollArea className="flex-1 rounded-lg">
          <div className="pr-4 space-y-4">
            {/* Add Buttons */}
            <div className="flex gap-2">
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm" className="text-xs flex-1">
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
                  <Button variant="outline" size="sm" className="text-xs flex-1">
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

            {/* Grammar Words */}
            <div className="bg-card/50 rounded-xl border border-border/50 p-4">
              <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-3">Grammar</h3>
              <div className="grid grid-cols-4 gap-2">
                {MAIN_WORDS_GRID.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleWordClick(item.label)}
                    className={cn(
                      "h-10 rounded-lg font-medium text-xs transition-all hover:scale-105 active:scale-95 border shadow-sm",
                      item.color
                    )}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Numbers */}
            <div className="bg-card/50 rounded-xl border border-border/50 p-4">
              <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-3">Numbers</h3>
              <div className="grid grid-cols-5 gap-2">
                {SECONDARY_WORDS_GRID.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleWordClick(item.label)}
                    className={cn(
                      "h-10 rounded-lg font-medium text-xs transition-all hover:scale-105 active:scale-95 border shadow-sm",
                      item.color
                    )}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Words */}
            {customWords.length > 0 && (
              <div className="bg-card/50 rounded-xl border border-border/50 p-4">
                <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-3">Custom</h3>
                <div className="grid grid-cols-3 gap-2">
                  {customWords.map((word, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleWordClick(word.label)}
                      className="h-10 rounded-lg font-medium text-xs bg-purple-100 text-purple-800 hover:bg-purple-200 border border-purple-200 transition-all hover:scale-105 active:scale-95 shadow-sm flex items-center justify-center"
                    >
                      {word.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
      </div>

      {/* MOBILE LAYOUT - Tabbed Interface */}
      <div className="flex-1 flex flex-col md:hidden">
        {/* Tab Buttons */}
        <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
          <button
            onClick={() => setMobileTab('sounds')}
            className={cn(
              "px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all border",
              mobileTab === 'sounds'
                ? "bg-blue-200 text-blue-800 border-blue-300"
                : "bg-card text-muted-foreground border-border hover:bg-accent"
            )}
          >
            <Zap className="w-4 h-4 inline mr-2" /> Sounds
          </button>
          <button
            onClick={() => setMobileTab('phrases')}
            className={cn(
              "px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all border",
              mobileTab === 'phrases'
                ? "bg-green-200 text-green-800 border-green-300"
                : "bg-card text-muted-foreground border-border hover:bg-accent"
            )}
          >
            <MessageSquare className="w-4 h-4 inline mr-2" /> Phrases
          </button>
          <button
            onClick={() => setMobileTab('grammar')}
            className={cn(
              "px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all border",
              mobileTab === 'grammar'
                ? "bg-cyan-200 text-cyan-800 border-cyan-300"
                : "bg-card text-muted-foreground border-border hover:bg-accent"
            )}
          >
            <Grid className="w-4 h-4 inline mr-2" /> Word box
          </button>
          <button
            onClick={() => setMobileTab('numbers')}
            className={cn(
              "px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all border",
              mobileTab === 'numbers'
                ? "bg-orange-200 text-orange-800 border-orange-300"
                : "bg-card text-muted-foreground border-border hover:bg-accent"
            )}
          >
            <Hash className="w-4 h-4 inline mr-2" /> Numbers
          </button>
          {customWords.length > 0 && (
            <button
              onClick={() => setMobileTab('custom')}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all border",
                mobileTab === 'custom'
                  ? "bg-purple-200 text-purple-800 border-purple-300"
                  : "bg-card text-muted-foreground border-border hover:bg-accent"
              )}
            >
              <Sparkles className="w-4 h-4 inline mr-2" /> Custom
            </button>
          )}
        </div>

        {/* Tab Content - Full Width, Large Buttons */}
        <ScrollArea className="flex-1 rounded-lg">
          <div className="pr-4 space-y-4">
            {/* Sound Effects */}
            {mobileTab === 'sounds' && (
              <div className="space-y-4">
                <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground sticky top-0 bg-background py-2">Expressive Sounds</h3>
                <div className="grid grid-cols-2 gap-3">
                  {SOUND_EFFECTS.map((effect) => (
                    <Button 
                      key={effect.id}
                      className={cn(
                        "h-20 flex flex-col items-center justify-center gap-2 rounded-xl border-2 transition-all active:scale-95 text-sm font-bold",
                        effect.color
                      )}
                      onClick={() => addSoundEffectToText(effect)}
                    >
                      <effect.icon className="w-6 h-6" />
                      <span>{effect.label}</span>
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* Quick Phrases */}
            {mobileTab === 'phrases' && (
              <div className="space-y-3">
                <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground sticky top-0 bg-background py-2">Quick Access</h3>
                {translatedPhrases.map((phrase, idx) => (
                  <Button 
                    key={idx}
                    className="w-full h-16 flex items-center gap-3 rounded-xl border-2 border-green-200 bg-green-50 text-green-800 hover:bg-green-100 text-left justify-start px-4 font-semibold text-base"
                    onClick={() => setText(phrase.label)}
                  >
                    <phrase.icon className="w-5 h-5 shrink-0" />
                    <span>{phrase.label}</span>
                  </Button>
                ))}
              </div>
            )}

            {/* Grammar Words */}
            {mobileTab === 'grammar' && (
              <div className="space-y-4">
                <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground sticky top-0 bg-background py-2">Word box</h3>
                <div className="grid grid-cols-3 gap-2">
                  {MAIN_WORDS_GRID.map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleWordClick(item.label)}
                      className={cn(
                        "h-16 rounded-lg font-bold text-sm transition-all active:scale-95 border-2 shadow-md",
                        item.color
                      )}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Numbers */}
            {mobileTab === 'numbers' && (
              <div className="space-y-4">
                <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground sticky top-0 bg-background py-2">Numbers 0-9</h3>
                <div className="grid grid-cols-5 gap-2">
                  {SECONDARY_WORDS_GRID.map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleWordClick(item.label)}
                      className={cn(
                        "h-16 rounded-lg font-bold text-lg transition-all active:scale-95 border-2 shadow-md",
                        item.color
                      )}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Custom Words */}
            {mobileTab === 'custom' && (
              <div className="space-y-4">
                <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground sticky top-0 bg-background py-2">Your Custom Words</h3>
                <div className="grid grid-cols-2 gap-3">
                  {customWords.map((word, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleWordClick(word.label)}
                      className="h-16 rounded-lg font-bold text-sm bg-purple-100 text-purple-800 border-2 border-purple-300 hover:bg-purple-200 transition-all active:scale-95 shadow-md flex items-center justify-center"
                    >
                      {word.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Add Custom - Available in all tabs */}
            <div className="flex gap-2 pt-4">
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" className="flex-1 h-14 text-base font-bold">
                    <Plus className="w-5 h-5 mr-2" /> Word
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
                  <Button variant="outline" className="flex-1 h-14 text-base font-bold">
                    <Plus className="w-5 h-5 mr-2" /> Phrase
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
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
