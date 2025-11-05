'use client';

import React from 'react';
import { Exercise } from '@/lib/exercises';
import { Clock, Music, TrendingUp } from 'lucide-react';

interface ExerciseCardProps {
  exercise: Exercise;
  onSelect: (exercise: Exercise) => void;
  isSelected: boolean;
}

export default function ExerciseCard({ exercise, onSelect, isSelected }: ExerciseCardProps) {
  const difficultyColor = {
    beginner: 'bg-green-100 text-green-800',
    intermediate: 'bg-yellow-100 text-yellow-800',
    advanced: 'bg-red-100 text-red-800',
  };

  return (
    <div
      onClick={() => onSelect(exercise)}
      className={`p-4 rounded-lg border-2 transition-all cursor-pointer hover:shadow-lg ${
        isSelected
          ? 'border-blue-500 bg-blue-50'
          : 'border-gray-200 bg-white hover:border-blue-300'
      }`}
    >
      <div className="flex items-start justify-between mb-2">
        <h4 className="font-semibold text-gray-900">{exercise.name}</h4>
        <span className={`text-xs px-2 py-1 rounded-full ${difficultyColor[exercise.difficulty]}`}>
          {exercise.difficulty}
        </span>
      </div>

      <p className="text-sm text-gray-600 mb-3">{exercise.description}</p>

      <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
        <div className="flex items-center">
          <Clock className="w-4 h-4 mr-1" />
          {exercise.duration}s
        </div>
        <div className="flex items-center">
          <Music className="w-4 h-4 mr-1" />
          {exercise.targetNotes.length} notes
        </div>
      </div>

      {isSelected && (
        <div className="mt-3 pt-3 border-t border-gray-200">
          <h5 className="font-semibold text-sm mb-2 flex items-center text-gray-700">
            <TrendingUp className="w-4 h-4 mr-1" />
            Instructions:
          </h5>
          <ul className="text-sm text-gray-600 space-y-1">
            {exercise.instructions.map((instruction, idx) => (
              <li key={idx} className="flex items-start">
                <span className="text-blue-500 mr-2">•</span>
                {instruction}
              </li>
            ))}
          </ul>

          <h5 className="font-semibold text-sm mt-3 mb-2 text-gray-700">Benefits:</h5>
          <ul className="text-sm text-gray-600 space-y-1">
            {exercise.benefits.map((benefit, idx) => (
              <li key={idx} className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                {benefit}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
