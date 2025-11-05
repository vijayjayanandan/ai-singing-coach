// Core audio processing engine for the AI singing coach

export interface AudioAnalysis {
  pitch: number;
  note: string;
  octave: number;
  frequency: number;
  clarity: number;
  volume: number;
  inTune: boolean;
  cents: number;
}

export interface PerformanceMetrics {
  pitchAccuracy: number;
  averageDeviation: number;
  inTunePercentage: number;
  volumeStability: number;
  overallScore: number;
}

const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const A4_FREQUENCY = 440;

export class AudioEngine {
  private audioContext: AudioContext | null = null;
  private analyser: AnalyserNode | null = null;
  private mediaStream: MediaStream | null = null;
  private dataArray: Float32Array | null = null;
  private pitchHistory: number[] = [];
  private volumeHistory: number[] = [];

  async initialize(): Promise<void> {
    try {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      this.analyser = this.audioContext.createAnalyser();
      this.analyser.fftSize = 4096;
      this.analyser.smoothingTimeConstant = 0.8;

      this.dataArray = new Float32Array(this.analyser.fftSize);

      this.mediaStream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: false,
        }
      });

      const source = this.audioContext.createMediaStreamSource(this.mediaStream);
      source.connect(this.analyser);
    } catch (error) {
      console.error('Failed to initialize audio:', error);
      throw new Error('Microphone access denied or not available');
    }
  }

  analyzeAudio(): AudioAnalysis | null {
    if (!this.analyser || !this.dataArray || !this.audioContext) {
      return null;
    }

    // @ts-ignore - TypeScript strictness issue with ArrayBuffer types
    this.analyser.getFloatTimeDomainData(this.dataArray);

    const frequency = this.detectPitch(this.dataArray, this.audioContext.sampleRate);
    const volume = this.calculateVolume(this.dataArray);

    if (frequency === -1 || volume < 0.01) {
      return null;
    }

    const { note, octave, cents } = this.frequencyToNote(frequency);
    const clarity = this.calculateClarity(this.dataArray);
    const inTune = Math.abs(cents) < 15; // Within 15 cents is considered in tune

    this.pitchHistory.push(frequency);
    this.volumeHistory.push(volume);

    // Keep only last 100 samples
    if (this.pitchHistory.length > 100) {
      this.pitchHistory.shift();
      this.volumeHistory.shift();
    }

    return {
      pitch: frequency,
      note,
      octave,
      frequency,
      clarity,
      volume,
      inTune,
      cents,
    };
  }

  private detectPitch(buffer: Float32Array, sampleRate: number): number {
    // Autocorrelation-based pitch detection
    const SIZE = buffer.length;
    const MAX_SAMPLES = Math.floor(SIZE / 2);
    let best_offset = -1;
    let best_correlation = 0;
    let rms = 0;

    // Calculate RMS
    for (let i = 0; i < SIZE; i++) {
      const val = buffer[i];
      rms += val * val;
    }
    rms = Math.sqrt(rms / SIZE);

    if (rms < 0.01) return -1; // Not enough signal

    let lastCorrelation = 1;
    for (let offset = 1; offset < MAX_SAMPLES; offset++) {
      let correlation = 0;

      for (let i = 0; i < MAX_SAMPLES; i++) {
        correlation += Math.abs(buffer[i] - buffer[i + offset]);
      }

      correlation = 1 - (correlation / MAX_SAMPLES);

      if (correlation > 0.9 && correlation > lastCorrelation) {
        const foundGoodCorrelation = correlation > best_correlation;
        if (foundGoodCorrelation) {
          best_correlation = correlation;
          best_offset = offset;
        }
      }

      lastCorrelation = correlation;
    }

    if (best_offset === -1) return -1;

    const frequency = sampleRate / best_offset;

    // Filter out unreasonable frequencies for singing
    if (frequency < 80 || frequency > 1000) return -1;

    return frequency;
  }

  private calculateVolume(buffer: Float32Array): number {
    let sum = 0;
    for (let i = 0; i < buffer.length; i++) {
      sum += buffer[i] * buffer[i];
    }
    return Math.sqrt(sum / buffer.length);
  }

  private calculateClarity(buffer: Float32Array): number {
    // Simple clarity metric based on zero crossing rate
    let crossings = 0;
    for (let i = 1; i < buffer.length; i++) {
      if ((buffer[i - 1] > 0 && buffer[i] < 0) || (buffer[i - 1] < 0 && buffer[i] > 0)) {
        crossings++;
      }
    }
    const zcr = crossings / buffer.length;
    return Math.max(0, Math.min(1, 1 - (zcr * 50)));
  }

  private frequencyToNote(frequency: number): { note: string; octave: number; cents: number } {
    const noteNum = 12 * (Math.log(frequency / A4_FREQUENCY) / Math.log(2));
    const noteIndex = Math.round(noteNum) + 69;
    const cents = Math.round((noteNum - Math.round(noteNum)) * 100);

    const octave = Math.floor(noteIndex / 12) - 1;
    const note = NOTE_NAMES[noteIndex % 12];

    return { note, octave, cents };
  }

  getPerformanceMetrics(): PerformanceMetrics {
    if (this.pitchHistory.length === 0) {
      return {
        pitchAccuracy: 0,
        averageDeviation: 0,
        inTunePercentage: 0,
        volumeStability: 0,
        overallScore: 0,
      };
    }

    // Calculate pitch stability
    const avgPitch = this.pitchHistory.reduce((a, b) => a + b, 0) / this.pitchHistory.length;
    const deviations = this.pitchHistory.map(p => Math.abs(p - avgPitch));
    const averageDeviation = deviations.reduce((a, b) => a + b, 0) / deviations.length;

    // Calculate in-tune percentage
    let inTuneCount = 0;
    this.pitchHistory.forEach(freq => {
      const { cents } = this.frequencyToNote(freq);
      if (Math.abs(cents) < 15) inTuneCount++;
    });
    const inTunePercentage = (inTuneCount / this.pitchHistory.length) * 100;

    // Calculate volume stability
    const avgVolume = this.volumeHistory.reduce((a, b) => a + b, 0) / this.volumeHistory.length;
    const volumeDeviations = this.volumeHistory.map(v => Math.abs(v - avgVolume));
    const volumeStability = 100 - ((volumeDeviations.reduce((a, b) => a + b, 0) / volumeDeviations.length) * 1000);

    // Calculate pitch accuracy (inverse of deviation)
    const pitchAccuracy = Math.max(0, 100 - (averageDeviation / 10));

    // Overall score
    const overallScore = (inTunePercentage * 0.5 + pitchAccuracy * 0.3 + volumeStability * 0.2);

    return {
      pitchAccuracy: Math.round(pitchAccuracy),
      averageDeviation: Math.round(averageDeviation * 10) / 10,
      inTunePercentage: Math.round(inTunePercentage),
      volumeStability: Math.max(0, Math.min(100, Math.round(volumeStability))),
      overallScore: Math.max(0, Math.min(100, Math.round(overallScore))),
    };
  }

  resetMetrics(): void {
    this.pitchHistory = [];
    this.volumeHistory = [];
  }

  stop(): void {
    if (this.mediaStream) {
      this.mediaStream.getTracks().forEach(track => track.stop());
    }
    if (this.audioContext) {
      this.audioContext.close();
    }
    this.audioContext = null;
    this.analyser = null;
    this.mediaStream = null;
    this.dataArray = null;
  }
}
