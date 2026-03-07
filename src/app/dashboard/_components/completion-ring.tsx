const CIRCUMFERENCE = 150.8; // 2 * π * 24

interface CompletionRingProps {
  percentage: number;
}

export function CompletionRing({ percentage }: CompletionRingProps) {
  const filled = (percentage / 100) * CIRCUMFERENCE;

  return (
    <div className="relative flex h-14 w-14 items-center justify-center">
      <svg className="h-14 w-14 -rotate-90" viewBox="0 0 56 56">
        <circle
          cx="28"
          cy="28"
          r="24"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          className="text-border"
        />
        <circle
          cx="28"
          cy="28"
          r="24"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeDasharray={`${filled} ${CIRCUMFERENCE}`}
          strokeLinecap="round"
          className="text-primary transition-all duration-500"
        />
      </svg>
      <span className="absolute text-xs font-bold">{percentage}%</span>
    </div>
  );
}
