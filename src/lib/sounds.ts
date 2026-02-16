// Sound effects using Web Audio API (no external files needed)

export type SoundType =
  | 'correct'
  | 'incorrect'
  | 'complete'
  | 'pop'
  | 'whoosh'
  | 'celebrate';

let audioContext: AudioContext | null = null;

/**
 * Lazy-initialize AudioContext (Safari requires user interaction)
 */
function getAudioContext(): AudioContext {
  if (!audioContext) {
    audioContext = new AudioContext();
  }
  return audioContext;
}

/**
 * Play a two-tone beep (correct answer)
 */
function playCorrect(): void {
  const ctx = getAudioContext();
  const now = ctx.currentTime;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.type = 'sine';
  gain.gain.setValueAtTime(0.3, now);

  // C5 → E5
  osc.frequency.setValueAtTime(523.25, now);
  osc.frequency.setValueAtTime(659.25, now + 0.08);

  gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);

  osc.start(now);
  osc.stop(now + 0.2);
}

/**
 * Play a low buzz (incorrect answer)
 */
function playIncorrect(): void {
  const ctx = getAudioContext();
  const now = ctx.currentTime;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(150, now);

  gain.gain.setValueAtTime(0.2, now);
  gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);

  osc.start(now);
  osc.stop(now + 0.2);
}

/**
 * Play three ascending notes (session complete)
 */
function playComplete(): void {
  const ctx = getAudioContext();
  const now = ctx.currentTime;

  const notes = [523.25, 659.25, 783.99]; // C5 → E5 → G5

  notes.forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    const startTime = now + i * 0.15;
    gain.gain.setValueAtTime(0.3, startTime);
    gain.gain.exponentialRampToValueAtTime(0.01, startTime + 0.2);

    osc.start(startTime);
    osc.stop(startTime + 0.2);
  });
}

/**
 * Play a short click (button tap, pop)
 */
function playPop(): void {
  const ctx = getAudioContext();
  const now = ctx.currentTime;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.type = 'sine';
  osc.frequency.setValueAtTime(800, now);

  gain.gain.setValueAtTime(0.4, now);
  gain.gain.exponentialRampToValueAtTime(0.01, now + 0.05);

  osc.start(now);
  osc.stop(now + 0.05);
}

/**
 * Play a filtered noise sweep (whoosh)
 */
function playWhoosh(): void {
  const ctx = getAudioContext();
  const now = ctx.currentTime;

  // Generate white noise
  const bufferSize = ctx.sampleRate * 0.3;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);

  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(1000, now);
  filter.frequency.exponentialRampToValueAtTime(200, now + 0.3);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.2, now);
  gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  noise.start(now);
  noise.stop(now + 0.3);
}

/**
 * Play a major chord arpeggio (celebration)
 */
function playCelebrate(): void {
  const ctx = getAudioContext();
  const now = ctx.currentTime;

  // C major arpeggio: C5 E5 G5 C6
  const notes = [523.25, 659.25, 783.99, 1046.5];

  notes.forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);

    const startTime = now + i * 0.1;
    gain.gain.setValueAtTime(0.25, startTime);
    gain.gain.exponentialRampToValueAtTime(0.01, startTime + 0.4);

    osc.start(startTime);
    osc.stop(startTime + 0.4);
  });
}

/**
 * Play a sound effect by type
 */
export function playSound(type: SoundType): void {
  try {
    switch (type) {
      case 'correct':
        playCorrect();
        break;
      case 'incorrect':
        playIncorrect();
        break;
      case 'complete':
        playComplete();
        break;
      case 'pop':
        playPop();
        break;
      case 'whoosh':
        playWhoosh();
        break;
      case 'celebrate':
        playCelebrate();
        break;
    }
  } catch (error) {
    console.error('Error playing sound:', error);
  }
}
