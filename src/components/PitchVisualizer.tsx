'use client';

import React, { useEffect, useRef } from 'react';
import { AudioAnalysis } from '@/lib/audioEngine';

interface PitchVisualizerProps {
  analysis: AudioAnalysis | null;
  isRecording: boolean;
}

export default function PitchVisualizer({ analysis, isRecording }: PitchVisualizerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const historyRef = useRef<number[]>([]);
  const animationRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const draw = () => {
      const width = canvas.width;
      const height = canvas.height;

      // Clear canvas
      ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.fillRect(0, 0, width, height);

      // Draw grid
      ctx.strokeStyle = 'rgba(200, 200, 200, 0.2)';
      ctx.lineWidth = 1;
      for (let i = 0; i < 10; i++) {
        const y = (height / 10) * i;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      if (analysis && isRecording) {
        // Add current pitch to history
        historyRef.current.push(analysis.frequency);
        if (historyRef.current.length > 100) {
          historyRef.current.shift();
        }

        // Draw pitch history
        const pointWidth = width / 100;
        ctx.strokeStyle = analysis.inTune ? '#10b981' : '#f59e0b';
        ctx.lineWidth = 3;
        ctx.beginPath();

        historyRef.current.forEach((freq, index) => {
          const x = index * pointWidth;
          // Map frequency to y position (80 Hz at bottom, 1000 Hz at top)
          const normalizedFreq = (freq - 80) / (1000 - 80);
          const y = height - (normalizedFreq * height);

          if (index === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        });

        ctx.stroke();

        // Draw current note indicator
        if (historyRef.current.length > 0) {
          const lastFreq = historyRef.current[historyRef.current.length - 1];
          const normalizedFreq = (lastFreq - 80) / (1000 - 80);
          const y = height - (normalizedFreq * height);

          ctx.fillStyle = analysis.inTune ? '#10b981' : '#f59e0b';
          ctx.beginPath();
          ctx.arc(width - 10, y, 6, 0, Math.PI * 2);
          ctx.fill();

          // Draw note name
          ctx.fillStyle = '#1f2937';
          ctx.font = 'bold 24px sans-serif';
          ctx.textAlign = 'right';
          ctx.fillText(`${analysis.note}${analysis.octave}`, width - 30, y - 15);

          // Draw cents deviation
          const centsText = analysis.cents > 0 ? `+${analysis.cents}¢` : `${analysis.cents}¢`;
          ctx.font = '16px sans-serif';
          ctx.fillStyle = analysis.inTune ? '#10b981' : '#f59e0b';
          ctx.fillText(centsText, width - 30, y + 5);
        }
      } else {
        // Draw "waiting" message
        ctx.fillStyle = '#9ca3af';
        ctx.font = '20px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(
          isRecording ? 'Start singing...' : 'Click Start to begin',
          width / 2,
          height / 2
        );
      }

      animationRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [analysis, isRecording]);

  useEffect(() => {
    if (!isRecording) {
      historyRef.current = [];
    }
  }, [isRecording]);

  return (
    <div className="w-full bg-white rounded-lg shadow-lg p-4">
      <h3 className="text-lg font-semibold mb-2 text-gray-800">Pitch Visualization</h3>
      <canvas
        ref={canvasRef}
        width={800}
        height={300}
        className="w-full h-[300px] rounded border border-gray-200"
      />
      {analysis && isRecording && (
        <div className="mt-4 grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-sm text-gray-600">Frequency</p>
            <p className="text-xl font-bold text-gray-900">{Math.round(analysis.frequency)} Hz</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Note</p>
            <p className="text-xl font-bold text-gray-900">
              {analysis.note}{analysis.octave}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Tuning</p>
            <p className={`text-xl font-bold ${analysis.inTune ? 'text-green-600' : 'text-orange-600'}`}>
              {analysis.inTune ? '✓ In Tune' : `${analysis.cents > 0 ? '+' : ''}${analysis.cents}¢`}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
