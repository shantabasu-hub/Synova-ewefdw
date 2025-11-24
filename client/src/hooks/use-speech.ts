import { useState, useEffect, useCallback } from "react";

export type VoicePreset =
  | "natural"
  | "cheerful"
  | "serious"
  | "empathetic"
  | "energetic";

type VoiceSettings = {
  pitch: number;
  rate: number;
  volume: number;
  timbre: number;
  preset: VoicePreset;
  lang: string;
  naturalVariation?: boolean;
  emotion?: "joy" | "sadness" | "anger" | "calm" | "surprise";
  prosodyEnabled?: boolean; // Natural pauses, emphasis
  dynamicCompression?: boolean; // Smooth volume
  breathSounds?: boolean; // Simulate breath
};

// Enhanced presets with natural variation parameters
const PRESETS: Record<VoicePreset, Partial<VoiceSettings>> = {
  natural: {
    pitch: 1.0,
    rate: 1.0,
    timbre: 1.0,
    naturalVariation: true,
    emotion: "calm",
    prosodyEnabled: true,
    dynamicCompression: true,
  },
  cheerful: {
    pitch: 1.8,
    rate: 1.5,
    timbre: 2.0,
    naturalVariation: true,
    emotion: "joy",
    prosodyEnabled: true,
    dynamicCompression: true,
  },
  serious: {
    pitch: 0.5,
    rate: 0.7,
    timbre: 0.3,
    naturalVariation: true,
    emotion: "anger",
    prosodyEnabled: true,
    dynamicCompression: true,
  },
  empathetic: {
    pitch: 0.9,
    rate: 0.65,
    timbre: 1.5,
    naturalVariation: true,
    emotion: "calm",
    prosodyEnabled: true,
    dynamicCompression: true,
  },
  energetic: {
    pitch: 1.5,
    rate: 2.2,
    timbre: 2.2,
    naturalVariation: true,
    emotion: "joy",
    prosodyEnabled: true,
    dynamicCompression: true,
  },
};

// Emotion-based audio processing parameters
const EMOTION_PROFILES = {
  joy: {
    pitchVariation: 0.15,
    rateVariation: 0.12,
    volumeEmphasis: 1.1,
    speechPattern: "bright",
  },
  sadness: {
    pitchVariation: 0.08,
    rateVariation: 0.05,
    volumeEmphasis: 0.85,
    speechPattern: "slow",
  },
  anger: {
    pitchVariation: 0.2,
    rateVariation: 0.18,
    volumeEmphasis: 1.15,
    speechPattern: "sharp",
  },
  calm: {
    pitchVariation: 0.05,
    rateVariation: 0.03,
    volumeEmphasis: 0.9,
    speechPattern: "smooth",
  },
  surprise: {
    pitchVariation: 0.25,
    rateVariation: 0.15,
    volumeEmphasis: 1.2,
    speechPattern: "dynamic",
  },
};

// Keywords that should be emphasized
const EMPHASIS_KEYWORDS = [
  "very",
  "really",
  "important",
  "critical",
  "must",
  "should",
  "can",
  "will",
  "love",
  "hate",
  "excellent",
  "terrible",
  "amazing",
  "awful",
  "perfect",
  "broken",
  "yes",
  "no",
  "always",
  "never",
  "urgent",
  "emergency",
  "help",
  "thank",
  "sorry",
];

interface Phrase {
  text: string;
  rate: number;
  pitch: number;
  volume: number;
  pauseBefore?: number;
  pauseAfter?: number;
  emphasis?: boolean;
}

// SSML Prosody and Break Parsing
interface SSMLSegment {
  type: "text" | "break" | "audio";
  content: string;
  prosody?: {
    pitch?: number;
    rate?: number;
    volume?: number;
  };
  breakDuration?: number;
  audioSrc?: string;
  audioFallback?: string;
}

// Convert SSML prosody values to Web Speech API values
const parseSSMLValue = (
  value: string | undefined,
  baseValue: number,
): number => {
  if (!value) return baseValue;

  // Handle percentage values (e.g., "200%")
  if (value.includes("%")) {
    const percent = parseFloat(value) / 100;
    return baseValue * percent;
  }

  // Handle named values
  const namedValues: Record<string, number> = {
    "x-low": 0.5,
    low: 0.75,
    medium: 1.0,
    high: 1.25,
    "x-high": 1.5,
    slower: 0.8,
    slow: 0.85,
    normal: 1.0,
    fast: 1.2,
    faster: 1.5,
    silent: 0,
    soft: 0.5,
    loud: 1.2,
    "x-soft": 0.3,
    "x-loud": 1.4,
  };

  if (namedValues[value.toLowerCase()]) {
    return baseValue * namedValues[value.toLowerCase()];
  }

  // Handle numeric values (relative)
  const numeric = parseFloat(value);
  if (!isNaN(numeric)) {
    return Math.max(0.3, Math.min(3.5, numeric));
  }

  return baseValue;
};

// Parse break time to milliseconds
const parseBreakTime = (timeStr: string | undefined): number => {
  if (!timeStr) return 100;

  if (timeStr.includes("ms")) {
    return parseFloat(timeStr);
  } else if (timeStr.includes("s")) {
    return parseFloat(timeStr) * 1000;
  }

  return parseFloat(timeStr);
};

// Play audio file with fallback to text
const playAudioFile = (
  src: string,
  fallbackText: string,
  volume: number = 1,
): Promise<{ success: boolean; duration: number }> => {
  return new Promise((resolve) => {
    const audio = new Audio(src);
    audio.volume = Math.min(1, volume);

    let timeoutId: NodeJS.Timeout;
    let hasResolved = false;

    const cleanup = () => {
      if (!hasResolved) {
        hasResolved = true;
        clearTimeout(timeoutId);
        audio.pause();
        audio.src = "";
      }
    };

    const handleSuccess = () => {
      if (!hasResolved) {
        hasResolved = true;
        clearTimeout(timeoutId);
        resolve({ success: true, duration: audio.duration * 1000 });
      }
    };

    const handleError = () => {
      cleanup();
      resolve({ success: false, duration: 0 }); // Will fall back to text TTS
    };

    // Set timeout for audio loading/playback (5 seconds max)
    timeoutId = setTimeout(() => {
      if (!hasResolved) {
        handleError();
      }
    }, 5000);

    audio.addEventListener(
      "canplay",
      () => {
        if (!hasResolved) {
          audio.play().catch(handleError);
        }
      },
      { once: true },
    );

    audio.addEventListener("ended", handleSuccess, { once: true });
    audio.addEventListener("error", handleError, { once: true });
    audio.addEventListener("abort", handleError, { once: true });

    try {
      audio.src = src;
      audio.load();
    } catch (e) {
      handleError();
    }
  });
};

// Parse SSML and extract segments
const parseSSMLText = (
  ssmlText: string,
  basePitch: number,
  baseRate: number,
  baseVolume: number,
): SSMLSegment[] => {
  const segments: SSMLSegment[] = [];

  // Remove <speak> wrapper if present
  let text = ssmlText.replace(/<\/?speak\s*\/?>/gi, "");

  // Split by prosody, break, and audio tags
  const prosodyRegex = /<prosody([^>]*)>(.*?)<\/prosody>/gis;
  const breakRegex = /<break\s+time=["']([^"']+)["']\s*\/?>/gi;
  const audioRegex = /<audio\s+src=["']([^"']+)["']\s*>(.*?)<\/audio>/gis;

  let lastIndex = 0;
  let match;

  // First, handle audio tags
  while ((match = audioRegex.exec(text)) !== null) {
    // Add text before audio tag
    if (match.index > lastIndex) {
      const beforeText = text.substring(lastIndex, match.index).trim();
      if (beforeText) {
        segments.push({
          type: "text",
          content: beforeText,
          prosody: { pitch: basePitch, rate: baseRate, volume: baseVolume },
        });
      }
    }

    const audioSrc = match[1];
    const audioFallback = match[2].trim();

    segments.push({
      type: "audio",
      content: "",
      audioSrc,
      audioFallback,
      prosody: { pitch: basePitch, rate: baseRate, volume: baseVolume },
    });

    lastIndex = match.index + match[0].length;
  }

  // Reset for prosody/break parsing
  text = text.substring(lastIndex);
  lastIndex = 0;

  // Handle break tags
  text = text.replace(breakRegex, (breakMatch, timeStr) => {
    segments.push({
      type: "break",
      content: "",
      breakDuration: parseBreakTime(timeStr),
    });
    return "";
  });

  // Handle prosody tags
  const prosodyRegexReset = /<prosody([^>]*)>(.*?)<\/prosody>/gis;
  while ((match = prosodyRegexReset.exec(text)) !== null) {
    // Add text before prosody tag
    if (match.index > lastIndex) {
      const beforeText = text.substring(lastIndex, match.index).trim();
      if (beforeText) {
        segments.push({
          type: "text",
          content: beforeText,
          prosody: { pitch: basePitch, rate: baseRate, volume: baseVolume },
        });
      }
    }

    const attrStr = match[1];
    const prosodyContent = match[2];

    // Parse prosody attributes
    const pitchMatch = /pitch=["']([^"']+)["']/i.exec(attrStr);
    const rateMatch = /rate=["']([^"']+)["']/i.exec(attrStr);
    const volumeMatch = /volume=["']([^"']+)["']/i.exec(attrStr);

    const prosody = {
      pitch: parseSSMLValue(pitchMatch?.[1], basePitch),
      rate: parseSSMLValue(rateMatch?.[1], baseRate),
      volume: parseSSMLValue(volumeMatch?.[1], baseVolume),
    };

    // Parse content inside prosody tag
    let prosodyContent_processed = prosodyContent;
    prosodyContent.replace(breakRegex, (breakMatch, timeStr) => {
      segments.push({
        type: "break",
        content: "",
        breakDuration: parseBreakTime(timeStr),
      });
      return "";
    });

    const prosodyText = prosodyContent_processed.replace(breakRegex, "").trim();
    if (prosodyText) {
      segments.push({
        type: "text",
        content: prosodyText,
        prosody,
      });
    }

    lastIndex = match.index + match[0].length;
  }

  // Add remaining text
  if (lastIndex < text.length) {
    const remainingText = text.substring(lastIndex).trim();
    if (remainingText) {
      segments.push({
        type: "text",
        content: remainingText,
        prosody: { pitch: basePitch, rate: baseRate, volume: baseVolume },
      });
    }
  }

  return segments;
};

export function useSpeech() {
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [settings, setSettings] = useState<VoiceSettings>(() => {
    const saved = localStorage.getItem("communisync-voice-settings");
    const defaults = {
      pitch: 1,
      rate: 1,
      volume: 1,
      timbre: 1,
      preset: "natural" as VoicePreset,
      lang: "en-US",
      naturalVariation: true,
      emotion: "calm" as const,
      prosodyEnabled: true,
      dynamicCompression: true,
      breathSounds: false,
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
    localStorage.setItem(
      "communisync-voice-settings",
      JSON.stringify(settings),
    );
  }, [settings]);

  const applyPreset = useCallback((preset: VoicePreset) => {
    const presetValues = PRESETS[preset];
    setSettings((prev) => ({
      ...prev,
      preset,
      pitch: presetValues.pitch || 1,
      rate: presetValues.rate || 1,
      timbre: presetValues.timbre || 1,
      naturalVariation: presetValues.naturalVariation !== false,
      emotion: presetValues.emotion || "calm",
      prosodyEnabled: presetValues.prosodyEnabled !== false,
      dynamicCompression: presetValues.dynamicCompression !== false,
    }));
  }, []);

  // Parse text into phrases for prosody control
  const parsePhrases = useCallback(
    (
      text: string,
      baseRate: number,
      basePitch: number,
      baseVolume: number,
    ): Phrase[] => {
      // Split by punctuation, but also handle text without punctuation
      const sentenceRegex = /([^.!?\n]+[.!?]*)/g;
      const rawSentences = text.match(sentenceRegex) || [text];
      const sentences = rawSentences.filter((s) => s.trim().length > 0);

      const phrases: Phrase[] = [];

      sentences.forEach((sentence) => {
        const trimmedSentence = sentence.trim();
        if (!trimmedSentence) return;

        // Split sentence into words
        const words = trimmedSentence.split(/\s+/);
        let currentPhrase = "";

        words.forEach((word, idx) => {
          currentPhrase += (currentPhrase ? " " : "") + word;

          // Check if word is emphasized keyword
          const cleanWord = word.toLowerCase().replace(/[.,!?;:]/g, "");
          const isKeyword = EMPHASIS_KEYWORDS.includes(cleanWord);

          // Create phrase at punctuation or at end of sentence/words
          const isPunctuation = /[.!?,;:]/.test(word[word.length - 1]);
          const isEndOfSentence = idx === words.length - 1;

          if (isPunctuation || isEndOfSentence) {
            let phraseRate = baseRate;
            let phrasePitch = basePitch;
            let phraseVolume = baseVolume;

            if (isKeyword) {
              // Emphasize keywords: slow down, increase pitch/volume
              phraseRate *= 0.85; // Slow down by 15%
              phrasePitch *= 1.1; // Increase pitch by 10%
              phraseVolume = Math.min(1, phraseVolume * 1.15); // Increase volume by 15%
            }

            // Determine pause duration based on punctuation or end of sentence
            let pauseAfter = 20;
            if (isPunctuation) {
              pauseAfter = word.endsWith("?") ? 100 : 30; // Shorter pause for exclamation
            } else if (isEndOfSentence) {
              pauseAfter = 80; // Natural pause at end of sentence
            }

            phrases.push({
              text: currentPhrase,
              rate: phraseRate,
              pitch: phrasePitch,
              volume: phraseVolume,
              pauseAfter,
              emphasis: isKeyword,
            });

            currentPhrase = "";
          }
        });

        // Push any remaining phrase
        if (currentPhrase.trim()) {
          phrases.push({
            text: currentPhrase,
            rate: baseRate,
            pitch: basePitch,
            volume: baseVolume,
            pauseAfter: 80,
          });
        }
      });

      return phrases;
    },
    [],
  );

  // Apply natural variation to pitch and rate based on emotion
  const applyNaturalVariation = useCallback(
    (basePitch: number, baseRate: number, emotion: string) => {
      const profile =
        EMOTION_PROFILES[emotion as keyof typeof EMOTION_PROFILES] ||
        EMOTION_PROFILES.calm;

      // Pitch variation: ±1-2 semitones (approximately ±5-10%)
      const pitchJitter =
        (Math.random() - 0.5) * 2 * (profile.pitchVariation * 0.1); // ±5-10% of base
      const variatedPitch = Math.max(
        0.3,
        Math.min(3.5, basePitch + pitchJitter),
      );

      // Rate/Speed variation: Natural rhythm changes
      const rateJitter =
        (Math.random() - 0.5) * 2 * (profile.rateVariation * 0.1);
      const variatedRate = Math.max(0.3, Math.min(3.5, baseRate + rateJitter));

      return {
        pitch: variatedPitch,
        rate: variatedRate,
        volumeMultiplier: profile.volumeEmphasis,
        speechPattern: profile.speechPattern,
      };
    },
    [],
  );

  // SSML-like tag patterns for audio effects
  interface AudioEffect {
    pattern: RegExp;
    name: string;
    audioHandler: (lang: string, voice?: SpeechSynthesisVoice) => Promise<void>;
  }

  // Create realistic sigh effect - man breathing out
          // Create realistic sigh effect - man breathing out
          const createSighEffect = (lang: string, voice?: SpeechSynthesisVoice) => {
            return new Promise<void>((resolve) => {
              // Segments of the sigh, from stronger to softer
              const segments = ['haa', 'aa', 'h'];
              const startPitch = 0.6;   // lower male-ish pitch
              const startVolume = 0.8;

              let delay = 0;
              segments.forEach((sound, idx) => {
                setTimeout(() => {
                  const u = new SpeechSynthesisUtterance(sound);
                  const t = segments.length > 1 ? idx / (segments.length - 1) : 0;

                  // Pitch slowly drops as air runs out
                  u.pitch = startPitch - t * 0.25;
                  // Volume fades out
                  u.volume = Math.max(0.15, startVolume * (1 - t * 0.8));
                  // A bit slow and breathy
                  u.rate = 0.7;
                  u.lang = lang;
                  if (voice) u.voice = voice;

                  if (idx === segments.length - 1) {
                    u.onend = () => resolve();
                    u.onerror = () => resolve();
                  }

                  window.speechSynthesis.speak(u);
                }, delay);

                delay += 220; // time between segments
              });
            });
          };

          window.speechSynthesis.speak(utterance);
        }, delay);
        delay += 200; // Sustained exhale intervals
      });
    });
  };

  // Create breath effect
  const createBreathEffect = (lang: string, voice?: SpeechSynthesisVoice) => {
    return new Promise<void>((resolve) => {
      const utterance = new SpeechSynthesisUtterance("hhh");
      utterance.pitch = 1.0;
      utterance.volume = 0.4;
      utterance.rate = 0.6;
      utterance.lang = lang;
      if (voice) utterance.voice = voice;
      utterance.onend = () => resolve();
      utterance.onerror = () => resolve();
      window.speechSynthesis.speak(utterance);
    });
  };

  // Create gasp effect - sharp intake of breath
// Create gasp effect - sharp intake of breath
const createGaspEffect = (lang: string, voice?: SpeechSynthesisVoice) => {
  return new Promise<void>((resolve) => {
    const u = new SpeechSynthesisUtterance('ah');

    // Higher, sudden pitch for surprise
    u.pitch = 1.8;
    // Full volume, quick
    u.volume = 1.0;
    u.rate = 2.1; // very fast, like an inhale
    u.lang = lang;
    if (voice) u.voice = voice;

    u.onend = () => resolve();
    u.onerror = () => resolve();

    window.speechSynthesis.speak(u);
  });
};

  // Create shock effect - "Ooooh!" with increasing pitch
  const createShockEffect = (lang: string, voice?: SpeechSynthesisVoice) => {
    return new Promise<void>((resolve) => {
      const segments = ["Ooo", "oooh"];
      const startPitch = 0.8;

      let delay = 0;
      segments.forEach((sound, idx) => {
        setTimeout(() => {
          const utterance = new SpeechSynthesisUtterance(sound);
          const factor = idx / (segments.length - 1);
          // Pitch increases significantly from low to high
          utterance.pitch = startPitch + factor * 1.5; // Climbs from 0.8 to 2.3
          utterance.volume = 0.8 + factor * 0.2; // Volume increases slightly
          utterance.rate = 0.8; // Steady, drawn-out pace
          utterance.lang = lang;
          if (voice) utterance.voice = voice;

          if (idx === segments.length - 1) {
            utterance.onend = () => resolve();
            utterance.onerror = () => resolve();
          }

          window.speechSynthesis.speak(utterance);
        }, delay);
        delay += 200;
      });
    });
  };

  // Speak with advanced prosody and modulation
  const speak = useCallback(
    (text: string, overrideSettings?: Partial<VoiceSettings>) => {
      if (!text) return;

      window.speechSynthesis.cancel();

      const currentSettings = { ...settings, ...overrideSettings };

      // Check if this is a sound effect from the sound button
      const isSigh =
        typeof window !== "undefined" &&
        sessionStorage.getItem("nextSoundIsSigh") === "true";
      const isGasp =
        typeof window !== "undefined" &&
        sessionStorage.getItem("nextSoundIsGasp") === "true";

      if (isSigh) {
        sessionStorage.removeItem("nextSoundIsSigh");
        createSighEffect(
          currentSettings.lang,
          voices.find((v) => v.lang === currentSettings.lang) || voices[0],
        ).then(() => {
          setIsSpeaking(false);
        });
        setIsSpeaking(true);
        return;
      }

      if (isGasp) {
        sessionStorage.removeItem("nextSoundIsGasp");
        createGaspEffect(
          currentSettings.lang,
          voices.find((v) => v.lang === currentSettings.lang) || voices[0],
        ).then(() => {
          setIsSpeaking(false);
        });
        setIsSpeaking(true);
        return;
      }

      // Base pitch calculation with timbre
      let basePitch =
        currentSettings.pitch *
        (currentSettings.timbre > 1
          ? 1 + (currentSettings.timbre - 1) * 0.2
          : 1);
      let baseRate = currentSettings.rate;
      let baseVolume = currentSettings.volume;

      // Apply natural audio processing variations based on emotion
      if (currentSettings.naturalVariation && currentSettings.emotion) {
        const variation = applyNaturalVariation(
          basePitch,
          baseRate,
          currentSettings.emotion,
        );
        basePitch = variation.pitch;
        baseRate = variation.rate;
        baseVolume = Math.min(1, baseVolume * variation.volumeMultiplier);
      }

      // Check for SSML with prosody, breaks, and audio
      const hasSSML = /<prosody|<break|<speak|<audio/i.test(text);
      const hasSoundEffects =
        /\[(sighs?|gasps?|breathes?|shocks?)\]|<(sigh|gasp|breath|shock)\s*\/?>/gi.test(
          text,
        );

      if (hasSSML || hasSoundEffects) {
        const voice =
          voices.find((v) => /Google|Microsoft|Natural|Neural/i.test(v.name)) ||
          voices.find((v) => v.lang === currentSettings.lang) ||
          voices.find((v) =>
            v.lang.startsWith(currentSettings.lang.slice(0, 2)),
          ) ||
          voices[0];
        let delay = 0;
        let hasStarted = false;

        // Parse SSML if present
        if (hasSSML) {
          const ssmlSegments = parseSSMLText(
            text,
            basePitch,
            baseRate,
            baseVolume,
          );

          ssmlSegments.forEach((segment, segIdx) => {
            if (segment.type === "break") {
              delay += segment.breakDuration || 100;
            } else if (segment.type === "audio" && segment.audioSrc) {
              setTimeout(async () => {
                const audioVolume = segment.prosody?.volume || baseVolume;
                const result = await playAudioFile(
                  segment.audioSrc!,
                  segment.audioFallback || "sigh",
                  audioVolume,
                );

                if (!result.success && segment.audioFallback) {
                  // Audio failed, fall back to text TTS
                  const utterance = new SpeechSynthesisUtterance(
                    segment.audioFallback,
                  );
                  utterance.pitch = segment.prosody?.pitch || basePitch;
                  utterance.rate = segment.prosody?.rate || baseRate;
                  utterance.volume = audioVolume;
                  utterance.lang = currentSettings.lang;
                  if (voice) utterance.voice = voice;

                  if (!hasStarted) {
                    utterance.onstart = () => setIsSpeaking(true);
                    hasStarted = true;
                  }

                  window.speechSynthesis.speak(utterance);
                }

                delay += result.duration + 100;
              }, delay);

              delay += 1000; // Default audio duration estimate
            } else if (segment.type === "text" && segment.content.trim()) {
              setTimeout(() => {
                const utterance = new SpeechSynthesisUtterance(segment.content);
                utterance.pitch = segment.prosody?.pitch || basePitch;
                utterance.rate = segment.prosody?.rate || baseRate;
                utterance.volume = Math.min(
                  1,
                  segment.prosody?.volume || baseVolume,
                );
                utterance.lang = currentSettings.lang;
                if (voice) utterance.voice = voice;

                if (!hasStarted) {
                  utterance.onstart = () => setIsSpeaking(true);
                  hasStarted = true;
                }
                if (segIdx === ssmlSegments.length - 1) {
                  utterance.onend = () => setIsSpeaking(false);
                  utterance.onerror = () => setIsSpeaking(false);
                }

                window.speechSynthesis.speak(utterance);
              }, delay);

              const estimatedDuration =
                (segment.content.split(" ").length * 150) /
                (segment.prosody?.rate || baseRate);
              delay += estimatedDuration + 50;
            }
          });
          return;
        }

        // Handle sound effects (non-SSML)
        const parts: Array<{ type: "text" | "effect"; content: string }> = [];

        const textWithMarkers = text
          .replace(/\[sighs?\]/gi, "|SIGH|")
          .replace(/\[gasps?\]/gi, "|GASP|")
          .replace(/\[breathes?\]/gi, "|BREATH|")
          .replace(/\[shocks?\]/gi, "|SHOCK|")
          .replace(/<sigh\s*\/?>/gi, "|SIGH|")
          .replace(/<gasp\s*\/?>/gi, "|GASP|")
          .replace(/<breath\s*\/?>/gi, "|BREATH|")
          .replace(/<shock\s*\/?>/gi, "|SHOCK|");

        const segments = textWithMarkers.split(/([\|][A-Z]+[\|])/);

        segments.forEach((segment) => {
          if (segment === "|SIGH|") {
            parts.push({ type: "effect", content: "sigh" });
          } else if (segment === "|GASP|") {
            parts.push({ type: "effect", content: "gasp" });
          } else if (segment === "|BREATH|") {
            parts.push({ type: "effect", content: "breath" });
          } else if (segment === "|SHOCK|") {
            parts.push({ type: "effect", content: "shock" });
          } else if (segment.trim()) {
            parts.push({ type: "text", content: segment });
          }
        });

        parts.forEach((part, partIdx) => {
          if (part.type === "effect") {
            setTimeout(() => {
              if (part.content === "sigh") {
                createSighEffect(currentSettings.lang, voice);
              } else if (part.content === "gasp") {
                createGaspEffect(currentSettings.lang, voice);
              } else if (part.content === "breath") {
                createBreathEffect(currentSettings.lang, voice);
              } else if (part.content === "shock") {
                createShockEffect(currentSettings.lang, voice);
              }
            }, delay);
            delay += 400;
          } else {
            setTimeout(() => {
              const utterance = new SpeechSynthesisUtterance(part.content);
              utterance.pitch = basePitch;
              utterance.rate = baseRate;
              utterance.volume = baseVolume;
              utterance.lang = currentSettings.lang;
              if (voice) utterance.voice = voice;

              if (!hasStarted) {
                utterance.onstart = () => setIsSpeaking(true);
                hasStarted = true;
              }
              if (partIdx === parts.length - 1) {
                utterance.onend = () => setIsSpeaking(false);
                utterance.onerror = () => setIsSpeaking(false);
              }

              window.speechSynthesis.speak(utterance);
            }, delay);

            const estimatedDuration =
              (part.content.split(" ").length * 150) / baseRate;
            delay += estimatedDuration + 50;
          }
        });
        return;
      }

      // Parse into phrases for prosody control if enabled
      if (currentSettings.prosodyEnabled) {
        const phrases = parsePhrases(text, baseRate, basePitch, baseVolume);

        let delay = 0;
        phrases.forEach((phrase, idx) => {
          setTimeout(() => {
            if (!window.speechSynthesis.paused) {
              const utterance = new SpeechSynthesisUtterance(phrase.text);

              // Apply phrase-specific modulation
              utterance.pitch = phrase.pitch;
              utterance.rate = phrase.rate;
              utterance.volume = Math.min(1, phrase.volume);
              utterance.lang = currentSettings.lang;

              const voice =
                voices.find((v) => v.lang === currentSettings.lang) ||
                voices[0];
              if (voice) utterance.voice = voice;

              if (idx === 0) utterance.onstart = () => setIsSpeaking(true);
              if (idx === phrases.length - 1) {
                utterance.onend = () => setIsSpeaking(false);
                utterance.onerror = () => setIsSpeaking(false);
              }

              window.speechSynthesis.speak(utterance);
            }
          }, delay);

          // Calculate delay for next phrase (estimate based on text length and rate)
          // More accurate: roughly 150ms per word at normal speed
          const estimatedDuration =
            (phrase.text.split(" ").length * 150) / phrase.rate;
          delay += estimatedDuration + (phrase.pauseAfter || 0);
        });
      } else {
        // More human-like single utterance speaking
        const utterance = new SpeechSynthesisUtterance(text);

        // Try to pick the best, most natural voice
        const voices = window.speechSynthesis.getVoices();
        let bestVoice =
          voices.find(v => v.name.includes("Google") && v.lang.startsWith("en")) ||
          voices.find(v => v.name.toLowerCase().includes("natural")) ||
          voices.find(v => v.lang.startsWith("en")) ||
          voices[0];

        if (bestVoice) utterance.voice = bestVoice;

        // Natural human pacing
        utterance.rate = 0.95;   // slightly slower = more natural
        utterance.pitch = 1.02;  // tiny rise for realism
        utterance.volume = 1.0;

        // Subtle random variation each time
        utterance.pitch += (Math.random() * 0.06 - 0.03);  // ±3%
        utterance.rate += (Math.random() * 0.04 - 0.02);   // ±2%

        utterance.onstart = () => setIsSpeaking(true);
        utterance.onend = () => setIsSpeaking(false);
        utterance.onerror = () => setIsSpeaking(false);

        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(utterance);
      }
    },
    [settings, voices, applyNaturalVariation, parsePhrases],
  );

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
    applyNaturalVariation,
  };
}
