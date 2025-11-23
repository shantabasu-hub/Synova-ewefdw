import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Mic, Volume2, Sliders, Play, Sparkles, Save, Globe, Radio, Smile, Meh, Zap, Heart, Music, Speaker } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useSpeech, VoicePreset } from "@/hooks/use-speech";
import { toast } from "@/hooks/use-toast";
import { useTranslations } from "@/hooks/use-translations";
import { cn } from "@/lib/utils";

export default function EchoSync() {
  const { settings, setSettings, speak, isSpeaking, applyPreset } = useSpeech();
  const { t } = useTranslations();
  const [previewText, setPreviewText] = useState("Hello! This is how I sound.");
  
  const EMOTION_OPTIONS = [
    { id: 'joy' as const, label: '😊 Joy', desc: 'Bright and uplifting' },
    { id: 'sadness' as const, label: '😢 Sadness', desc: 'Gentle and soft' },
    { id: 'anger' as const, label: '😠 Anger', desc: 'Sharp and intense' },
    { id: 'calm' as const, label: '😌 Calm', desc: 'Smooth and serene' },
    { id: 'surprise' as const, label: '😲 Surprise', desc: 'Dynamic and energetic' },
  ];

  const PRESET_OPTIONS: { id: VoicePreset; label: string; icon: any; desc: string }[] = [
    { id: 'natural', label: t('echosync.natural'), icon: Radio, desc: 'Balanced and clear' },
    { id: 'cheerful', label: t('echosync.cheerful'), icon: Smile, desc: 'Bright and higher pitch' },
    { id: 'serious', label: t('echosync.serious'), icon: Meh, desc: 'Lower pitch, slower pace' },
    { id: 'empathetic', label: t('echosync.empathetic'), icon: Heart, desc: 'Soft and gentle' },
    { id: 'energetic', label: t('echosync.energetic'), icon: Zap, desc: 'Fast and dynamic' },
  ];

  const handleSave = () => {
    toast({
      title: t('echosync.voiceSaved'),
      description: t('echosync.settingsUpdated'),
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
            <span className="text-sm font-bold tracking-widest uppercase text-primary">{t('echosync.studio')}</span>
          </div>
          <h1 className="text-4xl font-serif font-bold text-foreground">{t('echosync.title')}</h1>
          <p className="text-muted-foreground mt-2 max-w-xl">
            {t('echosync.subtitle')}
          </p>
        </div>
        <Button onClick={handleSave} className="shadow-lg shadow-primary/20">
          <Save className="w-4 h-4 mr-2" /> {t('echosync.saveProfile')}
        </Button>
      </div>

      <div className="grid md:grid-cols-12 gap-8">
        {/* Main Controls */}
        <div className="md:col-span-8 space-y-6">
          
          {/* Voice Personalities Grid */}
          {/* Voice Personalities Grid */}
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" />
                {t('echosync.personality')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {PRESET_OPTIONS.map((preset) => (
                  <button
                    key={preset.id}
                    onClick={() => applyPreset(preset.id)}
                    className={cn(
                      "flex flex-col items-center justify-center gap-3 p-4 rounded-xl border-2 transition-all duration-200 hover:scale-105",
                      settings.preset === preset.id
                        ? "border-primary bg-primary/5 text-primary shadow-sm"
                        : "border-border bg-card hover:border-primary/30"
                    )}
                  >
                    <preset.icon className={cn("w-8 h-8", settings.preset === preset.id ? "fill-current" : "opacity-50")} />
                    <div className="text-center">
                      <div className="font-bold text-sm">{preset.label}</div>
                      <div className="text-xs text-muted-foreground mt-1">{preset.desc}</div>
                    </div>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Emotional Expression - Natural Variation */}
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-primary" />
                Emotional Expression
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">Add natural pitch and speed variations to make speech more expressive and human-like.</p>
              
              {/* Emotion Selector */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {EMOTION_OPTIONS.map((emotion) => (
                  <button
                    key={emotion.id}
                    onClick={() => setSettings(s => ({ ...s, emotion: emotion.id }))}
                    className={cn(
                      "flex flex-col items-center justify-center gap-2 p-3 rounded-lg border-2 transition-all text-xs text-center",
                      settings.emotion === emotion.id
                        ? "border-primary bg-primary/10 text-foreground shadow-sm"
                        : "border-border bg-card/50 text-muted-foreground hover:border-primary/30"
                    )}
                  >
                    <span className="text-xl">{emotion.label.split(' ')[0]}</span>
                    <div>
                      <div className="font-semibold">{emotion.label.split(' ').slice(1).join(' ')}</div>
                      <div className="text-xs opacity-70">{emotion.desc}</div>
                    </div>
                  </button>
                ))}
              </div>

              {/* Natural Variation Toggle */}
              <div className="flex items-center justify-between p-3 rounded-lg bg-background/50 border border-border/50">
                <div>
                  <p className="font-semibold text-sm">Natural Variation</p>
                  <p className="text-xs text-muted-foreground">Adds pitch jitter & rhythm variation</p>
                </div>
                <input 
                  type="checkbox" 
                  checked={settings.naturalVariation !== false}
                  onChange={(e) => setSettings(s => ({ ...s, naturalVariation: e.target.checked }))}
                  className="w-5 h-5 rounded cursor-pointer accent-primary"
                />
              </div>

              {/* Info Box */}
              <div className="p-3 rounded-lg bg-primary/5 border border-primary/20 text-xs text-muted-foreground space-y-2">
                <p><strong>🎯 How it works:</strong></p>
                <p>• <strong>Joy:</strong> Bright pitch with uplifting rhythm</p>
                <p>• <strong>Sadness:</strong> Gentle pace with soft emphasis</p>
                <p>• <strong>Anger:</strong> Sharp variation with intense delivery</p>
                <p>• <strong>Calm:</strong> Smooth, minimal variation</p>
                <p>• <strong>Surprise:</strong> Dynamic, unexpected inflections</p>
              </div>
            </CardContent>
          </Card>

          {/* Prosody & Voice Modulation */}
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Music className="w-5 h-5 text-primary" />
                Voice Modulation & Prosody
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">Advanced audio techniques for more natural, expressive speech.</p>
              
              {/* Prosody Toggle */}
              <div className="flex items-center justify-between p-3 rounded-lg bg-background/50 border border-border/50">
                <div>
                  <p className="font-semibold text-sm">Natural Prosody</p>
                  <p className="text-xs text-muted-foreground">Pauses, emphasis & rhythm</p>
                </div>
                <input 
                  type="checkbox" 
                  checked={settings.prosodyEnabled !== false}
                  onChange={(e) => setSettings(s => ({ ...s, prosodyEnabled: e.target.checked }))}
                  className="w-5 h-5 rounded cursor-pointer accent-primary"
                />
              </div>

              {/* Dynamic Compression */}
              <div className="flex items-center justify-between p-3 rounded-lg bg-background/50 border border-border/50">
                <div>
                  <p className="font-semibold text-sm">Dynamic Compression</p>
                  <p className="text-xs text-muted-foreground">Smooth volume consistency</p>
                </div>
                <input 
                  type="checkbox" 
                  checked={settings.dynamicCompression !== false}
                  onChange={(e) => setSettings(s => ({ ...s, dynamicCompression: e.target.checked }))}
                  className="w-5 h-5 rounded cursor-pointer accent-primary"
                />
              </div>

              {/* Breath Sounds */}
              <div className="flex items-center justify-between p-3 rounded-lg bg-background/50 border border-border/50">
                <div>
                  <p className="font-semibold text-sm">Breath Simulation</p>
                  <p className="text-xs text-muted-foreground">Subtle breath sounds (coming soon)</p>
                </div>
                <input 
                  type="checkbox" 
                  disabled
                  checked={settings.breathSounds !== false}
                  className="w-5 h-5 rounded cursor-pointer accent-primary opacity-50"
                />
              </div>

              {/* Features Info */}
              <div className="p-3 rounded-lg bg-primary/5 border border-primary/20 text-xs space-y-2">
                <p><strong>✨ Advanced Features:</strong></p>
                <p>• <strong>Prosody:</strong> Automatic pauses at punctuation, emphasis on keywords (15% slower for "very", "important", etc.)</p>
                <p>• <strong>Pitch Modulation:</strong> Phrase-by-phrase pitch variation (±1-2 semitones)</p>
                <p>• <strong>Speech Rate:</strong> Keywords spoken 15% slower for emphasis, connecting words faster</p>
                <p>• <strong>Dynamic Range:</strong> Volume compression for consistent, natural-sounding delivery</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sliders className="w-5 h-5 text-primary" />
                {t('echosync.fineTuning')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                {/* Pitch */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <Label className="text-base">{t('echosync.pitch')}</Label>
                    <span className="text-sm font-mono text-muted-foreground">{settings.pitch.toFixed(2)}x</span>
                  </div>
                  <Slider 
                    value={[settings.pitch]} 
                    min={0.3} 
                    max={3.5} 
                    step={0.05} 
                    onValueChange={([val]) => setSettings(s => ({ ...s, pitch: val }))}
                    className="py-4"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground px-1">
                    <span>{t('echosync.deep')}</span>
                    <span>{t('echosync.high')}</span>
                  </div>
                </div>

                {/* Speed */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <Label className="text-base">{t('echosync.speed')}</Label>
                    <span className="text-sm font-mono text-muted-foreground">{settings.rate.toFixed(2)}x</span>
                  </div>
                  <Slider 
                    value={[settings.rate]} 
                    min={0.3} 
                    max={3.5} 
                    step={0.05} 
                    onValueChange={([val]) => setSettings(s => ({ ...s, rate: val }))}
                    className="py-4"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground px-1">
                    <span>{t('echosync.slow')}</span>
                    <span>{t('echosync.fast')}</span>
                  </div>
                </div>

                {/* Loudness */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <Label className="text-base flex items-center gap-2"><Speaker className="w-4 h-4"/> {t('echosync.loudness')}</Label>
                    <span className="text-sm font-mono text-muted-foreground">{(settings.volume * 100).toFixed(0)}%</span>
                  </div>
                  <Slider 
                    value={[settings.volume]} 
                    min={0.1} 
                    max={1} 
                    step={0.05} 
                    onValueChange={([val]) => setSettings(s => ({ ...s, volume: val }))}
                    className="py-4"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground px-1">
                    <span>{t('echosync.quiet')}</span>
                    <span>{t('echosync.loud')}</span>
                  </div>
                </div>

                {/* Timbre */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <Label className="text-base flex items-center gap-2"><Music className="w-4 h-4"/> {t('echosync.timbre')}</Label>
                    <span className="text-sm font-mono text-muted-foreground">{settings.timbre.toFixed(2)}</span>
                  </div>
                  <Slider 
                    value={[settings.timbre]} 
                    min={0.2} 
                    max={2.5} 
                    step={0.1} 
                    onValueChange={([val]) => setSettings(s => ({ ...s, timbre: val }))}
                    className="py-4"
                  />
                   <div className="flex justify-between text-xs text-muted-foreground px-1">
                    <span>{t('echosync.darker')}</span>
                    <span>{t('echosync.brighter')}</span>
                  </div>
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
                   <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center animate-pulse">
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
                   {isSpeaking ? t('echosync.speaking') : <><Play className="w-4 h-4 mr-2 fill-current" /> {t('echosync.testVoice')}</>}
                 </Button>
              </div>
           </div>

           <Card className="bg-secondary/20 border-secondary/50">
             <CardContent className="p-6">
               <div className="flex items-start gap-4">
                 <div className="p-2 bg-secondary/30 rounded-lg">
                   <Globe className="w-5 h-5 text-secondary-foreground" />
                 </div>
                 <div className="w-full">
                   <h3 className="font-bold text-secondary-foreground mb-2">{t('echosync.language')}</h3>
                   <Select 
                      value={settings.lang} 
                      onValueChange={(val) => setSettings(s => ({ ...s, lang: val }))}
                    >
                      <SelectTrigger className="h-10 w-full bg-background/50">
                        <SelectValue placeholder="Select Language" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="en-US">English (US)</SelectItem>
                        <SelectItem value="en-GB">English (UK)</SelectItem>
                        <SelectItem value="es-ES">Spanish (Spain)</SelectItem>
                        <SelectItem value="fr-FR">French</SelectItem>
                        <SelectItem value="de-DE">German</SelectItem>
                      </SelectContent>
                    </Select>
                 </div>
               </div>
             </CardContent>
           </Card>
        </div>
      </div>
    </div>
  );
}
