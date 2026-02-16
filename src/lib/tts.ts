// Text-to-Speech wrapper using Web Speech API

let initialized = false;
let preferredVoice: SpeechSynthesisVoice | null = null;

/**
 * Initialize TTS on first user interaction (required by Safari)
 * Call this on first tap/click to warm up the speech synthesis
 */
export function initTTS(): void {
  if (initialized) return;

  // Create a silent utterance to initialize the API
  const utterance = new SpeechSynthesisUtterance('');
  utterance.volume = 0;
  window.speechSynthesis.speak(utterance);

  // Wait for voices to load (async on Chrome)
  if (window.speechSynthesis.getVoices().length === 0) {
    window.speechSynthesis.addEventListener('voiceschanged', selectVoice, {
      once: true,
    });
  } else {
    selectVoice();
  }

  initialized = true;
}

/**
 * Select the best available English female voice
 */
function selectVoice(): void {
  const voices = window.speechSynthesis.getVoices();
  const enVoices = voices.filter((v) => v.lang.startsWith('en'));

  // Prefer "Samantha" on Safari iOS, otherwise pick first female en voice
  preferredVoice =
    enVoices.find((v) => v.name === 'Samantha') ||
    enVoices.find((v) => v.name.toLowerCase().includes('female')) ||
    enVoices[0] ||
    null;
}

/**
 * Generic speak function
 */
export function speak(text: string, rate: number = 1.0): Promise<void> {
  return new Promise((resolve, reject) => {
    if (!initialized) {
      initTTS();
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = rate;
    utterance.pitch = 1.0;
    utterance.volume = 1.0;

    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    utterance.onend = () => resolve();
    utterance.onerror = (event) => {
      console.error('TTS error:', event);
      reject(event);
    };

    window.speechSynthesis.speak(utterance);
  });
}

/**
 * Speak a word slowly with a slight pause (for learning)
 */
export async function speakWord(word: string): Promise<void> {
  await speak(word, 0.7);
  // Add a small delay after speaking
  await new Promise((resolve) => setTimeout(resolve, 300));
}

/**
 * Speak Sprout's instructions at normal rate
 */
export function speakInstruction(text: string): Promise<void> {
  return speak(text, 1.0);
}

/**
 * Cancel any ongoing speech
 */
export function cancelSpeech(): void {
  window.speechSynthesis.cancel();
}
