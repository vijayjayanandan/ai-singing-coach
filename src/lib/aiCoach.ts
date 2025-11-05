// AI-powered coaching system that provides personalized feedback

import { AudioAnalysis, PerformanceMetrics } from './audioEngine';

export interface CoachingTip {
  type: 'success' | 'warning' | 'info' | 'improvement';
  category: 'pitch' | 'volume' | 'stability' | 'technique' | 'progress';
  message: string;
  priority: number;
}

export class AICoach {
  private sessionHistory: AudioAnalysis[] = [];
  private lastTipTime: number = 0;
  private tipCooldown: number = 5000; // 5 seconds between tips

  addAnalysis(analysis: AudioAnalysis): void {
    this.sessionHistory.push(analysis);

    // Keep only last 500 analyses
    if (this.sessionHistory.length > 500) {
      this.sessionHistory.shift();
    }
  }

  generateRealtimeFeedback(analysis: AudioAnalysis, metrics: PerformanceMetrics): CoachingTip | null {
    const now = Date.now();
    if (now - this.lastTipTime < this.tipCooldown) {
      return null;
    }

    const tips: CoachingTip[] = [];

    // Pitch accuracy feedback
    if (analysis.inTune) {
      tips.push({
        type: 'success',
        category: 'pitch',
        message: `Perfect pitch! You're singing ${analysis.note}${analysis.octave} right on target!`,
        priority: 3,
      });
    } else if (Math.abs(analysis.cents) > 30) {
      const direction = analysis.cents > 0 ? 'sharp' : 'flat';
      tips.push({
        type: 'warning',
        category: 'pitch',
        message: `You're singing a bit ${direction}. Try adjusting your pitch slightly ${direction === 'sharp' ? 'lower' : 'higher'}.`,
        priority: 8,
      });
    }

    // Volume feedback
    if (analysis.volume < 0.02) {
      tips.push({
        type: 'info',
        category: 'volume',
        message: 'Try singing a bit louder. Good breath support helps!',
        priority: 6,
      });
    } else if (analysis.volume > 0.15) {
      tips.push({
        type: 'warning',
        category: 'volume',
        message: 'Great energy! But watch your volume - control is key.',
        priority: 5,
      });
    }

    // Clarity feedback
    if (analysis.clarity < 0.5) {
      tips.push({
        type: 'improvement',
        category: 'technique',
        message: 'Focus on clear, steady tones. Avoid breathy or strained sounds.',
        priority: 7,
      });
    }

    // Overall performance feedback
    if (metrics.overallScore > 80) {
      tips.push({
        type: 'success',
        category: 'progress',
        message: 'Excellent performance! Your pitch accuracy is outstanding!',
        priority: 4,
      });
    } else if (metrics.overallScore < 40) {
      tips.push({
        type: 'improvement',
        category: 'progress',
        message: 'Keep practicing! Focus on matching the target pitch.',
        priority: 9,
      });
    }

    // Sort by priority and return highest priority tip
    if (tips.length > 0) {
      tips.sort((a, b) => b.priority - a.priority);
      this.lastTipTime = now;
      return tips[0];
    }

    return null;
  }

  generateSessionSummary(metrics: PerformanceMetrics): {
    summary: string;
    strengths: string[];
    improvements: string[];
    nextSteps: string[];
  } {
    const strengths: string[] = [];
    const improvements: string[] = [];
    const nextSteps: string[] = [];

    // Analyze strengths
    if (metrics.inTunePercentage > 70) {
      strengths.push('Excellent pitch accuracy - you stayed in tune most of the time!');
    }
    if (metrics.volumeStability > 70) {
      strengths.push('Great volume control - your voice was steady and consistent!');
    }
    if (metrics.pitchAccuracy > 80) {
      strengths.push('Outstanding pitch precision - you hit the right notes!');
    }

    // Identify areas for improvement
    if (metrics.inTunePercentage < 50) {
      improvements.push('Work on pitch accuracy - use a piano or tuner to practice matching notes');
    }
    if (metrics.volumeStability < 50) {
      improvements.push('Practice breath control exercises to maintain consistent volume');
    }
    if (metrics.pitchAccuracy < 60) {
      improvements.push('Focus on ear training - listen carefully to target pitches before singing');
    }

    // Generate next steps
    if (metrics.overallScore > 80) {
      nextSteps.push('Try more challenging songs or higher/lower octaves');
      nextSteps.push('Experiment with vocal dynamics and expression');
    } else if (metrics.overallScore > 60) {
      nextSteps.push('Practice scales to improve pitch consistency');
      nextSteps.push('Focus on breathing exercises for better control');
    } else {
      nextSteps.push('Start with simple vocal warm-ups and scales');
      nextSteps.push('Practice matching single notes before moving to melodies');
      nextSteps.push('Record yourself and compare with target pitches');
    }

    // Generate overall summary
    let summary = '';
    if (metrics.overallScore > 80) {
      summary = `Fantastic session! Your overall score of ${metrics.overallScore}% shows excellent vocal control. Keep up the great work!`;
    } else if (metrics.overallScore > 60) {
      summary = `Good effort! You scored ${metrics.overallScore}%, showing solid progress. With more practice, you'll improve even more!`;
    } else {
      summary = `Nice work getting started! Your score of ${metrics.overallScore}% shows you're building the foundations. Keep practicing regularly!`;
    }

    return {
      summary,
      strengths: strengths.length > 0 ? strengths : ['You completed a practice session - that\'s the first step to improvement!'],
      improvements: improvements.length > 0 ? improvements : ['Keep practicing to develop your vocal skills!'],
      nextSteps,
    };
  }

  getEncouragement(metrics: PerformanceMetrics): string {
    const score = metrics.overallScore;

    if (score > 90) {
      return 'You\'re singing like a pro! Amazing work!';
    } else if (score > 80) {
      return 'Excellent singing! You\'re really improving!';
    } else if (score > 70) {
      return 'Great job! Your voice sounds wonderful!';
    } else if (score > 60) {
      return 'Nice work! You\'re making progress!';
    } else if (score > 50) {
      return 'Keep going! Every practice makes you better!';
    } else {
      return 'Remember: every great singer started where you are. Keep practicing!';
    }
  }

  reset(): void {
    this.sessionHistory = [];
    this.lastTipTime = 0;
  }
}
