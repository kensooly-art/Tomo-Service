import { Minus, Plus } from 'lucide-react';

interface StepperInputProps {
  label: string;
  helperText?: string;
  value: number;
  min?: number;
  max?: number;
  unit: string;
  onChange: (nextValue: number) => void;
}

export function StepperInput({
  label,
  helperText,
  value,
  min = 0,
  max = 99,
  unit,
  onChange,
}: StepperInputProps) {
  const canDecrement = value > min;
  const canIncrement = value < max;

  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3">
      <div className="min-w-0">
        <div className="text-sm font-semibold text-slate-900">{label}</div>
        {helperText && (
          <div className="mt-0.5 text-xs text-slate-500">{helperText}</div>
        )}
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={() => canDecrement && onChange(value - 1)}
          disabled={!canDecrement}
          aria-label={`- ${label}`}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:bg-slate-100 active:scale-95 disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          <Minus className="h-4 w-4" />
        </button>

        <span className="font-mono-num min-w-[3.25rem] text-center text-base font-semibold text-slate-900">
          {value}
          <span className="ml-0.5 text-xs font-medium text-slate-500">{unit}</span>
        </span>

        <button
          type="button"
          onClick={() => canIncrement && onChange(value + 1)}
          disabled={!canIncrement}
          aria-label={`+ ${label}`}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:bg-slate-100 active:scale-95 disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
