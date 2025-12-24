import { cn } from "@/lib/utils";
import { Sparkles, Loader2 } from "lucide-react";

interface SubmitButtonProps {
  onClick: () => void;
  isLoading: boolean;
  disabled?: boolean;
  text?: string;
  textLoading?: string;
}

const SubmitButton = ({ onClick, isLoading, disabled, text = "Improve my idea", textLoading = "Improving..." }: SubmitButtonProps) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled || isLoading}
      className={cn(
        "relative group",
        "inline-flex items-center justify-center gap-2.5",
        "px-8 py-4 rounded-xl",
        "bg-primary text-primary-foreground",
        "font-semibold text-base",
        "transition-all duration-300",
        "hover:scale-[1.02]",
        "disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100",
        "btn-glow"
      )}
    >
      {/* Animated gradient background */}
      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-glow via-glow-secondary to-glow opacity-0 group-hover:opacity-20 transition-opacity duration-300 animate-gradient-shift bg-[length:200%_100%]" />

      <span className="relative flex items-center gap-2.5">
        {isLoading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>{textLoading}</span>
          </>
        ) : (
          <>
            <Sparkles className="w-5 h-5" />
            <span>{text}</span>
          </>
        )}
      </span>
    </button>
  );
};

export default SubmitButton;
