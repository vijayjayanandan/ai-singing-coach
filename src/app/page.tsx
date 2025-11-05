'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Mic, Square, Music, Settings, BookOpen, BarChart3 } from 'lucide-react';
import PitchVisualizer from '@/components/PitchVisualizer';
import PerformanceMetricsDisplay from '@/components/PerformanceMetrics';
import ExerciseCard from '@/components/ExerciseCard';
import SessionSummary from '@/components/SessionSummary';
import { AudioEngine, AudioAnalysis, PerformanceMetrics } from '@/lib/audioEngine';
import { AICoach, CoachingTip } from '@/lib/aiCoach';
import { VOCAL_EXERCISES, Exercise, getExercisesByDifficulty } from '@/lib/exercises';

export default function Home() {
  const [isRecording, setIsRecording] = useState(false);
  const [analysis, setAnalysis] = useState<AudioAnalysis | null>(null);
  const [metrics, setMetrics] = useState<PerformanceMetrics>({
    pitchAccuracy: 0,
    averageDeviation: 0,
    inTunePercentage: 0,
    volumeStability: 0,
    overallScore: 0,
  });
  const [currentTip, setCurrentTip] = useState<CoachingTip | null>(null);
  const [showSummary, setShowSummary] = useState(false);
  const [sessionSummary, setSessionSummary] = useState<any>(null);
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);
  const [activeTab, setActiveTab] = useState<'practice' | 'exercises' | 'progress'>('practice');
  const [difficulty, setDifficulty] = useState<'beginner' | 'intermediate' | 'advanced'>('beginner');
  const [error, setError] = useState<string | null>(null);

  const audioEngineRef = useRef<AudioEngine | null>(null);
  const aiCoachRef = useRef<AICoach | null>(null);
  const animationFrameRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    aiCoachRef.current = new AICoach();
    return () => {
      if (audioEngineRef.current) {
        audioEngineRef.current.stop();
      }
    };
  }, []);

  const analyzeLoop = useCallback(() => {
    if (!audioEngineRef.current || !isRecording) return;

    const currentAnalysis = audioEngineRef.current.analyzeAudio();
    if (currentAnalysis) {
      setAnalysis(currentAnalysis);

      const currentMetrics = audioEngineRef.current.getPerformanceMetrics();
      setMetrics(currentMetrics);

      if (aiCoachRef.current) {
        aiCoachRef.current.addAnalysis(currentAnalysis);
        const tip = aiCoachRef.current.generateRealtimeFeedback(currentAnalysis, currentMetrics);
        if (tip) {
          setCurrentTip(tip);
        }
      }
    }

    animationFrameRef.current = requestAnimationFrame(analyzeLoop);
  }, [isRecording]);

  useEffect(() => {
    if (isRecording) {
      analyzeLoop();
    } else {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    }

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isRecording, analyzeLoop]);

  const startRecording = async () => {
    try {
      setError(null);
      audioEngineRef.current = new AudioEngine();
      await audioEngineRef.current.initialize();

      if (aiCoachRef.current) {
        aiCoachRef.current.reset();
      }

      setIsRecording(true);
      setCurrentTip(null);
    } catch (err) {
      setError('Failed to access microphone. Please allow microphone access and try again.');
      console.error('Error starting recording:', err);
    }
  };

  const stopRecording = () => {
    setIsRecording(false);

    if (audioEngineRef.current) {
      const finalMetrics = audioEngineRef.current.getPerformanceMetrics();
      setMetrics(finalMetrics);

      if (aiCoachRef.current) {
        const summary = aiCoachRef.current.generateSessionSummary(finalMetrics);
        setSessionSummary(summary);
        setShowSummary(true);
      }

      audioEngineRef.current.stop();
      audioEngineRef.current = null;
    }

    setAnalysis(null);
  };

  const closeSummary = () => {
    setShowSummary(false);
    setMetrics({
      pitchAccuracy: 0,
      averageDeviation: 0,
      inTunePercentage: 0,
      volumeStability: 0,
      overallScore: 0,
    });
  };

  const getTipColor = (type: string) => {
    switch (type) {
      case 'success': return 'bg-green-100 border-green-300 text-green-800';
      case 'warning': return 'bg-orange-100 border-orange-300 text-orange-800';
      case 'improvement': return 'bg-blue-100 border-blue-300 text-blue-800';
      default: return 'bg-gray-100 border-gray-300 text-gray-800';
    }
  };

  return (
    <main className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="mb-8 text-center">
          <div className="flex items-center justify-center mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
              <Music className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
            AI Singing Coach
          </h1>
          <p className="text-gray-600 text-lg">
            Master your voice with real-time AI-powered feedback
          </p>
        </header>

        {/* Navigation Tabs */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-lg shadow-md p-1 inline-flex">
            <button
              onClick={() => setActiveTab('practice')}
              className={`flex items-center px-6 py-2 rounded-md transition-all ${
                activeTab === 'practice'
                  ? 'bg-blue-500 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Mic className="w-4 h-4 mr-2" />
              Practice
            </button>
            <button
              onClick={() => setActiveTab('exercises')}
              className={`flex items-center px-6 py-2 rounded-md transition-all ${
                activeTab === 'exercises'
                  ? 'bg-blue-500 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <BookOpen className="w-4 h-4 mr-2" />
              Exercises
            </button>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 bg-red-100 border border-red-300 text-red-800 rounded-lg">
            {error}
          </div>
        )}

        {/* Practice Tab */}
        {activeTab === 'practice' && (
          <div className="space-y-6">
            {/* Control Panel */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="text-center md:text-left">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    {isRecording ? 'Recording in Progress' : 'Ready to Practice'}
                  </h2>
                  {selectedExercise && (
                    <p className="text-gray-600">
                      Exercise: <span className="font-semibold">{selectedExercise.name}</span>
                    </p>
                  )}
                </div>

                <button
                  onClick={isRecording ? stopRecording : startRecording}
                  className={`flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-lg transition-all shadow-lg ${
                    isRecording
                      ? 'bg-red-500 hover:bg-red-600 text-white'
                      : 'bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white'
                  }`}
                >
                  {isRecording ? (
                    <>
                      <Square className="w-6 h-6" />
                      Stop Recording
                    </>
                  ) : (
                    <>
                      <Mic className="w-6 h-6" />
                      Start Recording
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Real-time Coaching Tip */}
            {currentTip && isRecording && (
              <div className={`p-4 rounded-lg border-2 ${getTipColor(currentTip.type)} animate-pulse-slow`}>
                <p className="font-semibold mb-1">Coach's Tip:</p>
                <p>{currentTip.message}</p>
              </div>
            )}

            {/* Pitch Visualizer */}
            <PitchVisualizer analysis={analysis} isRecording={isRecording} />

            {/* Performance Metrics */}
            {(isRecording || metrics.overallScore > 0) && (
              <PerformanceMetricsDisplay metrics={metrics} />
            )}

            {/* Encouragement */}
            {metrics.overallScore > 0 && aiCoachRef.current && (
              <div className="bg-gradient-to-r from-purple-100 to-pink-100 p-6 rounded-lg text-center">
                <p className="text-xl font-semibold text-purple-900">
                  {aiCoachRef.current.getEncouragement(metrics)}
                </p>
              </div>
            )}
          </div>
        )}

        {/* Exercises Tab */}
        {activeTab === 'exercises' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Vocal Exercises</h2>

              {/* Difficulty Filter */}
              <div className="flex gap-2 mb-6">
                {(['beginner', 'intermediate', 'advanced'] as const).map((level) => (
                  <button
                    key={level}
                    onClick={() => setDifficulty(level)}
                    className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                      difficulty === level
                        ? 'bg-blue-500 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    {level.charAt(0).toUpperCase() + level.slice(1)}
                  </button>
                ))}
              </div>

              {/* Exercise Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {getExercisesByDifficulty(difficulty).map((exercise) => (
                  <ExerciseCard
                    key={exercise.id}
                    exercise={exercise}
                    onSelect={setSelectedExercise}
                    isSelected={selectedExercise?.id === exercise.id}
                  />
                ))}
              </div>

              {selectedExercise && (
                <button
                  onClick={() => setActiveTab('practice')}
                  className="mt-6 w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold py-3 rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all shadow-md"
                >
                  Start This Exercise
                </button>
              )}
            </div>
          </div>
        )}

        {/* Session Summary Modal */}
        {showSummary && sessionSummary && (
          <SessionSummary
            summary={sessionSummary.summary}
            strengths={sessionSummary.strengths}
            improvements={sessionSummary.improvements}
            nextSteps={sessionSummary.nextSteps}
            onClose={closeSummary}
          />
        )}

        {/* Footer */}
        <footer className="mt-12 text-center text-gray-600">
          <p className="text-sm">
            Practice regularly for best results. Remember: consistency is key to vocal improvement!
          </p>
        </footer>
      </div>
    </main>
  );
}
