import { cn } from "@/lib/utils/cn";

type BadgeTone = "success" | "warning" | "danger" | "info" | "neutral";

interface BadgeProps {
  children: React.ReactNode;
  tone?: BadgeTone;
  className?: string;
}

const toneClasses: Record<BadgeTone, string> = {
  success: "bg-nexari-50 text-nexari-800 ring-nexari-700/15",
  warning: "bg-amber-50 text-amber-700 ring-amber-600/20",
  danger: "bg-red-50 text-red-700 ring-red-600/20",
  info: "bg-nexari-50 text-nexari-700 ring-nexari-600/15",
  neutral: "bg-slate-100 text-slate-600 ring-slate-500/15",
};

const dotClasses: Record<BadgeTone, string> = {
  success: "bg-nexari-600",
  warning: "bg-amber-500",
  danger: "bg-red-500",
  info: "bg-nexari-500",
  neutral: "bg-slate-400",
};

export function Badge({
  children,
  tone = "neutral",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset",
        toneClasses[tone],
        className,
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", dotClasses[tone])} />
      {children}
    </span>
  );
}
