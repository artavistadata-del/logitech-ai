'use client';

import { useEffect, useState } from 'react';
import { Check, Loader2 } from 'lucide-react';

const STEPS = [
  { id: 1, label: 'Uploading File', duration: 1200 },
  { id: 2, label: 'Sending to n8n Webhook', duration: 1500 },
  { id: 3, label: 'Spreadsheet Processing', duration: 2000 },
  { id: 4, label: 'AI Analysis Running', duration: 2500 },
  { id: 5, label: 'Generating Analysis Report', duration: 1500 },
  { id: 6, label: 'Completed', duration: 0 },
];

interface ProcessingLoaderProps {
  onComplete?: () => void;
  isComplete?: boolean;
}

export default function ProcessingLoader({ onComplete, isComplete }: ProcessingLoaderProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [progress, setProgress] = useState(0);
  const [elapsedTime, setElapsedTime] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setElapsedTime((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}s`;
  };

  useEffect(() => {
    let stepIndex = 0;
    let progressVal = 0;

    const totalDuration = STEPS.reduce((s, st) => s + st.duration, 0);

    const runStep = () => {
      if (stepIndex >= STEPS.length - 1) {
        if (isComplete === false) {
          // Wait indefinitely at 99% until isComplete becomes true
          setCurrentStep(STEPS.length - 1);
          setProgress(99);
          return;
        }
        setCurrentStep(STEPS.length - 1);
        setCompletedSteps(STEPS.map((s) => s.id));
        setProgress(100);
        if (onComplete) setTimeout(onComplete, 600);
        return;
      }

      setCurrentStep(stepIndex);
      const step = STEPS[stepIndex];

      const progressStart = progressVal;
      const progressEnd = progressVal + (step.duration / totalDuration) * 100;
      const intervalMs = 50;
      const progressIncrement = ((progressEnd - progressStart) / step.duration) * intervalMs;

      const ticker = setInterval(() => {
        progressVal = Math.min(progressVal + progressIncrement, progressEnd);
        setProgress(Math.round(progressVal));
      }, intervalMs);

      setTimeout(() => {
        clearInterval(ticker);
        setCompletedSteps((prev) => [...prev, step.id]);
        stepIndex++;
        runStep();
      }, step.duration);
    };

    runStep();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Watch for isComplete changes to finalize if it was waiting
  useEffect(() => {
    if (isComplete && progress === 99) {
      setCompletedSteps(STEPS.map((s) => s.id));
      setProgress(100);
      if (onComplete) setTimeout(onComplete, 600);
    }
  }, [isComplete, progress, onComplete]);

  return (
    <div className="card p-8 animate-fade-in">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold" style={{ color: '#111827' }}>
              Processing...
            </span>
            <span className="text-xs font-mono bg-slate-100 px-2 py-0.5 rounded text-slate-600 border border-slate-200">
              {formatTime(elapsedTime)}
            </span>
          </div>
          <span className="text-sm font-bold" style={{ color: '#00B8FC' }}>
            {progress}%
          </span>
        </div>
        <div
          className="h-2 rounded-full overflow-hidden"
          style={{ background: '#E5E7EB' }}
        >
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{
              width: `${progress}%`,
              background: 'linear-gradient(90deg, #00B8FC, #0077A8)',
            }}
          />
        </div>
      </div>

      <div className="space-y-4">
        {STEPS.map((step, i) => {
          const isCompleted = completedSteps.includes(step.id);
          const isActive = currentStep === i && !isCompleted;
          const isPending = currentStep < i;

          return (
            <div key={step.id} className="flex items-center gap-4">
              {/* Step indicator */}
              <div className="relative flex-shrink-0">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300"
                  style={{
                    background: isCompleted
                      ? '#22C55E'
                      : isActive
                      ? '#EFF9FF'
                      : '#F9FAFB',
                    border: `2px solid ${
                      isCompleted ? '#22C55E' : isActive ? '#00B8FC' : '#E5E7EB'
                    }`,
                  }}
                >
                  {isCompleted ? (
                    <Check size={16} color="white" />
                  ) : isActive ? (
                    <Loader2
                      size={16}
                      style={{ color: '#00B8FC' }}
                      className="animate-spin-smooth"
                    />
                  ) : (
                    <span
                      className="text-xs font-semibold"
                      style={{ color: isPending ? '#D1D5DB' : '#6B7280' }}
                    >
                      {step.id}
                    </span>
                  )}
                </div>
                {i < STEPS.length - 1 && (
                  <div
                    className="absolute left-1/2 -translate-x-1/2 w-0.5 transition-all duration-500"
                    style={{
                      top: '36px',
                      height: '16px',
                      background: isCompleted ? '#22C55E' : '#E5E7EB',
                    }}
                  />
                )}
              </div>

              {/* Step label */}
              <div className="flex-1">
                <p
                  className="text-sm font-medium transition-colors"
                  style={{
                    color: isCompleted ? '#15803D' : isActive ? '#111827' : '#9CA3AF',
                  }}
                >
                  {step.label}
                </p>
                {isActive && (
                  <p className="text-xs mt-0.5 animate-pulse" style={{ color: '#00B8FC' }}>
                    In progress...
                  </p>
                )}
                {isCompleted && step.id < STEPS.length && (
                  <p className="text-xs mt-0.5" style={{ color: '#9CA3AF' }}>
                    Done
                  </p>
                )}
              </div>

              {isCompleted && (
                <span
                  className="text-xs font-semibold px-2 py-0.5 rounded-full"
                  style={{ background: '#F0FDF4', color: '#15803D' }}
                >
                  ✓
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
