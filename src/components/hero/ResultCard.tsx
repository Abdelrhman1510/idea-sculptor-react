import { cn } from "@/lib/utils";
import { Copy, Check, FileText } from "lucide-react";
import { useState, useMemo } from "react";
import { getTextDirection } from "@/lib/rtlDetector";

interface ResultCardProps {
  result: string;
  isVisible: boolean;
  isTyping?: boolean;
  copyLabel?: string;
  copiedLabel?: string;
  titleLabel?: string;
}

const ResultCard = ({ result, isVisible, isTyping = false, copyLabel = "Copy", copiedLabel = "Copied!", titleLabel = "Improved Prompt" }: ResultCardProps) => {
  const [copied, setCopied] = useState(false);
  const direction = useMemo(() => getTextDirection(result), [result]);
  const isRTL = direction === 'rtl';

  const handleCopy = async () => {
    await navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!isVisible || !result) return null;

  return (
    <div
      className={cn(
        "w-full opacity-0 animate-fade-in-up",
        "glass-card p-6 glow-border"
      )}
      dir={direction}
    >
      {/* Header */}
      <div className={cn("flex items-center mb-4", isRTL ? "flex-row-reverse" : "flex-row", "justify-between")}>
        <div className={cn("flex items-center gap-2.5", isRTL && "flex-row-reverse")}>
          <div className="p-2 rounded-lg bg-glow/10">
            <FileText className="w-4 h-4 text-glow" />
          </div>
          <div className={cn("flex items-center gap-2", isRTL && "flex-row-reverse")}>
            <h3 className="font-semibold text-foreground">{titleLabel}</h3>
            {isTyping && (
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-glow animate-pulse"></div>
              </div>
            )}
          </div>
        </div>

        <button
          onClick={handleCopy}
          disabled={isTyping}
          className={cn(
            "flex items-center gap-2 px-3 py-1.5 rounded-lg",
            "text-sm font-medium",
            "bg-secondary/50 hover:bg-secondary",
            "text-secondary-foreground",
            "transition-all duration-200",
            "hover:scale-105",
            isTyping && "opacity-50 cursor-not-allowed",
            isRTL && "flex-row-reverse"
          )}
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-green-500" />
              <span>{copiedLabel}</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              <span>{copyLabel}</span>
            </>
          )}
        </button>
      </div>

      {/* Result content */}
      <div className={cn("p-6 rounded-lg bg-background/50 border border-border/30 space-y-4", isRTL && "text-right")}>
        <div className="prose prose-invert max-w-none text-foreground">
          <p className={cn("text-base leading-8 whitespace-pre-wrap font-normal", isRTL && "text-right")}>
            {result}
            {isTyping && <span className="animate-pulse text-glow">█</span>}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ResultCard;
