import { useState, useEffect, useCallback } from 'react';

export type VoicePreset = 'natural' | 'cheerful' | 'serious' | 'empathetic' | 'energetic';

type VoiceSettings = {
  pitch: number;
  rate: number;
  volume: number;
  timbre: number; // Simulated via pitch/voice selection logic or subtle adjustments
  preset: VoicePreset;
  lang: string;
  naturalVariation?: boolean; // Enable pitch/speed variation
  emotion?: 'joy' | 'sadness' | 'anger' | 'calm' | 'surprise'; // Emotional tone
};

// Enhanced presets with natural variation parameters
const PRESETS: Record<VoicePreset, Partial<VoiceSettings>> = {
  natural: { pitch: 1.0, rate: 1.0, timbre: 1.0, naturalVariation: true, emotion: 'calm' },
  cheerful: { pitch: 1.8, rate: 1.5, timbre: 2.0, naturalVariation: true, emotion: 'joy' },
  serious: { pitch: 0.5, rate: 0.7, timbre: 0.3, naturalVariation: true, emotion: 'anger' },
  empathetic: { pitch: 0.9, rate: 0.65, timbre: 1.5, naturalVariation: true, emotion: 'calm' },
  energetic: { pitch: 1.5, rate: 2.2, timbre: 2.2, naturalVariation: true, emotion: 'joy' }
};

// Emotion-based audio processing parameters
const EMOTION_PROFILES = {
  joy: { pitchVariation: 0.15, rateVariation: 0.12, volumeEmphasis: 1.1, speechPattern: 'bright' },
  sadness: { pitchVariation: 0.08, rateVariation: 0.05, volumeEmphasis: 0.85, speechPattern: 'slow' },
  anger: { pitchVariation: 0.2, rateVariation: 0.18, volumeEmphasis: 1.15, speechPattern: 'sharp' },
  calm: { pitchVariation: 0.05, rateVariation: 0.03, volumeEmphasis: 0.9, speechPattern: 'smooth' },
  surprise: { pitchVariation: 0.25, rateVariation: 0.15, volumeEmphasis: 1.2, speechPattern: 'dynamic' }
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
      lang: 'en-US',
      naturalVariation: true,
      emotion: 'calm' as const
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
      timbre: presetValues.timbre || 1,
      naturalVariation: presetValues.naturalVariation !== false,
      emotion: presetValues.emotion || 'calm'
    }));
  }, []);

  // Apply natural variation to pitch and rate based on emotion
  const applyNaturalVariation = useCallback((basePitch: number, baseRate: number, emotion: string) => {
    const profile = EMOTION_PROFILES[emotion as keyof typeof EMOTION_PROFILES] || EMOTION_PROFILES.calm;
    
    // Pitch variation: Add subtle natural jitter to pitch
    const pitchJitter = (Math.random() - 0.5) * 2 * profile.pitchVariation;
    const variatedPitch = Math.max(0.3, Math.min(3.5, basePitch + pitchJitter));
    
    // Rate/Speed variation: Add natural rhythm variation
    const rateJitter = (Math.random() - 0.5) * 2 * profile.rateVariation;
    const variatedRate = Math.max(0.3, Math.min(3.5, baseRate + rateJitter));
    
    return {
      pitch: variatedPitch,
      rate: variatedRate,
      volumeMultiplier: profile.volumeEmphasis,
      speechPattern: profile.speechPattern
    };
  }, []);

  const speak = useCallback((text: string, overrideSettings?: Partial<VoiceSettings>) => {
    if (!text) return;
    
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    const currentSettings = { ...settings, ...overrideSettings };

    // Base pitch calculation with timbre
    let basePitch = currentSettings.pitch * (currentSettings.timbre > 1 ? 1 + (currentSettings.timbre - 1) * 0.2 : 1);
    let baseRate = currentSettings.rate;
    let baseVolume = currentSettings.volume;

    // Apply natural audio processing variations based on emotion
    if (currentSettings.naturalVariation && currentSettings.emotion) {
      const variation = applyNaturalVariation(basePitch, baseRate, currentSettings.emotion);
      basePitch = variation.pitch;
      baseRate = variation.rate;
      
      // Apply emotional volume emphasis
      baseVolume = Math.min(1, baseVolume * variation.volumeMultiplier);
    }

    // Apply settings to utterance
    utterance.pitch = basePitch;
    utterance.rate = baseRate;
    utterance.volume = baseVolume;
    utterance.lang = currentSettings.lang;

    // Find best matching voice for language
    const voice = voices.find(v => v.lang === currentSettings.lang) || voices[0];
    if (voice) utterance.voice = voice;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  }, [settings, voices, applyNaturalVariation]);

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
    applyPreset,
    applyNaturalVariation
  };
}
