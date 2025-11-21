import { useState, useEffect, useCallback } from 'react';

export type VoicePreset = 'natural' | 'cheerful' | 'serious' | 'empathetic' | 'energetic';

type VoiceSettings = {
  pitch: number;
  rate: number;
  volume: number;
  timbre: number; // Simulated via pitch/voice selection logic or subtle adjustments
  preset: VoicePreset;
  lang: string;
};

const PRESETS: Record<VoicePreset, Partial<VoiceSettings>> = {
  natural: { pitch: 1.0, rate: 1.0, timbre: 1.0 },
  cheerful: { pitch: 1.2, rate: 1.1, timbre: 1.1 },
  serious: { pitch: 0.8, rate: 0.9, timbre: 0.9 },
  empathetic: { pitch: 1.0, rate: 0.85, timbre: 1.0 },
  energetic: { pitch: 1.1, rate: 1.2, timbre: 1.1 }
};

export function useSpeech() {
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [settings, setSettings] = useState<VoiceSettings>(() => {
    const saved = localStorage.getItem('communisync-voice-settings');
    const defaults = {
      pitch: 1,
      rate: 1,
      volume: 1,
      timbre: 1,
      preset: 'natural' as VoicePreset,
      lang: 'en-US'
    };
    
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return { ...defaults, ...parsed };
      } catch (e) {
        return defaults;
      }
    }
    return defaults;
  });

  useEffect(() => {
    const loadVoices = () => {
      const availableVoices = window.speechSynthesis.getVoices();
      setVoices(availableVoices);
    };

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
    
    return () => {
      window.speechSynthesis.onvoiceschanged = null;
    };
  }, []);

  useEffect(() => {
    localStorage.setItem('communisync-voice-settings', JSON.stringify(settings));
  }, [settings]);

  // Apply preset values when preset changes
  const applyPreset = useCallback((preset: VoicePreset) => {
    const presetValues = PRESETS[preset];
    setSettings(prev => ({
      ...prev,
      preset,
      pitch: presetValues.pitch || 1,
      rate: presetValues.rate || 1,
      timbre: presetValues.timbre || 1
    }));
  }, []);

  const speak = useCallback((text: string, overrideSettings?: Partial<VoiceSettings>) => {
    if (!text) return;
    
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    const currentSettings = { ...settings, ...overrideSettings };

    // Web Speech API doesn't support 'timbre' directly. 
    // We simulate it by combining pitch with the timbre modifier.
    // A higher timbre setting pushes the pitch slightly higher to simulate 'brightness'.
    utterance.pitch = currentSettings.pitch * (currentSettings.timbre > 1 ? 1 + (currentSettings.timbre - 1) * 0.2 : 1);
    utterance.rate = currentSettings.rate;
    utterance.volume = currentSettings.volume;
    utterance.lang = currentSettings.lang;

    // Find best matching voice for language
    const voice = voices.find(v => v.lang === currentSettings.lang) || voices[0];
    if (voice) utterance.voice = voice;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  }, [settings, voices]);

  const stop = useCallback(() => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  }, []);

  return {
    speak,
    stop,
    isSpeaking,
    voices,
    settings,
    setSettings,
    applyPreset
  };
}
