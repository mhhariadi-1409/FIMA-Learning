import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Loader2, Pause, Play, Square, Volume2 } from 'lucide-react';
import {
  GeminiVoiceName,
  pickBestIndonesianVoice,
  requestNaturalGeminiTTS,
  SemanticVoiceChunk,
  splitSemanticVoiceChunks,
  toSpokenIndonesian,
  VOICE_MODE_CONFIGS,
  VOICE_PERSONAS,
  VoiceMode,
} from '../utils/speechNarration';

interface VoiceNarrationBarProps {
  title?: string;
  narrationText: string;
  compact?: boolean;
  className?: string;
}

export const VoiceNarrationBar: React.FC<VoiceNarrationBarProps> = ({
  title = 'Dengarkan Penjelasan (Voice Over Jeda Bermakna)',
  narrationText,
  compact = false,
  className = '',
}) => {
  const [voiceMode, setVoiceMode] = useState<VoiceMode>('standar');
  const [persona, setPersona] = useState<GeminiVoiceName>('Kore');
  const [status, setStatus] = useState<'idle' | 'loading' | 'playing'>('idle');
  const [providerLabel, setProviderLabel] = useState<string>('Siap Putar');
  const [activeChunk, setActiveChunk] = useState<SemanticVoiceChunk | null>(null);
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const sessionRef = useRef<number>(0);
  const timerRef = useRef<number | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const speechSupported =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof SpeechSynthesisUtterance !== 'undefined';

  useEffect(() => {
    if (!speechSupported) return;
    const synth = window.speechSynthesis;
    const loadVoices = () => {
      const list = synth.getVoices();
      if (list.length > 0) setAvailableVoices(list);
    };
    loadVoices();
    synth.addEventListener?.('voiceschanged', loadVoices);
    return () => {
      synth.removeEventListener?.('voiceschanged', loadVoices);
    };
  }, [speechSupported]);

  const chunks = useMemo(() => {
    const spoken = toSpokenIndonesian(narrationText);
    return splitSemanticVoiceChunks(spoken, voiceMode);
  }, [narrationText, voiceMode]);

  const stopPlayback = useCallback(() => {
    sessionRef.current += 1;
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    if (speechSupported) {
      window.speechSynthesis.cancel();
    }
    setStatus('idle');
    setActiveChunk(null);
  }, [speechSupported]);

  useEffect(() => {
    return () => {
      stopPlayback();
    };
  }, [stopPlayback]);

  // Stop if underlying narration changes
  useEffect(() => {
    stopPlayback();
  }, [narrationText, stopPlayback]);

  const playBrowserSemanticChunks = useCallback(
    (sessionId: number, currentChunks: SemanticVoiceChunk[], mode: VoiceMode) => {
      if (!speechSupported || currentChunks.length === 0) {
        setStatus('idle');
        return;
      }

      const bestVoice = pickBestIndonesianVoice(availableVoices);
      const cfg = VOICE_MODE_CONFIGS[mode];
      setProviderLabel(
        bestVoice ? `Jeda Bermakna · ${bestVoice.name}` : 'Jeda Bermakna · Bahasa Indonesia'
      );
      setStatus('playing');

      const speakAt = (idx: number) => {
        if (sessionRef.current !== sessionId) return;
        if (idx >= currentChunks.length) {
          setStatus('idle');
          setActiveChunk(null);
          return;
        }

        const chunk = currentChunks[idx];
        setActiveChunk(chunk);

        const utt = new SpeechSynthesisUtterance(chunk.text);
        utt.lang = bestVoice?.lang || 'id-ID';
        if (bestVoice) utt.voice = bestVoice;
        utt.rate = cfg.speechRate;
        utt.pitch = cfg.pitch;
        utt.volume = 1.0;

        let settled = false;
        const guardMs = Math.max(4500, Math.round((chunk.text.length / 7) * 1000) + 3000);
        const guardTimer = window.setTimeout(() => {
          if (settled || sessionRef.current !== sessionId) return;
          settled = true;
          speakAt(idx + 1);
        }, guardMs);

        utt.onend = () => {
          if (settled || sessionRef.current !== sessionId) return;
          settled = true;
          window.clearTimeout(guardTimer);
          timerRef.current = window.setTimeout(() => {
            speakAt(idx + 1);
          }, chunk.pauseAfterMs);
        };

        utt.onerror = () => {
          if (settled || sessionRef.current !== sessionId) return;
          settled = true;
          window.clearTimeout(guardTimer);
          setStatus('idle');
          setActiveChunk(null);
        };

        try {
          window.speechSynthesis.speak(utt);
        } catch {
          window.clearTimeout(guardTimer);
          setStatus('idle');
        }
      };

      timerRef.current = window.setTimeout(() => speakAt(0), 40);
    },
    [availableVoices, speechSupported]
  );

  const handleTogglePlay = async () => {
    if (status === 'playing' || status === 'loading') {
      stopPlayback();
      return;
    }

    stopPlayback();
    const sessionId = sessionRef.current;
    const controller = new AbortController();
    abortRef.current = controller;

    setStatus('loading');
    const selectedPersona = VOICE_PERSONAS.find((p) => p.id === persona);

    // 1. Try high-naturalness Gemini Neural TTS first when online
    const neuralUrl = await requestNaturalGeminiTTS({
      text: narrationText,
      voiceName: persona,
      mode: voiceMode,
      signal: controller.signal,
    });

    if (sessionRef.current !== sessionId) return;

    if (neuralUrl) {
      try {
        const audio = new Audio(neuralUrl);
        audioRef.current = audio;
        setProviderLabel(
          `Suara Alami · ${selectedPersona?.label || 'Ibu Sari'}`
        );

        // Sync subtitle chunk preview smoothly while audio plays
        const totalPauseMs = chunks.reduce((acc, c) => acc + c.pauseAfterMs, 0);
        const totalChars = Math.max(1, chunks.reduce((acc, c) => acc + c.text.length, 0));

        const syncSubtitle = () => {
          if (sessionRef.current !== sessionId || !audioRef.current) return;
          const dur = audioRef.current.duration || 1;
          const progress = Math.min(1, audioRef.current.currentTime / dur);
          const targetChar = progress * (totalChars + totalPauseMs * 0.015);
          let running = 0;
          let picked = chunks[0] || null;
          for (const c of chunks) {
            running += c.text.length + c.pauseAfterMs * 0.015;
            if (targetChar <= running) {
              picked = c;
              break;
            }
          }
          setActiveChunk(picked);
        };

        audio.ontimeupdate = syncSubtitle;
        audio.onended = () => {
          if (sessionRef.current !== sessionId) return;
          setStatus('idle');
          setActiveChunk(null);
          audioRef.current = null;
        };
        audio.onerror = () => {
          if (sessionRef.current !== sessionId) return;
          audioRef.current = null;
          playBrowserSemanticChunks(sessionId, chunks, voiceMode);
        };

        setStatus('playing');
        setActiveChunk(chunks[0] || null);
        await audio.play();
        return;
      } catch {
        audioRef.current = null;
      }
    }

    // 2. Fallback to semantic-pause Indonesian browser speech engine
    playBrowserSemanticChunks(sessionId, chunks, voiceMode);
  };

  const pauseBadgeText =
    activeChunk?.pauseReason === 'konsep'
      ? 'Jeda konsep inti'
      : activeChunk?.pauseReason === 'transisi'
      ? 'Jeda transisi makna'
      : activeChunk?.pauseReason === 'kalimat'
      ? 'Jeda akhir kalimat'
      : 'Jeda klausa';

  return (
    <div
      className={`rounded-xl bg-[#F4F7FC] dark:bg-[#0B162C] border border-[#DCE4F0] dark:border-[#1E335A] ${
        compact ? 'px-3.5 py-2.5' : 'px-4 py-3.5'
      } space-y-2.5 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={handleTogglePlay}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              status === 'playing'
                ? 'bg-[#D97706] hover:bg-[#B45309] text-white'
                : 'bg-[#0B1936] hover:bg-[#132D5E] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] text-white'
            }`}
          >
            {status === 'loading' ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : status === 'playing' ? (
              <Pause className="w-3.5 h-3.5" />
            ) : (
              <Play className="w-3.5 h-3.5" />
            )}
            <span>
              {status === 'loading'
                ? 'Menyiapkan Suara...'
                : status === 'playing'
                ? 'Hentikan Suara'
                : 'Dengarkan Voice Over'}
            </span>
          </button>

          {status === 'playing' && (
            <button
              type="button"
              onClick={stopPlayback}
              aria-label="Stop suara"
              className="p-1.5 rounded-lg border border-[#CBD5E1] dark:border-[#244073] text-[#4A5B7C] dark:text-[#CBD8F0] hover:bg-white dark:hover:bg-[#132544] cursor-pointer"
            >
              <Square className="w-3 h-3" />
            </button>
          )}

          <div className="min-w-0">
            <div className="text-xs font-bold text-[#0B1730] dark:text-white truncate flex items-center gap-1.5">
              <Volume2 className="w-3.5 h-3.5 text-[#1D4ED8] dark:text-[#38BDF8] shrink-0" />
              <span className="truncate">{title}</span>
            </div>
            <div className="text-[11px] text-[#64748B] dark:text-[#9CB0D4] truncate">
              {status === 'playing' ? providerLabel : 'Jeda otomatis sesuai tanda baca & makna kalimat'}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Pilih karakter suara pengajar"
            value={persona}
            onChange={(e) => {
              stopPlayback();
              setPersona(e.target.value as GeminiVoiceName);
            }}
            className="px-2.5 py-1 rounded-lg bg-white dark:bg-[#0E1B33] border border-[#CBD5E1] dark:border-[#244073] text-[11px] font-semibold text-[#0B1730] dark:text-[#CBD8F0] cursor-pointer"
          >
            {VOICE_PERSONAS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label} ({p.roleDesc})
              </option>
            ))}
          </select>

          <div
            className="inline-flex items-center gap-0.5 p-0.5 rounded-lg bg-white dark:bg-[#0E1B33] border border-[#CBD5E1] dark:border-[#244073]"
            role="group"
            aria-label="Kecepatan voice over"
          >
            {(['pelan', 'standar', 'ringkas'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => {
                  stopPlayback();
                  setVoiceMode(m);
                }}
                className={`px-2 py-1 rounded-md text-[11px] font-semibold cursor-pointer transition-colors ${
                  voiceMode === m
                    ? 'bg-[#0B1936] dark:bg-[#2563EB] text-white'
                    : 'text-[#4A5B7C] dark:text-[#9CB0D4]'
                }`}
              >
                {m === 'pelan' ? 'Pelan' : m === 'standar' ? 'Standar' : 'Ringkas'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {status === 'playing' && activeChunk && (
        <div className="rounded-lg bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#244073] px-3 py-2 text-xs text-[#1E293B] dark:text-[#E2E8F0] leading-relaxed flex flex-wrap items-center justify-between gap-2">
          <span>“{activeChunk.text}”</span>
          <span className="font-mono-num text-[10px] font-semibold text-[#1D4ED8] dark:text-[#38BDF8] shrink-0">
            {pauseBadgeText} · {activeChunk.pauseAfterMs} ms
          </span>
        </div>
      )}
    </div>
  );
};
