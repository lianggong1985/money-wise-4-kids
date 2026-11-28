// Cheerful Cartoon Audio & Web Speech Synthesizer
// Completely zero-dependency, works offline, zero latency

let audioCtx = null;
let isMuted = false;
let isSpeechEnabled = true;
let defaultSpeechLang = 'sv-SE';

export function setSpeechLanguage(lang) {
  defaultSpeechLang = lang === 'en' || lang === 'en-US' ? 'en-US' : 'sv-SE';
}

// Load preferences from localStorage
try {
  const savedMute = localStorage.getItem('piggywise_muted');
  if (savedMute !== null) isMuted = JSON.parse(savedMute);
  const savedSpeech = localStorage.getItem('piggywise_speech');
  if (savedSpeech !== null) isSpeechEnabled = JSON.parse(savedSpeech);
} catch {
  // ignore
}

function getAudioContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) audioCtx = new AudioContextClass();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

export function toggleMute() {
  isMuted = !isMuted;
  try {
    localStorage.setItem('piggywise_muted', JSON.stringify(isMuted));
  } catch {
    // ignore
  }
  return isMuted;
}

export function getMuteState() {
  return isMuted;
}

export function toggleSpeech() {
  isSpeechEnabled = !isSpeechEnabled;
  try {
    localStorage.setItem('piggywise_speech', JSON.stringify(isSpeechEnabled));
  } catch {
    // ignore
  }
  return isSpeechEnabled;
}

export function getSpeechState() {
  return isSpeechEnabled;
}

// 1. Cheerful Bubble Pop Sound (for button and card clicks)
export function playBubblePop() {
  if (isMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(320, now);
  osc.frequency.exponentialRampToValueAtTime(700, now + 0.08);

  gain.gain.setValueAtTime(0.35, now);
  gain.gain.exponentialRampToValueAtTime(0.01, now + 0.08);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.08);
}

// 2. Realistic Coin Clink / Jingle
export function playCoinJingle() {
  if (isMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const freqs = [1864, 2093, 2489]; // High resonant metallic frequencies
  
  freqs.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const startTime = now + idx * 0.04;

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.25, startTime);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.22);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + 0.22);
  });
}

// 3. Cute Piggy Bank Squeak / Oink
export function playPiggySqueak() {
  if (isMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'triangle';
  osc.frequency.setValueAtTime(450, now);
  osc.frequency.linearRampToValueAtTime(620, now + 0.07);
  osc.frequency.exponentialRampToValueAtTime(300, now + 0.16);

  gain.gain.setValueAtTime(0.3, now);
  gain.gain.exponentialRampToValueAtTime(0.01, now + 0.16);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.16);
}

// 4. Joyful Celebratory Harmonic Fanfare (when choosing "I Decided to Save!")
export function playJoyfulFanfare() {
  if (isMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  // Cheerful major chord arpeggio: C5 -> E5 -> G5 -> C6
  const notes = [
    { freq: 523.25, time: 0.00, dur: 0.12 },
    { freq: 659.25, time: 0.10, dur: 0.12 },
    { freq: 783.99, time: 0.20, dur: 0.14 },
    { freq: 1046.50, time: 0.32, dur: 0.45 }
  ];

  notes.forEach(({ freq, time, dur }) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const start = now + time;

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.28, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + dur);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(start);
    osc.stop(start + dur);
  });
}

// 5. Web Speech API: Voice Narration for small children
export function speakNarration(text, lang = defaultSpeechLang) {
  if (!isSpeechEnabled || typeof window === 'undefined' || !window.speechSynthesis) return;

  try {
    window.speechSynthesis.cancel(); // cancel any active speech
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.95; // Slightly slower and clear for kids
    utterance.pitch = 1.1; // Friendly pitch
    utterance.lang = lang;
    window.speechSynthesis.speak(utterance);
  } catch {
    // ignore
  }
}
