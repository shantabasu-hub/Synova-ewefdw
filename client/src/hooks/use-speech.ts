import { useState, useEffect, useCallback } from 'react';

type VoiceSettings = {
  pitch: number;
  rate: number;
  volume: number;
  voiceURI: string | null;
  lang: string;
};

export function useSpeech() {
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [settings, setSettings] = useState<VoiceSettings>(() => {
    const saved = localStorage.getItem('communisync-voice-settings');
    return saved ? JSON.parse(saved) : {
      pitch: 1,
      rate: 1,
      volume: 1,
      voiceURI: null,
      lang: 'en-US'
    };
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

  const speak = useCallback((text: string, overrideSettings?: Partial<VoiceSettings>) => {
    if (!text) return;
    
    // Cancel current speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    const currentSettings = { ...settings, ...overrideSettings };

    utterance.pitch = currentSettings.pitch;
    utterance.rate = currentSettings.rate;
    utterance.volume = currentSettings.volume;
    utterance.lang = currentSettings.lang;

    if (currentSettings.voiceURI) {
      const voice = voices.find(v => v.voiceURI === currentSettings.voiceURI);
      if (voice) utterance.voice = voice;
    }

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
    setSettings
  };
}
