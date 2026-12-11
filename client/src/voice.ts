// Colegio Patria en Línea — voz de cada profe.
// La app original usaba 67 MP3 pregrabados (dentro del artefacto, no
// exportables). Esta reconstrucción lee la lección en voz alta con la
// síntesis de voz del navegador (speechSynthesis), con tono y ritmo
// distintos por maestro, y con controles de reproducir, pausar y detener.
import type { Teacher } from "./content";

let onEndCallback: (() => void) | null = null;

export function voiceSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

function pickVoice(teacher: Teacher): SpeechSynthesisVoice | null {
  const voices = window.speechSynthesis.getVoices();
  const es = voices.filter((v) => v.lang.toLowerCase().startsWith("es"));
  if (es.length === 0) return null;
  // Preferir una voz distinta por maestro (por índice), para que cada
  // profe suene diferente cuando el dispositivo tiene varias voces.
  const idx = ["matematicas", "espanol", "ciencias", "historia", "ingles"].indexOf(teacher.id);
  return es[idx % es.length] ?? es[0] ?? null;
}

export function speakLesson(teacher: Teacher, text: string, onEnd: () => void): void {
  stopSpeaking();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "es-MX";
  u.pitch = teacher.pitch;
  u.rate = teacher.rate;
  const voice = pickVoice(teacher);
  if (voice) u.voice = voice;
  u.onend = () => {
    onEndCallback?.();
  };
  u.onerror = () => {
    onEndCallback?.();
  };
  onEndCallback = onEnd;
  window.speechSynthesis.speak(u);
}

export function pauseSpeaking(): void {
  if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
    window.speechSynthesis.pause();
  }
}

export function resumeSpeaking(): void {
  if (window.speechSynthesis.paused) window.speechSynthesis.resume();
}

export function stopSpeaking(): void {
  window.speechSynthesis.cancel();
}

export function isSpeaking(): boolean {
  return window.speechSynthesis.speaking;
}

export function isPaused(): boolean {
  return window.speechSynthesis.paused;
}

export function lessonSpeechText(lesson: { title: string; objective: string; paragraphs: [string, string]; example: string }): string {
  return `${lesson.title}. ${lesson.objective} ${lesson.paragraphs[0]} ${lesson.paragraphs[1]} Ejemplo: ${lesson.example}`;
}
