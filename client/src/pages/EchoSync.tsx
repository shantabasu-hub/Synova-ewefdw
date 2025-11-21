import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Mic, Volume2, Sliders, User, Play, Sparkles, Save, Globe, Radio } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { useSpeech } from "@/hooks/use-speech";
import { toast } from "@/hooks/use-toast";

export default function EchoSync() {
  const { voices, settings, setSettings, speak, isSpeaking } = useSpeech();
  const [previewText, setPreviewText] = useState("Hello! This is my new voice.");

  // Filter voices based on selected language (rough filtering)
  const filteredVoices = voices.filter(v => v.lang.startsWith(settings.lang.split('-')[0]));

  const handleSave = () => {
    toast({
      title: "Voice Profile Saved",
      description: "Your EchoSync settings have been updated.",
    });
  };

  const handlePreview = () => {
    speak(previewText);
  };

  return (
    <div className="p-6 md:p-12 max-w-5xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-8">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-primary/20 rounded-lg text-primary">
              <Mic className="w-6 h-6" />
            </div>
            <span className="text-sm font-bold tracking-widest uppercase text-primary">EchoSync™ Studio</span>
          </div>
          <h1 className="text-4xl font-serif font-bold text-foreground">Voice Personalization</h1>
          <p className="text-muted-foreground mt-2 max-w-xl">
            Craft a voice that feels authentically yours. Adjust pitch, tone, and speed to match your personality.
          </p>
        </div>
        <Button onClick={handleSave} className="shadow-lg shadow-primary/20">
          <Save className="w-4 h-4 mr-2" /> Save Profile
        </Button>
      </div>

      <div className="grid md:grid-cols-12 gap-8">
        {/* Main Controls */}
        <div className="md:col-span-8 space-y-6">
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="w-5 h-5 text-primary" />
                Language & Region
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <Label>Language</Label>
                  <Select 
                    value={settings.lang} 
                    onValueChange={(val) => setSettings(s => ({ ...s, lang: val, voiceURI: null }))}
                  >
                    <SelectTrigger className="h-12">
                      <SelectValue placeholder="Select Language" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="en-US">English (US)</SelectItem>
                      <SelectItem value="en-GB">English (UK)</SelectItem>
                      <SelectItem value="es-ES">Spanish (Spain)</SelectItem>
                      <SelectItem value="es-MX">Spanish (Mexico)</SelectItem>
                      <SelectItem value="fr-FR">French</SelectItem>
                      <SelectItem value="de-DE">German</SelectItem>
                      <SelectItem value="it-IT">Italian</SelectItem>
                      <SelectItem value="ja-JP">Japanese</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-3">
                  <Label>Voice Preset</Label>
                  <Select 
                    value={settings.voiceURI || ""} 
                    onValueChange={(val) => setSettings(s => ({ ...s, voiceURI: val }))}
                  >
                    <SelectTrigger className="h-12">
                      <SelectValue placeholder="Choose a voice..." />
                    </SelectTrigger>
                    <SelectContent>
                      {filteredVoices.map((voice) => (
                        <SelectItem key={voice.voiceURI} value={voice.voiceURI}>
                          {voice.name}
                        </SelectItem>
                      ))}
                      {filteredVoices.length === 0 && (
                         <SelectItem value="default" disabled>No voices found for this language</SelectItem>
                      )}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sliders className="w-5 h-5 text-primary" />
                Fine Tuning
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-8">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <Label className="text-base">Pitch (Higher/Lower)</Label>
                  <span className="text-sm font-mono text-muted-foreground">{settings.pitch.toFixed(1)}x</span>
                </div>
                <Slider 
                  value={[settings.pitch]} 
                  min={0.5} 
                  max={2} 
                  step={0.1} 
                  onValueChange={([val]) => setSettings(s => ({ ...s, pitch: val }))}
                  className="py-4"
                />
                <div className="flex justify-between text-xs text-muted-foreground px-1">
                  <span>Deep</span>
                  <span>Natural</span>
                  <span>High</span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <Label className="text-base">Speed (Rate)</Label>
                  <span className="text-sm font-mono text-muted-foreground">{settings.rate.toFixed(1)}x</span>
                </div>
                <Slider 
                  value={[settings.rate]} 
                  min={0.5} 
                  max={2} 
                  step={0.1} 
                  onValueChange={([val]) => setSettings(s => ({ ...s, rate: val }))}
                  className="py-4"
                />
                <div className="flex justify-between text-xs text-muted-foreground px-1">
                  <span>Slow & Deliberate</span>
                  <span>Natural</span>
                  <span>Fast & Excited</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Visualizer / Preview */}
        <div className="md:col-span-4 space-y-6">
           <div className="bg-card border border-border rounded-3xl p-8 flex flex-col items-center justify-center min-h-[300px] relative overflow-hidden shadow-lg">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5" />
              
              {/* Abstract Voice Visualizer */}
              <div className="relative z-10 mb-8 flex items-center justify-center h-32 w-full">
                 {isSpeaking ? (
                   <div className="flex items-center gap-1 h-full">
                      {[...Array(8)].map((_, i) => (
                        <motion.div
                          key={i}
                          animate={{
                            height: ["20%", "80%", "40%", "100%", "20%"],
                          }}
                          transition={{
                            duration: 0.5 + Math.random() * 0.5,
                            repeat: Infinity,
                            repeatType: "loop",
                            ease: "easeInOut",
                            delay: i * 0.1
                          }}
                          className="w-3 bg-primary rounded-full"
                        />
                      ))}
                   </div>
                 ) : (
                   <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center">
                      <Radio className="w-10 h-10 text-primary/50" />
                   </div>
                 )}
              </div>

              <div className="w-full space-y-4 relative z-10">
                 <input 
                   className="w-full bg-background/50 border border-border rounded-xl px-4 py-3 text-center focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                   value={previewText}
                   onChange={(e) => setPreviewText(e.target.value)}
                 />
                 <Button 
                    size="lg" 
                    className="w-full rounded-xl h-12 text-lg" 
                    onClick={handlePreview}
                    disabled={isSpeaking}
                  >
                   {isSpeaking ? "Speaking..." : <><Play className="w-4 h-4 mr-2 fill-current" /> Test Voice</>}
                 </Button>
              </div>
           </div>

           <Card className="bg-secondary/20 border-secondary/50">
             <CardContent className="p-6">
               <div className="flex items-start gap-4">
                 <div className="p-2 bg-secondary/30 rounded-lg">
                   <Sparkles className="w-5 h-5 text-secondary-foreground" />
                 </div>
                 <div>
                   <h3 className="font-bold text-secondary-foreground mb-1">Pro Tip</h3>
                   <p className="text-sm text-muted-foreground">
                     Slightly lowering the pitch (0.9x) creates a warmer, more resonant tone for casual conversation.
                   </p>
                 </div>
               </div>
             </CardContent>
           </Card>
        </div>
      </div>
    </div>
  );
}
