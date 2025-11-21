import { useState, useEffect, useRef } from "react";
import { Mic, Play, Volume2, Smile, Frown, Laugh, Meh, Heart, ThumbsUp, Coffee, Clock, Sun, Moon, Plus, X, Trash2, MoreHorizontal, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { useSpeech } from "@/hooks/use-speech";
import { toast } from "@/hooks/use-toast";

// Types
type WordCategory = "custom" | "articles" | "conjunctions" | "prepositions" | "pronouns" | "verbs" | "emotions";

const INITIAL_WORD_BANK: Record<Exclude<WordCategory, "custom">, string[]> = {
  articles: ["the", "a", "an", "that", "this", "those", "these"],
  conjunctions: ["and", "but", "or", "because", "if", "so", "when", "while", "although"],
  prepositions: ["in", "on", "at", "to", "for", "with", "about", "from", "by", "up", "down"],
  pronouns: ["I", "you", "he", "she", "it", "we", "they", "my", "your", "who", "what"],
  verbs: ["want", "need", "like", "go", "have", "can", "will", "do", "make", "see", "hear"],
  emotions: ["happy", "sad", "angry", "excited", "tired", "confused", "love", "hate", "hope"]
};

const SOUND_EFFECTS = [
  { id: "laugh", label: "Laugh", icon: Laugh, text: "Hahaha! That is funny.", color: "bg-yellow-50 text-yellow-600 border-yellow-200 hover:bg-yellow-100 hover:border-yellow-300" },
  { id: "sigh", label: "Sigh", icon: Meh, text: "Ugh...", color: "bg-blue-50 text-blue-600 border-blue-200 hover:bg-blue-100 hover:border-blue-300" },
  { id: "giggle", label: "Giggle", icon: Smile, text: "Hehe!", color: "bg-pink-50 text-pink-600 border-pink-200 hover:bg-pink-100 hover:border-pink-300" },
  { id: "pfftt", label: "Pfftt", icon: Frown, text: "Pfft, whatever.", color: "bg-orange-50 text-orange-600 border-orange-200 hover:bg-orange-100 hover:border-orange-300" },
];

export default function Talk() {
  const { speak, stop, isSpeaking, settings } = useSpeech();
  const [text, setText] = useState("");
  const [customWords, setCustomWords] = useState<string[]>(() => {
    const saved = localStorage.getItem('communisync-custom-words');
    return saved ? JSON.parse(saved) : [];
  });
  const [customPhrases, setCustomPhrases] = useState<{icon: any, label: string}[]>([
    { icon: Sun, label: "Good Morning" },
    { icon: Moon, label: "Good Night" },
    { icon: Coffee, label: "I need water" },
    { icon: ThumbsUp, label: "Thank you" },
    { icon: Clock, label: "Wait a moment" },
    { icon: Heart, label: "I love you" },
  ]);
  
  const [newWord, setNewWord] = useState("");
  const [newPhrase, setNewPhrase] = useState("");

  useEffect(() => {
    localStorage.setItem('communisync-custom-words', JSON.stringify(customWords));
  }, [customWords]);

  const handleSpeak = () => {
    if (isSpeaking) {
      stop();
    } else {
      speak(text);
    }
  };

  const handleWordClick = (word: string) => {
    setText(prev => prev ? `${prev} ${word}` : word);
  };

  const handleAddCustomWord = () => {
    if (newWord.trim()) {
      setCustomWords([...customWords, newWord.trim()]);
      setNewWord("");
      toast({ title: "Word Added", description: `"${newWord}" added to your bank.` });
    }
  };

  const handleRemoveCustomWord = (wordToRemove: string) => {
    setCustomWords(customWords.filter(w => w !== wordToRemove));
  };

  const playSoundEffect = (effect: typeof SOUND_EFFECTS[0]) => {
    // In a real app, this would play an audio file.
    // For prototype, we use expressive TTS with modified parameters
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
  
  // Auto-focus textarea when text changes programmatically
  useEffect(() => {
    if (textareaRef.current) {
       textareaRef.current.focus();
       // Move cursor to end
       textareaRef.current.setSelectionRange(textareaRef.current.value.length, textareaRef.current.value.length);
    }
  }, [text]);

  return (
    <div className="h-[calc(100vh-2rem)] flex flex-col lg:flex-row gap-6 p-4 md:p-6 max-w-[1600px] mx-auto">
      
      {/* LEFT COLUMN: Word Bank */}
      <div className="lg:w-80 xl:w-96 flex flex-col gap-4 h-full order-2 lg:order-1">
        <Card className="h-full border-border/50 bg-card/50 shadow-sm flex flex-col overflow-hidden">
          <div className="p-4 border-b border-border/50 bg-secondary/20">
            <h3 className="font-serif font-semibold text-lg flex items-center gap-2">
              <MoreHorizontal className="w-4 h-4 text-primary" /> Word Bank
            </h3>
          </div>
          <Tabs defaultValue="pronouns" className="flex-1 flex flex-col overflow-hidden">
            <ScrollArea className="w-full border-b border-border/50 bg-background/50">
              <TabsList className="w-full justify-start h-12 p-0 bg-transparent rounded-none">
                 {Object.keys(INITIAL_WORD_BANK).map(cat => (
                   <TabsTrigger 
                    key={cat} 
                    value={cat}
                    className="h-full rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-primary/5 px-4 capitalize"
                   >
                     {cat}
                   </TabsTrigger>
                 ))}
                 <TabsTrigger value="custom" className="h-full rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-primary/5 px-4">
                   Custom
                 </TabsTrigger>
              </TabsList>
            </ScrollArea>

            <div className="flex-1 overflow-y-auto p-4 bg-background/30">
              {Object.entries(INITIAL_WORD_BANK).map(([cat, words]) => (
                <TabsContent key={cat} value={cat} className="mt-0 grid grid-cols-2 gap-2 outline-none animate-in fade-in slide-in-from-bottom-2">
                  {words.map(word => (
                    <Button 
                      key={word} 
                      variant="outline" 
                      className="justify-start font-normal hover:border-primary hover:text-primary transition-colors bg-background/50"
                      onClick={() => handleWordClick(word)}
                    >
                      {word}
                    </Button>
                  ))}
                </TabsContent>
              ))}
              
              <TabsContent value="custom" className="mt-0 space-y-4 outline-none h-full flex flex-col">
                <div className="flex gap-2">
                  <Input 
                    placeholder="Add new word..." 
                    value={newWord}
                    onChange={(e) => setNewWord(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAddCustomWord()}
                  />
                  <Button size="icon" onClick={handleAddCustomWord}><Plus className="w-4 h-4" /></Button>
                </div>
                <div className="grid grid-cols-2 gap-2 flex-1 content-start">
                  {customWords.map((word) => (
                    <div key={word} className="group relative">
                      <Button 
                        variant="outline" 
                        className="w-full justify-start font-normal hover:border-primary hover:text-primary bg-background/50"
                        onClick={() => handleWordClick(word)}
                      >
                        {word}
                      </Button>
                      <button 
                        onClick={(e) => { e.stopPropagation(); handleRemoveCustomWord(word); }}
                        className="absolute right-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 text-destructive hover:bg-destructive/10 p-1 rounded"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                  {customWords.length === 0 && (
                    <div className="col-span-2 text-center py-8 text-muted-foreground text-sm italic">
                      No custom words yet. Add some above!
                    </div>
                  )}
                </div>
              </TabsContent>
            </div>
          </Tabs>
        </Card>
      </div>

      {/* CENTER COLUMN: Chat & Input */}
      <div className="flex-1 flex flex-col gap-6 h-full order-1 lg:order-2">
        
        {/* Input Area */}
        <div className="flex-1 bg-card rounded-[2rem] shadow-sm border border-border/50 p-6 md:p-8 flex flex-col gap-4 relative overflow-hidden">
           <div className="absolute top-4 right-6 flex items-center gap-2">
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                {settings.lang === 'en-US' ? 'English (US)' : settings.lang}
              </span>
              <div className={cn("w-2 h-2 rounded-full", isSpeaking ? "bg-green-500 animate-pulse" : "bg-muted-foreground/30")} />
           </div>

           <textarea
            ref={textareaRef}
            className="flex-1 w-full bg-transparent resize-none border-none focus:ring-0 text-4xl md:text-5xl font-serif placeholder:text-muted-foreground/20 outline-none leading-tight"
            placeholder="Type to speak..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          
          <div className="flex justify-between items-end pt-4 border-t border-border/10">
            <div className="flex gap-2">
               <Button 
                variant="ghost" 
                size="icon" 
                className="rounded-full text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                onClick={() => setText("")}
                disabled={!text}
               >
                <Trash2 className="w-5 h-5" />
              </Button>
            </div>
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

        {/* Quick Phrases */}
        <div className="h-48 xl:h-56 flex flex-col">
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
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-3 xl:grid-cols-4 gap-3 pb-2">
              {customPhrases.map((phrase, idx) => (
                <Button 
                  key={idx} 
                  variant="outline" 
                  className="h-24 flex flex-col gap-2 rounded-2xl border-2 border-border/50 hover:border-primary/50 hover:bg-primary/5 transition-all whitespace-normal p-2"
                  onClick={() => {
                    setText(phrase.label);
                    speak(phrase.label);
                  }}
                >
                  <phrase.icon className="w-6 h-6 mb-1 opacity-50 text-primary" />
                  <span className="text-sm font-medium text-center leading-tight line-clamp-2">{phrase.label}</span>
                </Button>
              ))}
            </div>
          </ScrollArea>
        </div>
      </div>

      {/* RIGHT COLUMN: Sound Board */}
      <div className="lg:w-64 xl:w-72 h-full flex flex-col gap-4 order-3">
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
                  "h-20 flex flex-row items-center justify-start gap-4 px-6 rounded-xl border-2 transition-all duration-200 hover:scale-[1.02]",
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
