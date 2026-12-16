import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { QuestionItem } from '../types';
import {
  GeminiVoiceName,
  pickBestIndonesianVoice,
  requestNaturalGeminiTTS,
  splitSemanticVoiceChunks,
  toSpokenIndonesian,
  VOICE_MODE_CONFIGS,
  VOICE_PERSONAS,
  VoiceMode,
} from '../utils/speechNarration';
import { buildStructuredSolution } from '../utils/stepByStepSolution';
import { MathFormula, MathText } from './MathText';

interface VideoPembahasanPlayerProps {
  questions: QuestionItem[];
  initialIndex?: number;
  chapterTitle: string;
  onClose: () => void;
}

interface SpeechCueItem {
  text: string;
  pauseAfterMs: number;
  pauseReason: 'klausa' | 'transisi' | 'konsep' | 'kalimat';
  stepIndex?: number;
}

interface StoryboardScene {
  id: 'soal' | 'rumus' | 'langkah' | 'kesimpulan';
  label: string;
  startSec: number;
  durationSec: number;
  narrationText: string;
  speechCues: SpeechCueItem[];
  steps?: string[];
  conceptsToRemember?: string[];
}

function estimateSpeechDuration(text: string, minSec: number, maxSec: number): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  // Standard Indonesian clear narration averages ~2.2 words/sec + short buffer
  const est = Math.ceil(words / 2.2) + 1.5;
  return Math.min(maxSec, Math.max(minSec, est));
}

function buildStoryboard(q: QuestionItem): { scenes: StoryboardScene[]; totalDuration: number } {
  const letters = ['A', 'B', 'C', 'D'];
  const structured = buildStructuredSolution(q);
  const steps = structured.steps;
  const conceptsToRemember = structured.conceptsToRemember;

  const soalSpeech = `Mari pahami soal ${q.subtopic}. ${toSpokenIndonesian(q.question)}`;
  const conceptSpokenList = conceptsToRemember
    .slice(0, 2)
    .map((c) => toSpokenIndonesian(c))
    .join('. ');
  const rumusSpeech = q.formula
    ? `Konsep yang perlu diingat terlebih dahulu: ${conceptSpokenList}. Dengan rumus acuan: ${toSpokenIndonesian(
        q.formula
      )}.`
    : `Konsep yang perlu diingat terlebih dahulu: ${conceptSpokenList}, pada subtopik ${q.subtopic}.`;

  const stepCues: SpeechCueItem[] = [];
  const spokenStepsJoined: string[] = [];
  steps.forEach((step, idx) => {
    const spokenStep = `Langkah ${idx + 1}: ${toSpokenIndonesian(step)}`;
    spokenStepsJoined.push(spokenStep);
    const chunks = splitSemanticVoiceChunks(spokenStep, 'standar');
    chunks.forEach((chunk) => {
      stepCues.push({
        text: chunk.text,
        pauseAfterMs: chunk.pauseAfterMs,
        pauseReason: chunk.pauseReason,
        stepIndex: idx,
      });
    });
  });

  const langkahSpeech = spokenStepsJoined.join(' ');
  const kesimpulanSpeech = `Jadi, jawaban yang tepat adalah pilihan ${
    letters[q.correctIndex]
  }, yaitu ${toSpokenIndonesian(q.options[q.correctIndex])}. Tips ahli: ${toSpokenIndonesian(
    q.conceptTip
  )}.`;

  const s1Start = 0;
  const s1Dur = estimateSpeechDuration(soalSpeech, 6, 18);
  const s2Start = s1Start + s1Dur;
  const s2Dur = estimateSpeechDuration(rumusSpeech, 8, 22);
  const s3Start = s2Start + s2Dur;
  const s3Dur = estimateSpeechDuration(langkahSpeech, 9, 36);
  const s4Start = s3Start + s3Dur;
  const s4Dur = estimateSpeechDuration(kesimpulanSpeech, 7, 18);

  const scenes: StoryboardScene[] = [
    {
      id: 'soal',
      label: '01. Pahami Soal',
      startSec: s1Start,
      durationSec: s1Dur,
      narrationText: soalSpeech,
      speechCues: splitSemanticVoiceChunks(soalSpeech, 'standar').map((c) => ({
        text: c.text,
        pauseAfterMs: c.pauseAfterMs,
        pauseReason: c.pauseReason,
      })),
    },
    {
      id: 'rumus',
      label: '02. Konsep Diingat & Rumus',
      startSec: s2Start,
      durationSec: s2Dur,
      conceptsToRemember,
      narrationText: rumusSpeech,
      speechCues: splitSemanticVoiceChunks(rumusSpeech, 'standar').map((c) => ({
        text: c.text,
        pauseAfterMs: c.pauseAfterMs,
        pauseReason: c.pauseReason,
      })),
    },
    {
      id: 'langkah',
      label: '03. Langkah Hitung',
      startSec: s3Start,
      durationSec: s3Dur,
      steps,
      narrationText: langkahSpeech,
      speechCues:
        stepCues.length > 0
          ? stepCues
          : splitSemanticVoiceChunks(langkahSpeech, 'standar').map((c) => ({
              text: c.text,
              pauseAfterMs: c.pauseAfterMs,
              pauseReason: c.pauseReason,
              stepIndex: 0,
            })),
    },
    {
      id: 'kesimpulan',
      label: '04. Kunci & Tips Ahli',
      startSec: s4Start,
      durationSec: s4Dur,
      narrationText: kesimpulanSpeech,
      speechCues: splitSemanticVoiceChunks(kesimpulanSpeech, 'standar').map((c) => ({
        text: c.text,
        pauseAfterMs: c.pauseAfterMs,
        pauseReason: c.pauseReason,
      })),
    },
  ];

  return {
    scenes,
    totalDuration: s4Start + s4Dur,
  };
}

export const VideoPembahasanPlayer: React.FC<VideoPembahasanPlayerProps> = ({
  questions,
  initialIndex = 0,
  chapterTitle,
  onClose,
}) => {
  const [questionIdx, setQuestionIdx] = useState(
    Math.min(Math.max(0, initialIndex), Math.max(0, questions.length - 1))
  );
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [voiceMode, setVoiceMode] = useState<VoiceMode>('standar');
  const [voicePersona, setVoicePersona] = useState<GeminiVoiceName>('Kore');
  const [audioEnabled, setAudioEnabled] = useState<boolean>(true);
  const [showTranscript, setShowTranscript] = useState<boolean>(true);
  const [voiceProviderLabel, setVoiceProviderLabel] = useState<string>('Suara Alami (Jeda Bermakna)');

  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = useState<string>('');
  const [spokenStepIdx, setSpokenStepIdx] = useState<number>(0);
  const [activeCueText, setActiveCueText] = useState<string>('');
  const [activePauseInfo, setActivePauseInfo] = useState<string>('');
  const [speechBlocked, setSpeechBlocked] = useState<boolean>(false);

  const speechSupported =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof SpeechSynthesisUtterance !== 'undefined';

  const voiceConfig = VOICE_MODE_CONFIGS[voiceMode];

  // Load and listen for SpeechSynthesis voices (many browsers populate voices asynchronously)
  useEffect(() => {
    if (!speechSupported) return;
    const synth = window.speechSynthesis;

    const refreshVoices = () => {
      const list = synth.getVoices();
      if (list.length > 0) {
        setAvailableVoices(list);
      }
    };

    refreshVoices();
    synth.addEventListener?.('voiceschanged', refreshVoices);
    return () => {
      synth.removeEventListener?.('voiceschanged', refreshVoices);
    };
  }, [speechSupported]);

  const indonesianVoices = useMemo(
    () =>
      availableVoices.filter((v) => {
        const lang = (v.lang || '').toLowerCase();
        const name = (v.name || '').toLowerCase();
        return (
          lang === 'id-id' ||
          lang === 'id_id' ||
          lang.startsWith('id-') ||
          lang === 'id' ||
          name.includes('indonesia')
        );
      }),
    [availableVoices]
  );

  const activeVoice = useMemo(
    () => pickBestIndonesianVoice(availableVoices, selectedVoiceURI || undefined),
    [availableVoices, selectedVoiceURI]
  );

  const activeQuestion = questions[questionIdx];
  const { scenes, totalDuration } = useMemo(
    () => buildStoryboard(activeQuestion),
    [activeQuestion]
  );

  const currentSceneIndex = useMemo(() => {
    for (let i = scenes.length - 1; i >= 0; i--) {
      if (currentTime >= scenes[i].startSec) return i;
    }
    return 0;
  }, [scenes, currentTime]);

  const currentScene = scenes[currentSceneIndex];
  const currentSceneEnd = currentScene.startSec + currentScene.durationSec;

  const isSpeakingSceneRef = useRef<boolean>(false);
  const speechSessionRef = useRef<number>(0);
  const pauseTimerRef = useRef<number | null>(null);
  const neuralAudioRef = useRef<HTMLAudioElement | null>(null);
  const abortFetchRef = useRef<AbortController | null>(null);
  const currentTimeRef = useRef<number>(currentTime);
  currentTimeRef.current = currentTime;

  const stopSpeech = useCallback(() => {
    speechSessionRef.current += 1;
    isSpeakingSceneRef.current = false;
    if (abortFetchRef.current) {
      abortFetchRef.current.abort();
      abortFetchRef.current = null;
    }
    if (neuralAudioRef.current) {
      neuralAudioRef.current.pause();
      neuralAudioRef.current.currentTime = 0;
      neuralAudioRef.current = null;
    }
    if (pauseTimerRef.current !== null) {
      window.clearTimeout(pauseTimerRef.current);
      pauseTimerRef.current = null;
    }
    if (speechSupported) {
      window.speechSynthesis.cancel();
    }
    setActivePauseInfo('');
  }, [speechSupported]);

  // Cleanup speech on unmount
  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, [stopSpeech]);

  const speakSceneCues = useCallback(
    async (scene: StoryboardScene) => {
      stopSpeech();
      if (!audioEnabled || !isPlaying) return;

      const cues = scene.speechCues;
      if (!cues || cues.length === 0) return;

      const sessionId = speechSessionRef.current;
      isSpeakingSceneRef.current = true;
      setSpeechBlocked(false);

      const finishSceneNarration = () => {
        if (speechSessionRef.current !== sessionId) return;
        isSpeakingSceneRef.current = false;
        setActiveCueText('');
        setActivePauseInfo('');
        const sceneEnd = scene.startSec + scene.durationSec;
        if (currentTimeRef.current >= sceneEnd - 0.15) {
          if (sceneEnd >= totalDuration - 0.05) {
            setCurrentTime(totalDuration);
            setIsPlaying(false);
          } else {
            setCurrentTime(sceneEnd + 0.01);
          }
        }
      };

      const startBrowserSemanticSpeech = () => {
        if (!speechSupported || speechSessionRef.current !== sessionId) {
          isSpeakingSceneRef.current = false;
          return;
        }
        setVoiceProviderLabel(
          activeVoice ? `${activeVoice.name} · Jeda Bermakna` : 'Suara Indonesia · Jeda Bermakna'
        );

        const speakAt = (idx: number) => {
          if (speechSessionRef.current !== sessionId) return;
          if (idx >= cues.length) {
            finishSceneNarration();
            return;
          }

          const cue = cues[idx];
          if (typeof cue.stepIndex === 'number') {
            setSpokenStepIdx(cue.stepIndex);
          }
          setActiveCueText(cue.text);

          const scaledPauseMs = Math.round(cue.pauseAfterMs * voiceConfig.pauseMultiplier);
          const pauseTag =
            cue.pauseReason === 'konsep'
              ? `Jeda konsep (${scaledPauseMs} ms)`
              : cue.pauseReason === 'transisi'
              ? `Jeda transisi (${scaledPauseMs} ms)`
              : cue.pauseReason === 'kalimat'
              ? `Jeda kalimat (${scaledPauseMs} ms)`
              : `Jeda klausa (${scaledPauseMs} ms)`;
          setActivePauseInfo(pauseTag);

          const utterance = new SpeechSynthesisUtterance(cue.text);
          utterance.lang = activeVoice?.lang || 'id-ID';
          if (activeVoice) {
            utterance.voice = activeVoice;
          }
          utterance.rate = voiceConfig.speechRate;
          utterance.pitch = voiceConfig.pitch;
          utterance.volume = 1.0;

          let settled = false;
          const fallbackMs = Math.max(4500, Math.round((cue.text.length / 7.5) * 1000) + 3000);
          const guardTimer = window.setTimeout(() => {
            if (settled || speechSessionRef.current !== sessionId) return;
            settled = true;
            speakAt(idx + 1);
          }, fallbackMs);

          utterance.onend = () => {
            if (settled || speechSessionRef.current !== sessionId) return;
            settled = true;
            window.clearTimeout(guardTimer);
            pauseTimerRef.current = window.setTimeout(() => {
              speakAt(idx + 1);
            }, scaledPauseMs);
          };

          utterance.onerror = (ev) => {
            if (settled || speechSessionRef.current !== sessionId) return;
            settled = true;
            window.clearTimeout(guardTimer);
            if (ev.error === 'not-allowed') {
              isSpeakingSceneRef.current = false;
              setSpeechBlocked(true);
              return;
            }
            if (ev.error === 'interrupted' || ev.error === 'canceled') {
              isSpeakingSceneRef.current = false;
              return;
            }
            speakAt(idx + 1);
          };

          try {
            window.speechSynthesis.speak(utterance);
          } catch {
            window.clearTimeout(guardTimer);
            isSpeakingSceneRef.current = false;
          }
        };

        pauseTimerRef.current = window.setTimeout(() => {
          speakAt(0);
        }, 40);
      };

      // Try best human-sounding Gemini Neural TTS first when online
      const controller = new AbortController();
      abortFetchRef.current = controller;
      const personaObj = VOICE_PERSONAS.find((p) => p.id === voicePersona);

      const neuralUrl = await requestNaturalGeminiTTS({
        text: scene.narrationText,
        voiceName: voicePersona,
        mode: voiceMode,
        signal: controller.signal,
      });

      if (speechSessionRef.current !== sessionId) return;

      if (neuralUrl) {
        try {
          const audio = new Audio(neuralUrl);
          neuralAudioRef.current = audio;
          setVoiceProviderLabel(
            `Suara Alami · ${personaObj?.label || 'Ibu Sari'} (${personaObj?.roleDesc || 'Hangat'})`
          );

          // Pre-warm next scene audio quietly in background
          const nextScene = scenes[scenes.findIndex((s) => s.id === scene.id) + 1];
          if (nextScene) {
            void requestNaturalGeminiTTS({
              text: nextScene.narrationText,
              voiceName: voicePersona,
              mode: voiceMode,
            });
          }

          const totalWeight = Math.max(
            1,
            cues.reduce((sum, c) => sum + c.text.length + c.pauseAfterMs * 0.015, 0)
          );

          audio.ontimeupdate = () => {
            if (speechSessionRef.current !== sessionId || !neuralAudioRef.current) return;
            const dur = neuralAudioRef.current.duration || 1;
            const ratio = Math.min(1, neuralAudioRef.current.currentTime / dur);
            const target = ratio * totalWeight;
            let running = 0;
            let matched = cues[0];
            for (const c of cues) {
              running += c.text.length + c.pauseAfterMs * 0.015;
              if (target <= running) {
                matched = c;
                break;
              }
            }
            if (matched) {
              setActiveCueText(matched.text);
              if (typeof matched.stepIndex === 'number') {
                setSpokenStepIdx(matched.stepIndex);
              }
              setActivePauseInfo(
                matched.pauseReason === 'konsep'
                  ? 'Jeda konsep inti'
                  : matched.pauseReason === 'transisi'
                  ? 'Jeda transisi makna'
                  : 'Intonasi kalimat alami'
              );
            }
          };

          audio.onended = () => {
            neuralAudioRef.current = null;
            finishSceneNarration();
          };

          audio.onerror = () => {
            neuralAudioRef.current = null;
            startBrowserSemanticSpeech();
          };

          setActiveCueText(cues[0]?.text || scene.narrationText);
          await audio.play();
          return;
        } catch {
          neuralAudioRef.current = null;
          setSpeechBlocked(true);
        }
      }

      // Fallback seamlessly to semantic-pause Indonesian speech engine
      startBrowserSemanticSpeech();
    },
    [
      stopSpeech,
      audioEnabled,
      isPlaying,
      voiceMode,
      voicePersona,
      speechSupported,
      activeVoice,
      voiceConfig.speechRate,
      voiceConfig.pitch,
      voiceConfig.pauseMultiplier,
      totalDuration,
      scenes,
    ]
  );

  // Trigger natural voice narration whenever active scene/question/voice settings change while playing
  useEffect(() => {
    if (!isPlaying || !audioEnabled) {
      stopSpeech();
      setActiveCueText('');
      return;
    }

    if (currentScene.id !== 'langkah') {
      setSpokenStepIdx(0);
    }

    void speakSceneCues(currentScene);
  }, [
    isPlaying,
    audioEnabled,
    activeQuestion.id,
    currentScene.id,
    voiceMode,
    voicePersona,
    activeVoice?.voiceURI,
    speakSceneCues,
    stopSpeech,
    currentScene,
  ]);

  // Real-time timeline playback loop (waits cleanly if narration is still finishing a sentence)
  useEffect(() => {
    if (!isPlaying) return;
    let lastTs = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const dt = ((now - lastTs) / 1000) * voiceConfig.timelineMultiplier;
      lastTs = now;
      setCurrentTime((prev) => {
        const next = prev + dt;

        // If clear voice narration is still speaking this scene, pause scene transition cleanly
        // so the narrator never cuts off mid-explanation.
        if (
          audioEnabled &&
          speechSupported &&
          isSpeakingSceneRef.current &&
          next >= currentSceneEnd - 0.05
        ) {
          return Math.max(prev, currentSceneEnd - 0.05);
        }

        if (next >= totalDuration) {
          setIsPlaying(false);
          return totalDuration;
        }
        return next;
      });
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [
    isPlaying,
    voiceConfig.timelineMultiplier,
    totalDuration,
    audioEnabled,
    speechSupported,
    currentSceneEnd,
  ]);

  const handleSelectQuestion = (idx: number) => {
    stopSpeech();
    setSpokenStepIdx(0);
    setActiveCueText('');
    setQuestionIdx(idx);
    setCurrentTime(0);
    setIsPlaying(true);
  };

  const handleJumpToTime = (sec: number) => {
    stopSpeech();
    setSpokenStepIdx(0);
    setActiveCueText('');
    setCurrentTime(Math.max(0, Math.min(totalDuration, sec)));
  };

  const handleTogglePlay = () => {
    if (currentTime >= totalDuration) {
      stopSpeech();
      setSpokenStepIdx(0);
      setCurrentTime(0);
      setIsPlaying(true);
      return;
    }
    if (isPlaying) {
      stopSpeech();
    }
    setIsPlaying((p) => !p);
  };

  const handleToggleAudio = () => {
    if (audioEnabled) {
      stopSpeech();
      setActiveCueText('');
      setAudioEnabled(false);
    } else {
      setSpeechBlocked(false);
      setAudioEnabled(true);
    }
  };

  const formatTime = (sec: number) => {
    const s = Math.floor(sec);
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  // Determine how many explanation steps are revealed in Scene 3
  const stepScene = scenes[2];
  const stepCount = stepScene.steps?.length || 1;
  const timeStepProgress =
    currentScene.id === 'langkah'
      ? Math.min(
          stepCount,
          Math.floor(
            ((currentTime - stepScene.startSec) / Math.max(0.1, stepScene.durationSec)) *
              stepCount
          ) + 1
        )
      : 0;
  const stepProgress =
    currentScene.id === 'kesimpulan'
      ? stepCount
      : currentScene.id === 'langkah'
      ? audioEnabled && speechSupported && isPlaying
        ? Math.min(stepCount, Math.max(1, spokenStepIdx + 1))
        : timeStepProgress
      : 0;

  const letters = ['A', 'B', 'C', 'D'];
  const progressPercent = Math.round((currentTime / Math.max(1, totalDuration)) * 100);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-3 sm:p-5 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Pemutar Video Pembahasan Soal"
    >
      <div className="w-full max-w-4xl rounded-2xl bg-white dark:bg-[#0E1B33] border border-[#DCE4F0] dark:border-[#1E335A] overflow-hidden shadow-2xl my-auto">
        {/* Top Studio Bar */}
        <div className="px-5 py-3.5 bg-[#0B1936] text-white border-b border-[#1E3A6E] flex items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="text-[11px] text-[#93C5FD] truncate">
              Video Pembahasan Ahli Materi & Media · {chapterTitle} · {voiceConfig.shortLabel}
            </div>
            <div className="text-sm md:text-base font-bold truncate">
              Soal {questionIdx + 1} dari {questions.length} · {activeQuestion.subtopic}
              {activeQuestion.isTka ? ' · Soal TKA' : ''}
            </div>
          </div>

          <button
            onClick={() => {
              stopSpeech();
              onClose();
            }}
            className="w-9 h-9 rounded-xl bg-[#173263] hover:bg-[#1E4080] text-white flex items-center justify-center shrink-0 cursor-pointer"
            aria-label="Tutup video pembahasan"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Playlist Switcher for all questions */}
        {questions.length > 1 && (
          <div className="px-5 py-2.5 bg-[#F4F7FC] dark:bg-[#091428] border-b border-[#DCE4F0] dark:border-[#182B4E] flex items-center gap-2 overflow-x-auto">
            <span className="text-xs font-semibold text-[#4A5B7C] dark:text-[#9CB0D4] whitespace-nowrap shrink-0">
              Pilih Video Soal:
            </span>
            {questions.map((q, idx) => (
              <button
                key={q.id}
                onClick={() => handleSelectQuestion(idx)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  idx === questionIdx
                    ? 'bg-[#0B1936] dark:bg-[#2563EB] text-white'
                    : 'bg-white dark:bg-[#0E1B33] text-[#354B73] dark:text-[#CBD8F0] border border-[#DCE4F0] dark:border-[#1E335A] hover:border-[#132D5E]'
                }`}
              >
                Soal {idx + 1}
                {q.isTka ? ' (TKA)' : ''}
              </button>
            ))}
          </div>
        )}

        {/* Main Video Chalkboard Stage */}
        <div className="bg-[#071124] text-white p-5 sm:p-8 min-h-[310px] flex flex-col justify-between space-y-6">
          {/* Scene Indicator Bar (Interactive Chapter Jumps) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {scenes.map((scene, idx) => {
              const isActive = idx === currentSceneIndex;
              const isPast = idx < currentSceneIndex;
              return (
                <button
                  key={scene.id}
                  onClick={() => handleJumpToTime(scene.startSec)}
                  className={`text-left px-3 py-2 rounded-xl border text-xs transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#173263] border-[#38BDF8] text-white font-semibold'
                      : isPast
                      ? 'bg-[#0B1936] border-[#1E3A6E] text-[#93C5FD]'
                      : 'bg-[#091428] border-[#172C52] text-[#7E96BF] hover:text-white'
                  }`}
                >
                  {scene.label}
                </button>
              );
            })}
          </div>

          {/* Animated Whiteboard Content Area */}
          <div className="flex-1 flex flex-col justify-center space-y-5">
            {/* Scene 1: Question Focus */}
            {currentScene.id === 'soal' && (
              <div className="space-y-4">
                <div className="text-xs font-semibold text-[#FBBF24]">
                  Babak 1 · Identifikasi Pertanyaan & Data Diketahui
                </div>
                <div className="text-base sm:text-xl font-semibold text-white leading-relaxed">
                  <MathText text={activeQuestion.question} />
                </div>
                <div className="grid sm:grid-cols-2 gap-2.5 pt-2">
                  {activeQuestion.options.map((opt, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl bg-[#0B1936] border border-[#1E3A6E] px-3.5 py-2 text-xs sm:text-sm text-[#CBD8F0] flex items-center gap-2.5"
                    >
                      <span className="font-mono-num font-bold text-[#93C5FD]">{letters[idx]}.</span>
                      <MathText text={opt} />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Scene 2: Formula & Concepts to Remember */}
            {currentScene.id === 'rumus' && (
              <div className="space-y-4">
                <div className="text-xs font-semibold text-[#38BDF8]">
                  Babak 2 · Konsep yang Perlu Diingat &amp; Rumus Acuan
                </div>
                {activeQuestion.formula ? (
                  <div className="rounded-xl bg-[#0B1936] border border-[#2D5194] p-4 sm:p-5 text-center space-y-2">
                    <div className="text-xs text-[#93C5FD]">Rumus Kunci Buku</div>
                    <div className="text-xl sm:text-2xl text-[#FBBF24]">
                      <MathFormula latex={activeQuestion.formula} displayMode />
                    </div>
                  </div>
                ) : (
                  <div className="rounded-xl bg-[#0B1936] border border-[#2D5194] p-4 sm:p-5 text-base font-medium text-[#E2E8F0]">
                    Subtopik Kunci: <strong className="text-[#FBBF24]">{activeQuestion.subtopic}</strong>
                  </div>
                )}

                <div className="rounded-xl bg-[#0D1E3D] border border-[#2D5194] p-4 space-y-2">
                  <div className="text-xs font-bold text-[#FBBF24]">
                    Konsep yang Perlu Diingat:
                  </div>
                  <ul className="space-y-1.5">
                    {(currentScene.conceptsToRemember || []).map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-xs sm:text-sm text-[#E2E8F0] leading-relaxed"
                      >
                        <span className="font-mono-num text-[11px] font-bold text-[#FBBF24] mt-0.5 shrink-0">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span>
                          <MathText text={item} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* Scene 3: Progressive Chalkboard Steps */}
            {currentScene.id === 'langkah' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="text-xs font-semibold text-[#FBBF24]">
                    Babak 3 · Pengerjaan Langkah demi Langkah
                  </div>
                  {activeQuestion.formula && (
                    <div className="text-xs text-[#93C5FD] hidden sm:block">
                      Acuan: <MathText text={`$${activeQuestion.formula}$`} />
                    </div>
                  )}
                </div>

                <div className="space-y-2.5">
                  {(stepScene.steps || []).slice(0, Math.max(1, stepProgress)).map((step, idx) => {
                    const isCurrentStep = idx === Math.max(1, stepProgress) - 1;
                    return (
                      <div
                        key={idx}
                        className={`rounded-xl border px-4 py-3 text-sm leading-relaxed transition-all duration-200 ${
                          isCurrentStep
                            ? 'bg-[#132D5E] border-[#FBBF24] text-white'
                            : 'bg-[#0B1936]/80 border-[#1E3A6E] text-[#CBD8F0]'
                        }`}
                      >
                        <span className="font-mono-num font-bold text-[#FBBF24] mr-2">
                          Langkah {idx + 1}:
                        </span>
                        <MathText text={step} />
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Scene 4: Final Answer + Expert Tips */}
            {currentScene.id === 'kesimpulan' && (
              <div className="space-y-4">
                <div className="text-xs font-semibold text-emerald-300">
                  Babak 4 · Kesimpulan Jawaban, Tips Ahli & Konsep Lanjutan
                </div>

                <div className="rounded-xl bg-emerald-950/50 border border-emerald-400/60 p-4 flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-300 shrink-0" />
                  <div className="text-base sm:text-lg font-bold text-white">
                    Kunci Jawaban: {letters[activeQuestion.correctIndex]}.{' '}
                    <MathText text={activeQuestion.options[activeQuestion.correctIndex]} />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                  <div className="rounded-xl bg-[#0B1936] border border-[#1E3A6E] p-4 space-y-1">
                    <div className="font-semibold text-[#FBBF24]">Tips Ahli Materi</div>
                    <p className="text-[#CBD8F0] leading-relaxed">
                      <MathText text={activeQuestion.conceptTip} />
                    </p>
                  </div>
                  <div className="rounded-xl bg-[#0B1936] border border-[#1E3A6E] p-4 space-y-1">
                    <div className="font-semibold text-[#38BDF8]">Keterkaitan Konsep</div>
                    <p className="text-[#CBD8F0] leading-relaxed">
                      Dasar: <MathText text={activeQuestion.relatedBasic} /> · Lanjutan:{' '}
                      <MathText text={activeQuestion.relatedAdvanced} />
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Synchronized Subtitle Box */}
          {showTranscript && (
            <div className="rounded-xl bg-[#040B18]/85 border border-[#172C52] px-4 py-3 space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#93C5FD]">
                <span className="font-semibold">
                  Narasi ({voiceProviderLabel} · {voiceConfig.shortLabel})
                </span>
                <div className="flex items-center gap-3">
                  {activePauseInfo && (
                    <span className="font-mono-num text-[10px] text-[#FBBF24]">
                      {activePauseInfo}
                    </span>
                  )}
                  {speechBlocked && audioEnabled && (
                    <button
                      onClick={() => void speakSceneCues(currentScene)}
                      className="font-semibold text-[#FBBF24] underline cursor-pointer"
                    >
                      Klik untuk Putar Suara
                    </button>
                  )}
                </div>
              </div>
              <p className="text-xs sm:text-sm text-[#E2E8F0] leading-relaxed">
                {activeCueText || currentScene.narrationText}
              </p>
            </div>
          )}
        </div>

        {/* Video Scrubber & Media Controls */}
        <div className="px-5 py-4 bg-white dark:bg-[#0E1B33] border-t border-[#DCE4F0] dark:border-[#1E335A] space-y-3">
          {/* Interactive Timeline Bar */}
          <div className="flex items-center gap-3">
            <span className="font-mono-num text-xs text-[#4A5B7C] dark:text-[#9CB0D4] w-11">
              {formatTime(currentTime)}
            </span>
            <input
              type="range"
              min={0}
              max={totalDuration}
              step={0.1}
              value={currentTime}
              onChange={(e) => handleJumpToTime(Number(e.target.value))}
              aria-label="Garis waktu video pembahasan"
              className="flex-1 accent-[#0B1936] dark:accent-[#38BDF8] cursor-pointer"
            />
            <span className="font-mono-num text-xs text-[#4A5B7C] dark:text-[#9CB0D4] w-11 text-right">
              {formatTime(totalDuration)}
            </span>
            <span className="font-mono-num text-xs font-semibold text-[#132D5E] dark:text-[#38BDF8] w-10 text-right">
              {progressPercent}%
            </span>
          </div>

          {/* Transport Buttons & Standard Voice Mode */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={handleTogglePlay}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0B1936] hover:bg-[#132D5E] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] text-white text-xs font-semibold cursor-pointer"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {isPlaying ? 'Jeda' : currentTime >= totalDuration ? 'Putar Ulang' : 'Putar'}
              </button>

              <button
                onClick={() => {
                  handleJumpToTime(0);
                  setIsPlaying(true);
                }}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-[#DCE4F0] dark:border-[#1E335A] text-xs font-medium text-[#354B73] dark:text-[#CBD8F0] hover:bg-[#F1F5FB] dark:hover:bg-[#152544] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Awal
              </button>

              <button
                onClick={handleToggleAudio}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold cursor-pointer ${
                  audioEnabled
                    ? 'bg-[#FEF3C7] dark:bg-[#2B2110] border-[#F59E0B] text-[#92400E] dark:text-[#FBBF24]'
                    : 'border-[#DCE4F0] dark:border-[#1E335A] text-[#354B73] dark:text-[#CBD8F0]'
                }`}
              >
                {audioEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                {audioEnabled ? 'Suara Standar Aktif' : 'Suara Nonaktif'}
              </button>

              <button
                onClick={() => setShowTranscript((v) => !v)}
                className="px-3 py-2 rounded-xl border border-[#DCE4F0] dark:border-[#1E335A] text-xs font-medium text-[#354B73] dark:text-[#CBD8F0] cursor-pointer"
              >
                {showTranscript ? 'Sembunyikan Teks' : 'Tampilkan Teks'}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <select
                aria-label="Pilih karakter suara pengajar"
                value={voicePersona}
                onChange={(e) => setVoicePersona(e.target.value as GeminiVoiceName)}
                className="max-w-[165px] px-2.5 py-1.5 rounded-lg bg-[#EEF2F9] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] text-[11px] font-semibold text-[#0B1730] dark:text-[#CBD8F0] cursor-pointer"
              >
                {VOICE_PERSONAS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label} · {p.roleDesc}
                  </option>
                ))}
              </select>

              {/* Voice Mode Presets: Standar (Default), Pelan, Ringkas */}
              <div
                className="flex items-center gap-1 p-1 rounded-lg bg-[#EEF2F9] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A]"
                role="group"
                aria-label="Mode Kejelasan Suara"
              >
                {(['standar', 'pelan', 'ringkas'] as const).map((mode) => (
                  <button
                    key={mode}
                    onClick={() => setVoiceMode(mode)}
                    className={`px-2.5 py-1 rounded text-[11px] font-semibold whitespace-nowrap cursor-pointer ${
                      voiceMode === mode
                        ? 'bg-[#0B1936] dark:bg-[#2563EB] text-white'
                        : 'text-[#4A5B7C] dark:text-[#9CB0D4]'
                    }`}
                  >
                    {mode === 'standar' ? 'Standar' : mode === 'pelan' ? 'Pelan' : 'Ringkas'}
                  </button>
                ))}
              </div>

              {indonesianVoices.length > 1 && (
                <select
                  aria-label="Pilih suara cadangan offline bahasa Indonesia"
                  value={activeVoice?.voiceURI || ''}
                  onChange={(e) => setSelectedVoiceURI(e.target.value)}
                  className="max-w-[155px] px-2.5 py-1.5 rounded-lg bg-[#EEF2F9] dark:bg-[#091428] border border-[#DCE4F0] dark:border-[#1E335A] text-[11px] font-medium text-[#0B1730] dark:text-[#CBD8F0] cursor-pointer"
                >
                  {indonesianVoices.map((v) => (
                    <option key={v.voiceURI} value={v.voiceURI}>
                      Offline: {v.name}
                    </option>
                  ))}
                </select>
              )}

              {questions.length > 1 && (
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleSelectQuestion(Math.max(0, questionIdx - 1))}
                    disabled={questionIdx === 0}
                    className="p-2 rounded-lg border border-[#DCE4F0] dark:border-[#1E335A] text-[#354B73] dark:text-[#CBD8F0] disabled:opacity-40 cursor-pointer"
                    aria-label="Video soal sebelumnya"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() =>
                      handleSelectQuestion(Math.min(questions.length - 1, questionIdx + 1))
                    }
                    disabled={questionIdx === questions.length - 1}
                    className="p-2 rounded-lg border border-[#DCE4F0] dark:border-[#1E335A] text-[#354B73] dark:text-[#CBD8F0] disabled:opacity-40 cursor-pointer"
                    aria-label="Video soal berikutnya"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
