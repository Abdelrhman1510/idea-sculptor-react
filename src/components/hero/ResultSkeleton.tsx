import { FileText } from "lucide-react";
import { useMemo } from "react";
import { getTextDirection } from "@/lib/rtlDetector";
import { cn } from "@/lib/utils";

interface ResultSkeletonProps {
  userIdea?: string;
  improvingLabel?: string;
  copyLabel?: string;
}

const ResultSkeleton = ({ userIdea = "", improvingLabel = "Improving your idea...", copyLabel = "Copy" }: ResultSkeletonProps) => {
  const direction = useMemo(() => getTextDirection(userIdea), [userIdea]);
  const isRTL = direction === 'rtl';

  return (
    <div className="w-full opacity-0 animate-fade-in-up glass-card p-6 glow-border" dir={direction}>
      {/* Header */}
      <div className={cn("flex items-center mb-4 justify-between", isRTL && "flex-row-reverse")}>
        <div className={cn("flex items-center gap-2.5", isRTL && "flex-row-reverse")}>
          <div className="p-2 rounded-lg bg-glow/10">
            <FileText className="w-4 h-4 text-glow" />
          </div>
          <h3 className="font-semibold text-foreground">{improvingLabel}</h3>
        </div>

        <div className={cn("flex items-center gap-2 px-3 py-1.5 rounded-lg bg-secondary/50 opacity-50", isRTL && "flex-row-reverse")}>
          <div className="w-4 h-4 rounded bg-secondary-foreground animate-pulse" />
          <span className="text-sm font-medium text-secondary-foreground">{copyLabel}</span>
        </div>
      </div>

      {/* Skeleton content */}
      <div className={cn("p-6 rounded-lg bg-background/50 border border-border/30 space-y-3", isRTL && "text-right")}>
        {/* Line 1 */}
        <div className="h-4 bg-gradient-to-r from-muted via-muted to-transparent rounded-full animate-pulse" />

        {/* Line 2 */}
        <div className="h-4 bg-gradient-to-r from-muted via-muted to-transparent rounded-full animate-pulse" />

        {/* Line 3 */}
        <div className="h-4 bg-gradient-to-r from-muted via-muted to-transparent rounded-full animate-pulse w-3/4" />

        {/* Spacer */}
        <div className="h-2" />

        {/* Line 4 */}
        <div className="h-4 bg-gradient-to-r from-muted via-muted to-transparent rounded-full animate-pulse" />

        {/* Line 5 */}
        <div className="h-4 bg-gradient-to-r from-muted via-muted to-transparent rounded-full animate-pulse" />

        {/* Line 6 */}
        <div className="h-4 bg-gradient-to-r from-muted via-muted to-transparent rounded-full animate-pulse w-5/6" />

        {/* Spacer */}
        <div className="h-2" />

        {/* Line 7 */}
        <div className="h-4 bg-gradient-to-r from-muted via-muted to-transparent rounded-full animate-pulse" />

        {/* Line 8 */}
        <div className="h-4 bg-gradient-to-r from-muted via-muted to-transparent rounded-full animate-pulse w-4/5" />
      </div>
    </div>
  );
};

export default ResultSkeleton;
