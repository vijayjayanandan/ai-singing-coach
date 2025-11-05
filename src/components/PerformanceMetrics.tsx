'use client';

import React from 'react';
import { PerformanceMetrics } from '@/lib/audioEngine';
import { TrendingUp, Target, Volume2, Award } from 'lucide-react';

interface PerformanceMetricsProps {
  metrics: PerformanceMetrics;
}

export default function PerformanceMetricsDisplay({ metrics }: PerformanceMetricsProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-orange-600';
  };

  const getScoreBackgroundColor = (score: number) => {
    if (score >= 80) return 'bg-green-100';
    if (score >= 60) return 'bg-yellow-100';
    return 'bg-orange-100';
  };

  return (
    <div className="w-full bg-white rounded-lg shadow-lg p-6">
      <h3 className="text-xl font-semibold mb-4 text-gray-800">Performance Metrics</h3>

      {/* Overall Score - Prominent Display */}
      <div className="mb-6 text-center">
        <div className={`inline-flex items-center justify-center w-32 h-32 rounded-full ${getScoreBackgroundColor(metrics.overallScore)} mb-2`}>
          <div>
            <p className={`text-4xl font-bold ${getScoreColor(metrics.overallScore)}`}>
              {metrics.overallScore}
            </p>
            <p className="text-sm text-gray-600">Score</p>
          </div>
        </div>
        <p className="text-lg font-semibold text-gray-700">
          {metrics.overallScore >= 80 && 'Excellent!'}
          {metrics.overallScore >= 60 && metrics.overallScore < 80 && 'Good Job!'}
          {metrics.overallScore < 60 && 'Keep Practicing!'}
        </p>
      </div>

      {/* Detailed Metrics */}
      <div className="grid grid-cols-2 gap-4">
        {/* Pitch Accuracy */}
        <div className="p-4 bg-blue-50 rounded-lg">
          <div className="flex items-center mb-2">
            <Target className="w-5 h-5 text-blue-600 mr-2" />
            <h4 className="font-semibold text-gray-700">Pitch Accuracy</h4>
          </div>
          <div className="flex items-end">
            <p className="text-3xl font-bold text-blue-600">{metrics.pitchAccuracy}</p>
            <p className="text-sm text-gray-600 ml-1 mb-1">/ 100</p>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${metrics.pitchAccuracy}%` }}
            />
          </div>
        </div>

        {/* In-Tune Percentage */}
        <div className="p-4 bg-green-50 rounded-lg">
          <div className="flex items-center mb-2">
            <Award className="w-5 h-5 text-green-600 mr-2" />
            <h4 className="font-semibold text-gray-700">In-Tune %</h4>
          </div>
          <div className="flex items-end">
            <p className="text-3xl font-bold text-green-600">{metrics.inTunePercentage}</p>
            <p className="text-sm text-gray-600 ml-1 mb-1">%</p>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
            <div
              className="bg-green-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${metrics.inTunePercentage}%` }}
            />
          </div>
        </div>

        {/* Volume Stability */}
        <div className="p-4 bg-purple-50 rounded-lg">
          <div className="flex items-center mb-2">
            <Volume2 className="w-5 h-5 text-purple-600 mr-2" />
            <h4 className="font-semibold text-gray-700">Volume Stability</h4>
          </div>
          <div className="flex items-end">
            <p className="text-3xl font-bold text-purple-600">{metrics.volumeStability}</p>
            <p className="text-sm text-gray-600 ml-1 mb-1">/ 100</p>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
            <div
              className="bg-purple-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${metrics.volumeStability}%` }}
            />
          </div>
        </div>

        {/* Average Deviation */}
        <div className="p-4 bg-orange-50 rounded-lg">
          <div className="flex items-center mb-2">
            <TrendingUp className="w-5 h-5 text-orange-600 mr-2" />
            <h4 className="font-semibold text-gray-700">Avg Deviation</h4>
          </div>
          <div className="flex items-end">
            <p className="text-3xl font-bold text-orange-600">{metrics.averageDeviation}</p>
            <p className="text-sm text-gray-600 ml-1 mb-1">Hz</p>
          </div>
          <p className="text-xs text-gray-500 mt-1">Lower is better</p>
        </div>
      </div>

      {/* Helpful Tips Based on Metrics */}
      <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
        <p className="text-sm text-blue-900">
          <strong>Quick Tip:</strong>{' '}
          {metrics.inTunePercentage < 50 && 'Focus on listening to the target pitch before singing. Use a piano or tuner to help!'}
          {metrics.inTunePercentage >= 50 && metrics.inTunePercentage < 70 && 'You\'re getting better! Keep practicing matching pitches accurately.'}
          {metrics.inTunePercentage >= 70 && metrics.volumeStability < 60 && 'Great pitch! Now work on keeping your volume steady with good breath support.'}
          {metrics.inTunePercentage >= 70 && metrics.volumeStability >= 60 && 'Excellent control! Try more challenging exercises to push your skills further.'}
        </p>
      </div>
    </div>
  );
}
